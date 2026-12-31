const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, logAudit } = require('../db');
const { JWT_SECRET, authenticateToken, requirePermission } = require('../middleware/auth');

const router = express.Router();

// Auth routes
router.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const user = db.prepare('SELECT * FROM admin_users WHERE email = ? AND active = 1').get(email.trim().toLowerCase());
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
  logAudit(user, 'LOGIN', 'admin_user', user.id, 'Admin login');
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

router.use(authenticateToken);

router.get('/auth/me', (req, res) => {
  res.json({ user: req.user });
});

// Dashboard overview
router.get('/dashboard', requirePermission('dashboard:read'), (req, res) => {
  const totalEnquiries = db.prepare('SELECT COUNT(*) as c FROM enquiries').get().c;
  const newEnquiries = db.prepare("SELECT COUNT(*) as c FROM enquiries WHERE status = 'New'").get().c;
  const publishedServices = db.prepare("SELECT COUNT(*) as c FROM services WHERE status = 'published'").get().c;
  const draftItems =
    db.prepare("SELECT COUNT(*) as c FROM services WHERE status != 'published'").get().c +
    db.prepare("SELECT COUNT(*) as c FROM articles WHERE status != 'published'").get().c +
    db.prepare("SELECT COUNT(*) as c FROM calendar_dates WHERE status != 'published'").get().c;
  const calendarUpdates = db.prepare('SELECT COUNT(*) as c FROM calendar_dates').get().c;
  const recentEnquiries = db
    .prepare('SELECT id, full_name, mobile, interested_service, preferred_date, status, created_at FROM enquiries ORDER BY id DESC LIMIT 8')
    .all();

  res.json({
    stats: {
      totalEnquiries,
      newEnquiries,
      publishedPages: publishedServices + 12,
      calendarUpdates,
      draftItems,
    },
    recentEnquiries,
  });
});

// Services CRUD
router.get('/services', requirePermission('content:read'), (req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY category_slug ASC, sort_order ASC, id ASC').all();
  res.json({ services: rows });
});

router.post('/services', requirePermission('content:write'), (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.slug || !b.category_slug) {
    return res.status(400).json({ error: 'title, slug, and category_slug are required' });
  }
  const status = b.status === 'published' && req.user.role === 'content_editor' ? 'in_review' : (b.status || 'draft');
  const stmt = db.prepare(`
    INSERT INTO services (
      category_slug, title, slug, short_description, overview, why_performed, when_performed,
      vidhi_steps_json, samagri_json, mantras_json, guruji_guidance, faqs_json, related_slugs_json,
      seo_title, meta_description, reviewer_name, last_reviewed, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    b.category_slug,
    b.title,
    b.slug,
    b.short_description || '',
    b.overview || '',
    b.why_performed || '',
    b.when_performed || '',
    JSON.stringify(b.vidhi_steps || []),
    JSON.stringify(b.samagri || []),
    JSON.stringify(b.mantras || []),
    b.guruji_guidance || '',
    JSON.stringify(b.faqs || []),
    JSON.stringify(b.related_slugs || []),
    b.seo_title || b.title,
    b.meta_description || b.short_description || '',
    b.reviewer_name || req.user.name,
    new Date().toISOString().slice(0, 10),
    status
  );
  logAudit(req.user, 'CREATE', 'service', info.lastInsertRowid, b.title);
  res.status(201).json({ id: info.lastInsertRowid, status });
});

router.put('/services/:id', requirePermission('content:read'), (req, res) => {
  const b = req.body || {};
  const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Service not found' });

  const isPublishing = b.status === 'published' && existing.status !== 'published';
  if (isPublishing && req.user.role === 'content_editor') {
    return res.status(403).json({ error: 'Only Reviewer/Publisher or Super Admin can publish' });
  }

  db.prepare(`
    UPDATE services SET
      title = ?, short_description = ?, overview = ?, why_performed = ?, when_performed = ?,
      vidhi_steps_json = ?, samagri_json = ?, guruji_guidance = ?, faqs_json = ?,
      seo_title = ?, meta_description = ?, reviewer_name = ?, status = ?, last_reviewed = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(
    b.title ?? existing.title,
    b.short_description ?? existing.short_description,
    b.overview ?? existing.overview,
    b.why_performed ?? existing.why_performed,
    b.when_performed ?? existing.when_performed,
    b.vidhi_steps ? JSON.stringify(b.vidhi_steps) : existing.vidhi_steps_json,
    b.samagri ? JSON.stringify(b.samagri) : existing.samagri_json,
    b.guruji_guidance ?? existing.guruji_guidance,
    b.faqs ? JSON.stringify(b.faqs) : existing.faqs_json,
    b.seo_title ?? existing.seo_title,
    b.meta_description ?? existing.meta_description,
    b.reviewer_name ?? req.user.name,
    b.status ?? existing.status,
    new Date().toISOString().slice(0, 10),
    req.params.id
  );
  logAudit(req.user, 'UPDATE', 'service', req.params.id, `Status: ${b.status ?? existing.status}`);
  res.json({ ok: true });
});

router.delete('/services/:id', requirePermission('content:publish'), (req, res) => {
  db.prepare('DELETE FROM services WHERE id = ?').run(req.params.id);
  logAudit(req.user, 'DELETE', 'service', req.params.id, 'Deleted service');
  res.json({ ok: true });
});

// Rashibhavishya editor
router.get('/predictions', requirePermission('content:read'), (req, res) => {
  const { year = 2027, rashi_slug } = req.query;
  let sql = 'SELECT * FROM predictions WHERE year = ?';
  const params = [Number(year)];
  if (rashi_slug) {
    sql += ' AND rashi_slug = ?';
    params.push(rashi_slug);
  }
  sql += ' ORDER BY rashi_slug ASC, month ASC';
  const rows = db.prepare(sql).all(...params);
  res.json({ predictions: rows });
});

router.put('/predictions/:id', requirePermission('content:read'), (req, res) => {
  const b = req.body || {};
  const existing = db.prepare('SELECT * FROM predictions WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Prediction not found' });
  if (b.status === 'published' && req.user.role === 'content_editor') {
    return res.status(403).json({ error: 'Only Reviewer/Publisher or Super Admin can publish' });
  }
  db.prepare(`
    UPDATE predictions SET
      title = ?, summary = ?, sections_json = ?, guruji_guidance = ?, author_reviewer = ?, status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(
    b.title ?? existing.title,
    b.summary ?? existing.summary,
    b.sections ? JSON.stringify(b.sections) : existing.sections_json,
    b.guruji_guidance ?? existing.guruji_guidance,
    b.author_reviewer ?? req.user.name,
    b.status ?? existing.status,
    req.params.id
  );
  logAudit(req.user, 'UPDATE', 'prediction', req.params.id, `${existing.rashi_slug} ${existing.year}`);
  res.json({ ok: true });
});

// Calendar & Panchang editor
router.get('/calendar', requirePermission('calendar:read'), (req, res) => {
  const { year = 2027, month } = req.query;
  let sql = 'SELECT * FROM calendar_dates WHERE year = ?';
  const params = [Number(year)];
  if (month) {
    sql += ' AND month = ?';
    params.push(Number(month));
  }
  sql += ' ORDER BY gregorian_date ASC';
  res.json({ dates: db.prepare(sql).all(...params) });
});

router.post('/calendar', requirePermission('calendar:write'), (req, res) => {
  const b = req.body || {};
  if (!b.gregorian_date) return res.status(400).json({ error: 'gregorian_date required (YYYY-MM-DD)' });
  const [y, m, d] = b.gregorian_date.split('-').map(Number);
  const status = b.status === 'published' && req.user.role === 'content_editor' ? 'in_review' : (b.status || 'draft');
  db.prepare(`
    INSERT INTO calendar_dates (
      gregorian_date, year, month, day, location_id, tithi, paksha, hindu_month,
      nakshatra, yoga, karana, sunrise, sunset, rahu_kaal, abhijit_muhurta,
      observance, date_type, muhurta_json, related_service_slug, source, reviewer, status, last_reviewed
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(gregorian_date, location_id) DO UPDATE SET
      tithi=excluded.tithi, paksha=excluded.paksha, hindu_month=excluded.hindu_month,
      nakshatra=excluded.nakshatra, sunrise=excluded.sunrise, sunset=excluded.sunset,
      rahu_kaal=excluded.rahu_kaal, abhijit_muhurta=excluded.abhijit_muhurta,
      observance=excluded.observance, date_type=excluded.date_type,
      muhurta_json=excluded.muhurta_json, source=excluded.source,
      reviewer=excluded.reviewer, status=excluded.status, last_reviewed=excluded.last_reviewed,
      updated_at=CURRENT_TIMESTAMP
  `).run(
    b.gregorian_date, y, m, d, Number(b.location_id || 1),
    b.tithi || '', b.paksha || '', b.hindu_month || '',
    b.nakshatra || '', b.yoga || '', b.karana || '',
    b.sunrise || '', b.sunset || '', b.rahu_kaal || '', b.abhijit_muhurta || '',
    b.observance || '', b.date_type || 'regular',
    JSON.stringify(b.muhurta || []), b.related_service_slug || '',
    b.source || 'Manual Admin Entry', b.reviewer || req.user.name, status, new Date().toISOString().slice(0, 10)
  );
  logAudit(req.user, 'UPSERT', 'calendar_date', b.gregorian_date, b.observance || '');
  res.json({ ok: true });
});

// Articles CRUD
router.get('/articles', requirePermission('content:read'), (req, res) => {
  res.json({ articles: db.prepare('SELECT * FROM articles ORDER BY id DESC').all() });
});

router.post('/articles', requirePermission('content:write'), (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.slug) return res.status(400).json({ error: 'title and slug required' });
  const status = b.status === 'published' && req.user.role === 'content_editor' ? 'in_review' : (b.status || 'draft');
  const info = db.prepare(`
    INSERT INTO articles (title, slug, category, tags_json, summary, content, author, reviewer, status, publish_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    b.title, b.slug, b.category || 'Vedic Traditions',
    JSON.stringify(b.tags || []), b.summary || '', b.content || '',
    b.author || req.user.name, b.reviewer || req.user.name, status, new Date().toISOString().slice(0, 10)
  );
  logAudit(req.user, 'CREATE', 'article', info.lastInsertRowid, b.title);
  res.status(201).json({ id: info.lastInsertRowid });
});

router.put('/articles/:id', requirePermission('content:read'), (req, res) => {
  const b = req.body || {};
  const existing = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Article not found' });
  db.prepare(`
    UPDATE articles SET title = ?, category = ?, summary = ?, content = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `).run(
    b.title ?? existing.title,
    b.category ?? existing.category,
    b.summary ?? existing.summary,
    b.content ?? existing.content,
    b.status ?? existing.status,
    req.params.id
  );
  logAudit(req.user, 'UPDATE', 'article', req.params.id, b.status ?? existing.status);
  res.json({ ok: true });
});

// Enquiries management & CSV export
router.get('/enquiries', requirePermission('enquiries:read'), (req, res) => {
  const { status, q } = req.query;
  let sql = 'SELECT * FROM enquiries WHERE 1=1';
  const params = [];
  if (status && status !== 'All') {
    sql += ' AND status = ?';
    params.push(status);
  }
  if (q) {
    sql += ' AND (full_name LIKE ? OR mobile LIKE ? OR interested_service LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  sql += ' ORDER BY id DESC';
  res.json({ enquiries: db.prepare(sql).all(...params) });
});

router.patch('/enquiries/:id', requirePermission('enquiries:write'), (req, res) => {
  const { status, internal_notes, assigned_to } = req.body || {};
  const existing = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Enquiry not found' });

  db.prepare(`
    UPDATE enquiries SET status = ?, internal_notes = ?, assigned_to = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `).run(
    status ?? existing.status,
    internal_notes ?? existing.internal_notes,
    assigned_to ?? existing.assigned_to,
    req.params.id
  );
  logAudit(req.user, 'UPDATE', 'enquiry', req.params.id, `Status -> ${status ?? existing.status}`);
  res.json({ ok: true });
});

router.get('/enquiries/export', requirePermission('enquiries:export'), (req, res) => {
  const rows = db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all();
  const headers = ['ID', 'Full Name', 'Mobile', 'City', 'Service', 'Preferred Date', 'Status', 'Source Page', 'Created At'];
  const escape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [
    headers.join(','),
    ...rows.map((r) =>
      [r.id, r.full_name, r.mobile, r.city, r.interested_service, r.preferred_date, r.status, r.source_page, r.created_at]
        .map(escape)
        .join(',')
    ),
  ].join('\n');
  logAudit(req.user, 'EXPORT', 'enquiry', 'all', `Exported ${rows.length} enquiries`);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="muley-guruji-enquiries.csv"');
  res.send(csv);
});

// Settings & Users (Super Admin)
router.put('/settings', requirePermission('*'), (req, res) => {
  const entries = Object.entries(req.body || {});
  const stmt = db.prepare(
    'INSERT INTO site_settings (setting_key, setting_value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP) ON CONFLICT(setting_key) DO UPDATE SET setting_value=excluded.setting_value, updated_at=CURRENT_TIMESTAMP'
  );
  for (const [k, v] of entries) {
    stmt.run(k, JSON.stringify(v));
  }
  logAudit(req.user, 'UPDATE', 'site_settings', 'global', 'Updated site settings');
  res.json({ ok: true });
});

router.get('/users', requirePermission('*'), (req, res) => {
  const users = db.prepare('SELECT id, name, email, role, active, created_at FROM admin_users ORDER BY id ASC').all();
  const logs = db.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT 50').all();
  res.json({ users, logs });
});

module.exports = router;
