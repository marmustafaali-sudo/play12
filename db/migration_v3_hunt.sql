-- Migration v3: Reputation (RP), Strikes, Mandatory Setup flag, and Pack Daily Tasks

ALTER TABLE users ADD COLUMN reputation INTEGER NOT NULL DEFAULT 100;
ALTER TABLE users ADD COLUMN strikes INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN setup_completed INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS pack_daily_checkins (
  id TEXT PRIMARY KEY,
  pack_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  target_app_id TEXT NOT NULL,
  checkin_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (pack_id) REFERENCES packs(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (target_app_id) REFERENCES apps(id) ON DELETE CASCADE,
  UNIQUE(pack_id, user_id, target_app_id, checkin_date)
);

CREATE INDEX IF NOT EXISTS idx_pack_checkins_lookup
  ON pack_daily_checkins(pack_id, user_id, checkin_date);
