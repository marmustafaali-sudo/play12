# Play12 — Google Play 12 Tester & 14-Day Closed Testing Community

Google Play kişisel geliştirici hesapları için zorunlu olan **12 deneyici × 14 gün kapalı test** kuralını karşılıklı dayanışma ("test et, test edil") ile tamamlamayı sağlayan, Türkçe ve İngilizce iki dilli topluluk platformu.

- **Canlı Site:** https://play12.mar-mustafa-ali.workers.dev
- **Altyapı:** React + TypeScript + Tailwind CSS + Cloudflare Workers Static Assets + Cloudflare D1 (`play12-db`, WEUR)

## Özellikler

- **TR / EN Çift Dil Desteği:** Tek tıkla Türkçe ve İngilizce arasında anında geçiş.
- **Gerçek Kullanıcı Hesapları & Oturum (Cloudflare D1):** E-posta + şifre (Web Crypto PBKDF2-SHA256) kayıt/giriş ve `HttpOnly` oturum çerezleri; yeni üyelere +30 başlangıç karması.
- **Canlı D1 Veritabanı:** Uygulamalar, tester sayıları, 14 günlük günlük check-in serileri, karma puanları ve cihaz geri bildirimleri Cloudflare D1 üzerinde kalıcı saklanır.
- **Google Play Console Kontrol Listesi:** Google Groups bağlantısı, Web opt-in ve Android opt-in URL'leri için adım adım doğrulama ve 3 dakikalık rehber.

## Yerel Geliştirme

```powershell
npm install
npx wrangler d1 execute play12-db --local --file=./db/schema.sql
npx wrangler d1 execute play12-db --local --file=./db/seed.sql
npm run build
npm run cf:dev
```

## Yayınlama (Cloudflare Workers)

```powershell
npm run cf:deploy
```

## Özel Alan Adı (Custom Domain) Bağlama

Cloudflare hesabındaki bir alan adını (`play12.domainin.com` veya ana domain) bağlamak için `wrangler.jsonc` içine `routes` eklenebilir:

```jsonc
"routes": [
  { "pattern": "play12.domainin.com", "custom_domain": true }
]
```

Ardından `npm run cf:deploy` çalıştırmak yeterlidir; SSL sertifikası ve DNS kaydı Cloudflare tarafından otomatik oluşturulur.
