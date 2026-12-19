-- Play12 Cloudflare D1 Schema
-- Apply remote: npx wrangler d1 execute play12-db --remote --file=./db/schema.sql
-- Apply local:  npx wrangler d1 execute play12-db --local --file=./db/schema.sql

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  handle TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  karma INTEGER NOT NULL DEFAULT 30,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS apps (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT,
  name TEXT NOT NULL,
  package_id TEXT NOT NULL,
  developer_name TEXT NOT NULL,
  developer_handle TEXT NOT NULL,
  category TEXT NOT NULL,
  description_tr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  google_group_url TEXT NOT NULL,
  play_web_url TEXT NOT NULL,
  play_android_url TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#10b981',
  testers_count INTEGER NOT NULL DEFAULT 1,
  target_testers INTEGER NOT NULL DEFAULT 12,
  current_day INTEGER NOT NULL DEFAULT 1,
  target_days INTEGER NOT NULL DEFAULT 14,
  karma_reward INTEGER NOT NULL DEFAULT 15,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS test_memberships (
  id TEXT PRIMARY KEY,
  app_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  days_completed INTEGER NOT NULL DEFAULT 1,
  checkin_dates TEXT NOT NULL DEFAULT '[]',
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (app_id) REFERENCES apps(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE(app_id, user_id)
);

CREATE TABLE IF NOT EXISTS feedback_notes (
  id TEXT PRIMARY KEY,
  app_id TEXT NOT NULL,
  user_id TEXT,
  author_handle TEXT NOT NULL,
  note TEXT NOT NULL,
  device_info TEXT NOT NULL DEFAULT 'Android Device',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (app_id) REFERENCES apps(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_apps_category ON apps(category);
CREATE INDEX IF NOT EXISTS idx_apps_created ON apps(created_at);
CREATE INDEX IF NOT EXISTS idx_memberships_user ON test_memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_memberships_app ON test_memberships(app_id);
CREATE INDEX IF NOT EXISTS idx_feedback_app ON feedback_notes(app_id);
