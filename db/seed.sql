-- Initial sample community apps (idempotent via INSERT OR IGNORE)

INSERT OR IGNORE INTO apps (
  id, owner_user_id, name, package_id, developer_name, developer_handle, category,
  description_tr, description_en, google_group_url, play_web_url, play_android_url,
  accent_color, testers_count, target_testers, current_day, target_days, karma_reward, created_at
) VALUES
(
  'app-kelime-ustasi', NULL, 'Kelime Ustası', 'com.alistudio.kelimeustasi',
  'Mert Kaya', '@mertdev', 'games',
  'Günlük Türkçe kelime bulmaca ve hız modu. Özellikle çevrimdışı modda skor kaydını ve ipucu animasyonlarını test edebilir misiniz?',
  'Daily Turkish & English word puzzle with speed mode. Please test offline score persistence and hint animations.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/com.alistudio.kelimeustasi',
  'https://play.google.com/store/apps/details?id=com.alistudio.kelimeustasi',
  '#10b981', 9, 12, 5, 14, 15, '2026-12-14 10:00:00'
),
(
  'app-pomodoro-zen', NULL, 'FocusPulse Timer', 'io.focuspulse.pomodoro',
  'Sarah Chen', '@sarahbuilds', 'productivity',
  'Minimalist Pomodoro ve odaklanma sayacı. Ekran kapalıyken bildirim sesinin zamanında çalıp çalmadığını kontrol etmenizi rica ederim.',
  'Minimalist Pomodoro & deep-work timer with ambient rain sounds. Looking for testers to verify lock-screen alarm reliability.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/io.focuspulse.pomodoro',
  'https://play.google.com/store/apps/details?id=io.focuspulse.pomodoro',
  '#6366f1', 11, 12, 9, 14, 15, '2026-12-10 14:20:00'
),
(
  'app-butce-takip', NULL, 'CepBütçe', 'com.cepb.harcamatakip',
  'Emre Yılmaz', '@emreyilmaz', 'finance',
  'Fiş fotoğrafından otomatik harcama çıkaran kişisel bütçe uygulaması. Kategori grafikleri ve CSV dışa aktarma ekranını test ediyoruz.',
  'Personal expense tracker with receipt OCR scanning. Testing category breakdown charts and CSV export.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/com.cepb.harcamatakip',
  'https://play.google.com/store/apps/details?id=com.cepb.harcamatakip',
  '#f59e0b', 6, 12, 2, 14, 15, '2026-12-17 08:30:00'
),
(
  'app-flashcards-ai', NULL, 'LingoDeck Cards', 'app.lingodeck.spacedrep',
  'Lucas Weber', '@lucas_mobile', 'education',
  'Aralıklı tekrar (spaced repetition) yöntemiyle yabancı dil kelime kartları. Sesli telaffuz ve karanlık tema geçişlerini test edebilirsiniz.',
  'Spaced repetition flashcards for learning German, Turkish & Spanish. Testing TTS pronunciation and dark theme transitions.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/app.lingodeck.spacedrep',
  'https://play.google.com/store/apps/details?id=app.lingodeck.spacedrep',
  '#0ea5e9', 14, 12, 12, 14, 15, '2026-12-07 16:45:00'
),
(
  'app-qr-vault', NULL, 'QuickQR Toolkit', 'dev.quickqr.scanner',
  'Deniz Arslan', '@deniz_dev', 'tools',
  'Reklamsız, hızlı Wi-Fi ve vCard QR kod tarayıcı & oluşturucu. Düşük ışıkta kamera odaklamasını denemeniz çok faydalı olur.',
  'Ad-free Wi-Fi & vCard QR code scanner and generator. Would appreciate low-light camera autofocus testing.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/dev.quickqr.scanner',
  'https://play.google.com/store/apps/details?id=dev.quickqr.scanner',
  '#ec4899', 8, 12, 4, 14, 15, '2026-12-15 11:15:00'
),
(
  'app-su-hatirlatici', NULL, 'HydroTrack Daily', 'com.hydrotrack.water',
  'Nadia Patel', '@nadiakotlin', 'lifestyle',
  'Günlük su içme alışkanlığı takipçisi ve ana ekran widget’ı. Widget boyutlandırma ve hatırlatma saatlerini test ediyoruz.',
  'Daily hydration tracker with Material You home-screen widget. Testing widget resizing and custom reminder intervals.',
  'https://groups.google.com/g/play12-sample-testers',
  'https://play.google.com/apps/testing/com.hydrotrack.water',
  'https://play.google.com/store/apps/details?id=com.hydrotrack.water',
  '#14b8a6', 12, 12, 10, 14, 15, '2026-12-09 09:00:00'
);

INSERT OR IGNORE INTO feedback_notes (id, app_id, user_id, author_handle, note, device_info, created_at) VALUES
('fb-1', 'app-kelime-ustasi', NULL, '@elif_android', 'İlk açılış çok hızlı! Günlük görev kartındaki yazı küçük ekranlarda biraz sıkışıyor.', 'Pixel 7a · Android 15', '2026-12-18 12:00:00'),
('fb-2', 'app-pomodoro-zen', NULL, '@can_indie', 'Lock screen notification worked reliably on OneUI 6.1. Love the rain sound loop.', 'Galaxy S23 · Android 14', '2026-12-17 15:30:00'),
('fb-3', 'app-flashcards-ai', NULL, '@zeynep_qa', 'TTS works smoothly and offline deck sync had zero crashes over 10 days.', 'Xiaomi 13T · Android 14', '2026-12-16 18:10:00');
