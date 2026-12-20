-- Migration v2: Add Packs (16-developer cohorts) and App Library fields

ALTER TABLE apps ADD COLUMN icon_url TEXT NOT NULL DEFAULT '';
ALTER TABLE apps ADD COLUMN is_listed INTEGER NOT NULL DEFAULT 1;
ALTER TABLE apps ADD COLUMN instructions TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS packs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  max_slots INTEGER NOT NULL DEFAULT 16,
  duration_days INTEGER NOT NULL DEFAULT 16,
  current_day INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pack_members (
  id TEXT PRIMARY KEY,
  pack_id TEXT NOT NULL,
  app_id TEXT NOT NULL,
  user_id TEXT,
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (pack_id) REFERENCES packs(id) ON DELETE CASCADE,
  FOREIGN KEY (app_id) REFERENCES apps(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  UNIQUE(pack_id, app_id)
);

CREATE INDEX IF NOT EXISTS idx_pack_members_pack ON pack_members(pack_id);
CREATE INDEX IF NOT EXISTS idx_pack_members_user ON pack_members(user_id);

-- Update existing apps reward to 20 points (matching Testers Community flow)
UPDATE apps SET karma_reward = 20 WHERE karma_reward = 15;

-- Seed additional sample apps so the open 16-slot Pack starts lively at 10/16
INSERT OR IGNORE INTO apps (
  id, owner_user_id, name, package_id, developer_name, developer_handle, category,
  description_tr, description_en, google_group_url, play_web_url, play_android_url,
  accent_color, testers_count, target_testers, current_day, target_days, karma_reward, is_listed, instructions, created_at
) VALUES
(
  'app-kpss-harita', NULL, 'KPSS & AGS Harita', 'com.satlisoft.kpssharita',
  'SatliSoft', '@satlisoft', 'education',
  'İnteraktif Türkiye coğrafya harita quizleri. Harita yakınlaştırma ve çevrimdışı modda test edebilirsiniz.',
  'Interactive geography map quizzes. Please test map zoom gestures and offline mode.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/com.satlisoft.kpssharita',
  'https://play.google.com/store/apps/details?id=com.satlisoft.kpssharita',
  '#06b6d4', 7, 12, 3, 14, 20, 1, 'Uygulamayı açıp en az 1 harita testi çözmeniz yeterli.', '2026-12-20 08:00:00'
),
(
  'app-habit-spark', NULL, 'HabitSpark Daily', 'app.habitspark.tracker',
  'Kaan Demir', '@kaandemir', 'productivity',
  'Günlük alışkanlık zinciri ve sade bildirim takibi.',
  'Minimal daily habit streaks with gentle reminder alerts.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/app.habitspark.tracker',
  'https://play.google.com/store/apps/details?id=app.habitspark.tracker',
  '#f97316', 10, 12, 6, 14, 20, 1, 'Bir alışkanlık ekleyip bugünü işaretleyin.', '2026-12-19 14:00:00'
),
(
  'app-pixel-chess', NULL, 'Pixel Blitz Chess', 'io.pixelblitz.chess',
  'Studio North', '@studionorth', 'games',
  'Hızlı 3 dakikalık satranç bulmacaları ve yapay zekaya karşı maç.',
  'Fast 3-minute blitz chess puzzles and AI match mode.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/io.pixelblitz.chess',
  'https://play.google.com/store/apps/details?id=io.pixelblitz.chess',
  '#8b5cf6', 5, 12, 2, 14, 20, 1, 'Ana ekrandan 1 bulmaca çözüp skor ekranını kontrol edin.', '2026-12-19 11:00:00'
),
(
  'app-fit-bmi', NULL, 'FitLife Tracker', 'com.fitlife.dailybmi',
  'Buse Aydın', '@buseaydin', 'lifestyle',
  'Kilo, kalori ve günlük yürüyüş hedefi takipçisi.',
  'Weight, calorie, and daily step goal tracker.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/com.fitlife.dailybmi',
  'https://play.google.com/store/apps/details?id=com.fitlife.dailybmi',
  '#22c55e', 8, 12, 4, 14, 20, 1, 'Profil bilgilerini girip günlük hedef kartını kontrol edin.', '2026-12-18 16:00:00'
);

-- Seed 1 open Pack (10/16 slots filled, 6 open spots!)
INSERT OR IGNORE INTO packs (id, name, status, max_slots, duration_days, current_day, created_at)
VALUES ('pack-alpha-1', 'Pack Alpha I', 'open', 16, 16, 0, '2026-12-19 10:00:00');

INSERT OR IGNORE INTO pack_members (id, pack_id, app_id, user_id) VALUES
('pm-1', 'pack-alpha-1', 'app-kpss-harita', NULL),
('pm-2', 'pack-alpha-1', 'app-kelime-ustasi', NULL),
('pm-3', 'pack-alpha-1', 'app-pomodoro-zen', NULL),
('pm-4', 'pack-alpha-1', 'app-butce-takip', NULL),
('pm-5', 'pack-alpha-1', 'app-flashcards-ai', NULL),
('pm-6', 'pack-alpha-1', 'app-qr-vault', NULL),
('pm-7', 'pack-alpha-1', 'app-su-hatirlatici', NULL),
('pm-8', 'pack-alpha-1', 'app-habit-spark', NULL),
('pm-9', 'pack-alpha-1', 'app-pixel-chess', NULL),
('pm-10', 'pack-alpha-1', 'app-fit-bmi', NULL);
