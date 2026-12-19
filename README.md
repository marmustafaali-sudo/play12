# Play12 — Google Play 12 Tester & 14-Day Closed Testing Community

Google Play kişisel geliştirici hesapları için zorunlu olan **12 deneyici × 14 gün kapalı test** kuralını karşılıklı dayanışma ("test et, test edil") ile tamamlamayı sağlayan, Türkçe ve İngilizce iki dilli topluluk platformu.

## Özellikler

- **TR / EN Çift Dil Desteği:** Tek tıkla Türkçe ve İngilizce arasında anında geçiş.
- **Karşılıklı Test & Karma Sistemi:** Başka geliştiricilerin uygulamalarını test ederek karma kazan, kendi uygulamanı öne çıkar.
- **12 Deneyici + 14 Günlük Check-in Takibi:** Her uygulama için `X / 12` deneyici ilerleme çubuğu, günlük check-in butonu ve 14 günlük seri takibi.
- **Google Play Console Kontrol Listesi:** Google Groups bağlantısı, Web opt-in ve Android opt-in URL'leri için adım adım doğrulama ve rehber.
- **Cloudflare Pages + D1 Hazır Mimari:** `wrangler.toml`, `db/schema.sql` ve `functions/api/apps.ts` ile Cloudflare domain'ine dakikalar içinde yayınlanmaya hazır.

## Yerel Geliştirme (Local Dev)

```powershell
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın. Yerelde Cloudflare D1 bağlı değilken uygulama otomatik olarak `localStorage` tabanlı demo verileriyle tam etkileşimli çalışır.

## Cloudflare Pages & Custom Domain Yayınlama

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. GitHub'dan `play12` reposunu seçin.
3. Build ayarları:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Custom domains** sekmesinden Cloudflare'deki alan adınızı (`orn: play12.domaininiz.com` veya ana domain) tek tıkla bağlayın.
5. (Opsiyonel — kalıcı veritabanı için) D1 kurulumu:
   ```powershell
   npx wrangler d1 create play12-db
   # Çıktıdaki database_id değerini wrangler.toml içine yazın
   npx wrangler d1 execute play12-db --remote --file=./db/schema.sql
   ```
   Cloudflare Pages proje ayarlarında **Settings → Bindings → Add → D1 database** ile `DB` binding'ini `play12-db` veritabanına bağlayın.
