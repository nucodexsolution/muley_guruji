const express = require('express');
const { db } = require('../db');

const router = express.Router();

function parseService(row) {
  if (!row) return null;
  return {
    ...row,
    vidhi_steps: JSON.parse(row.vidhi_steps_json || '[]'),
    samagri: JSON.parse(row.samagri_json || '[]'),
    mantras: JSON.parse(row.mantras_json || '[]'),
    faqs: JSON.parse(row.faqs_json || '[]'),
    related_slugs: JSON.parse(row.related_slugs_json || '[]'),
  };
}

function parsePrediction(row) {
  if (!row) return null;
  return {
    ...row,
    sections: JSON.parse(row.sections_json || '{}'),
    important_dates: JSON.parse(row.important_dates_json || '[]'),
  };
}

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'muley-guruji-node-api' });
});

router.get('/settings', (req, res) => {
  const rows = db.prepare('SELECT setting_key, setting_value FROM site_settings').all();
  const settings = {};
  for (const r of rows) {
    try {
      settings[r.setting_key] = JSON.parse(r.setting_value);
    } catch {
      settings[r.setting_key] = r.setting_value;
    }
  }
  res.json(settings);
});

router.get('/services', (req, res) => {
  const { category, q } = req.query;
  let sql = `SELECT id, category_slug, title, slug, short_description, when_performed, image_url, sort_order
             FROM services WHERE status = 'published'`;
  const params = [];
  if (category) {
    sql += ' AND category_slug = ?';
    params.push(category);
  }
  if (q) {
    sql += ' AND (title LIKE ? OR short_description LIKE ?)';
    params.push(`%${q}%`, `%${q}%`);
  }
  sql += ' ORDER BY sort_order ASC, id ASC';
  const rows = db.prepare(sql).all(...params);
  res.json({ services: rows });
});

router.get('/services/:slug', (req, res) => {
  const row = db
    .prepare("SELECT * FROM services WHERE slug = ? AND status = 'published'")
    .get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Service not found' });
  const service = parseService(row);
  let related = [];
  if (service.related_slugs.length > 0) {
    const placeholders = service.related_slugs.map(() => '?').join(',');
    related = db
      .prepare(
        `SELECT id, category_slug, title, slug, short_description FROM services WHERE slug IN (${placeholders}) AND status = 'published'`
      )
      .all(...service.related_slugs);
  }
  res.json({ service, related });
});

router.get('/rashis', (req, res) => {
  const rashis = db.prepare('SELECT * FROM rashis ORDER BY sort_order ASC').all();
  res.json({ rashis });
});

router.get('/rashibhavishya/:year/:rashi', (req, res) => {
  const year = Number(req.params.year);
  const rashiSlug = req.params.rashi;
  const monthParam = req.query.month ? Number(req.query.month) : null;

  const rashi = db.prepare('SELECT * FROM rashis WHERE slug = ?').get(rashiSlug);
  if (!rashi) return res.status(404).json({ error: 'Rashi not found' });

  const annual = db
    .prepare("SELECT * FROM predictions WHERE year = ? AND rashi_slug = ? AND month IS NULL AND status = 'published'")
    .get(year, rashiSlug);

  const monthlyList = db
    .prepare(
      "SELECT id, year, rashi_slug, month, title, summary, sections_json, important_dates_json, guruji_guidance, author_reviewer, publish_date, updated_at FROM predictions WHERE year = ? AND rashi_slug = ? AND month IS NOT NULL AND status = 'published' ORDER BY month ASC"
    )
    .all(year, rashiSlug)
    .map(parsePrediction);

  const selectedMonth = monthParam
    ? monthlyList.find((m) => m.month === monthParam) || null
    : null;

  res.json({
    rashi,
    year,
    annual: parsePrediction(annual),
    months: monthlyList,
    selectedMonth,
  });
});

router.get('/calendar/locations', (req, res) => {
  const locations = db.prepare('SELECT * FROM calendar_locations ORDER BY is_default DESC, id ASC').all();
  res.json({ locations });
});

router.get('/calendar/:year/:month', (req, res) => {
  const year = Number(req.params.year);
  const month = Number(req.params.month);
  const locationId = Number(req.query.locationId || 1);
  const dateType = req.query.type;

  let sql = `SELECT * FROM calendar_dates WHERE year = ? AND month = ? AND location_id = ? AND status = 'published'`;
  const params = [year, month, locationId];
  if (dateType && dateType !== 'all') {
    sql += ' AND date_type = ?';
    params.push(dateType);
  }
  sql += ' ORDER BY day ASC';

  const entries = db
    .prepare(sql)
    .all(...params)
    .map((row) => ({ ...row, muhurta: JSON.parse(row.muhurta_json || '[]') }));

  const location = db.prepare('SELECT * FROM calendar_locations WHERE id = ?').get(locationId);
  res.json({ year, month, location, entries });
});

router.get('/articles', (req, res) => {
  const { category } = req.query;
  let sql = "SELECT id, title, slug, category, tags_json, summary, author, reviewer, publish_date FROM articles WHERE status = 'published'";
  const params = [];
  if (category) {
    sql += ' AND category = ?';
    params.push(category);
  }
  sql += ' ORDER BY id DESC';
  const rows = db
    .prepare(sql)
    .all(...params)
    .map((r) => ({ ...r, tags: JSON.parse(r.tags_json || '[]') }));
  res.json({ articles: rows });
});

router.get('/articles/:slug', (req, res) => {
  const row = db
    .prepare("SELECT * FROM articles WHERE slug = ? AND status = 'published'")
    .get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Article not found' });
  res.json({ article: { ...row, tags: JSON.parse(row.tags_json || '[]') } });
});

router.get('/search', (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.json({ services: [], articles: [], rashis: [] });
  const like = `%${q}%`;
  const services = db
    .prepare(
      "SELECT id, category_slug, title, slug, short_description FROM services WHERE status = 'published' AND (title LIKE ? OR short_description LIKE ?) LIMIT 20"
    )
    .all(like, like);
  const articles = db
    .prepare(
      "SELECT id, title, slug, category, summary FROM articles WHERE status = 'published' AND (title LIKE ? OR summary LIKE ?) LIMIT 10"
    )
    .all(like, like);
  const rashis = db
    .prepare('SELECT * FROM rashis WHERE name LIKE ? OR english_name LIKE ? LIMIT 12')
    .all(like, like);
  res.json({ services, articles, rashis });
});

router.post('/enquiries', (req, res) => {
  const { full_name, mobile, city, interested_service, preferred_date, message, source_page, consent_accepted } = req.body || {};
  if (!full_name || !String(full_name).trim()) {
    return res.status(400).json({ error: 'Full name is required' });
  }
  const cleanMobile = String(mobile || '').replace(/\s+/g, '');
  if (!/^[+\d][\d-]{7,15}$/.test(cleanMobile)) {
    return res.status(400).json({ error: 'Please enter a valid mobile number' });
  }
  if (!consent_accepted) {
    return res.status(400).json({ error: 'Please accept the contact consent notice' });
  }

  const stmt = db.prepare(`
    INSERT INTO enquiries (full_name, mobile, city, interested_service, preferred_date, message, source_page, consent_accepted, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1, 'New')
  `);
  const info = stmt.run(
    String(full_name).trim(),
    cleanMobile,
    String(city || '').trim(),
    String(interested_service || 'General Guidance').trim(),
    String(preferred_date || '').trim(),
    String(message || '').trim(),
    String(source_page || '/').trim()
  );

  res.status(201).json({
    id: info.lastInsertRowid,
    message: 'Thank you. Your enquiry has been recorded for Guruji’s team to follow up personally.',
  });
});

module.exports = router;
