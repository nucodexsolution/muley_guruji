const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, 'muley_guruji.db');
const db = new DatabaseSync(DB_PATH);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS service_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT,
      sort_order INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_slug TEXT NOT NULL,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      short_description TEXT NOT NULL,
      overview TEXT,
      why_performed TEXT,
      when_performed TEXT,
      vidhi_steps_json TEXT DEFAULT '[]',
      samagri_json TEXT DEFAULT '[]',
      mantras_json TEXT DEFAULT '[]',
      guruji_guidance TEXT,
      faqs_json TEXT DEFAULT '[]',
      related_slugs_json TEXT DEFAULT '[]',
      image_url TEXT,
      seo_title TEXT,
      meta_description TEXT,
      reviewer_name TEXT DEFAULT 'Purohit Mukund Muley (Draft)',
      last_reviewed TEXT,
      status TEXT DEFAULT 'published',
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS rashis (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      english_name TEXT NOT NULL,
      devanagari TEXT,
      slug TEXT NOT NULL UNIQUE,
      element TEXT,
      ruling_planet TEXT,
      icon_name TEXT,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS predictions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      year INTEGER NOT NULL,
      rashi_slug TEXT NOT NULL,
      month INTEGER,
      title TEXT NOT NULL,
      summary TEXT,
      sections_json TEXT DEFAULT '{}',
      important_dates_json TEXT DEFAULT '[]',
      guruji_guidance TEXT,
      author_reviewer TEXT DEFAULT 'Purohit Mukund Muley',
      status TEXT DEFAULT 'published',
      publish_date TEXT,
      seo_title TEXT,
      meta_description TEXT,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(year, rashi_slug, month)
    );

    CREATE TABLE IF NOT EXISTS calendar_locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      state TEXT,
      timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
      latitude REAL,
      longitude REAL,
      is_default INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS calendar_dates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      gregorian_date TEXT NOT NULL,
      year INTEGER NOT NULL,
      month INTEGER NOT NULL,
      day INTEGER NOT NULL,
      location_id INTEGER NOT NULL DEFAULT 1,
      tithi TEXT,
      paksha TEXT,
      hindu_month TEXT,
      convention TEXT DEFAULT 'Amanta (Maharashtra)',
      nakshatra TEXT,
      yoga TEXT,
      karana TEXT,
      sunrise TEXT,
      sunset TEXT,
      rahu_kaal TEXT,
      yamaganda TEXT,
      gulika_kaal TEXT,
      abhijit_muhurta TEXT,
      observance TEXT,
      date_type TEXT DEFAULT 'regular',
      muhurta_json TEXT DEFAULT '[]',
      related_service_slug TEXT,
      source TEXT DEFAULT 'Sample Panchang Reference (Pending Verification)',
      reviewer TEXT DEFAULT 'Purohit Mukund Muley',
      status TEXT DEFAULT 'published',
      last_reviewed TEXT,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(gregorian_date, location_id)
    );

    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      tags_json TEXT DEFAULT '[]',
      summary TEXT,
      content TEXT,
      image_url TEXT,
      author TEXT DEFAULT 'Muley Guruji Editorial',
      reviewer TEXT DEFAULT 'Purohit Mukund Muley',
      status TEXT DEFAULT 'published',
      publish_date TEXT,
      seo_title TEXT,
      meta_description TEXT,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      city TEXT,
      interested_service TEXT,
      preferred_date TEXT,
      message TEXT,
      source_page TEXT,
      consent_accepted INTEGER DEFAULT 1,
      status TEXT DEFAULT 'New',
      internal_notes TEXT DEFAULT '',
      assigned_to TEXT DEFAULT '',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      setting_key TEXT PRIMARY KEY,
      setting_value TEXT NOT NULL,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      user_name TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      details TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

function logAudit(user, action, entityType, entityId = '', details = '') {
  const stmt = db.prepare(
    'INSERT INTO audit_logs (user_id, user_name, action, entity_type, entity_id, details) VALUES (?, ?, ?, ?, ?, ?)'
  );
  stmt.run(
    user ? user.id : null,
    user ? user.name : 'System',
    action,
    entityType,
    String(entityId ?? ''),
    typeof details === 'string' ? details : JSON.stringify(details)
  );
}

initSchema();

module.exports = { db, initSchema, logAudit };
