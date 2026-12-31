# Laporan Tugas Pekan 14 — Deployment Aplikasi Web Full-Stack (FitTrack)

- **Nama / NIM**: Aiko Dwijo Hendarto / 103122400049
- **Frontend Production (Vercel)**: https://fittrack-web-nine.vercel.app (halaman Membership + AI Draft: https://fittrack-web-nine.vercel.app/pages/membership.html)
- **Backend Production (Railway)**: https://fittrack-api-production-846ea05e.up.railway.app (health check: https://fittrack-api-production-846ea05e.up.railway.app/api/health)
- **Database Production**: Railway Managed PostgreSQL 18 (`ghcr.io/railwayapp-templates/postgres-ssl:18`, jaringan privat internal `${{Postgres.DATABASE_URL}}`)
- **Repositori GitHub**: https://github.com/aikodwijohendarto/FITTRACK

---

## 1. Deployment Proyek

Aplikasi FitTrack dari Pekan 11 dan Pekan 13 di-deploy ke lingkungan production dengan arsitektur lintas platform:
- **Frontend** (`gym-website/` + hasil bundle React `backend/frontend/manager.jsx`): di-host di **Vercel** pada domain publik `https://fittrack-web-nine.vercel.app`.
- **Backend API** (`backend/` — NestJS + Prisma + JWT Auth + Helmet + Google Gemini `gemini-3.5-flash-lite`): di-host di **Railway** pada domain publik `https://fittrack-api-production-846ea05e.up.railway.app`.
- **Database Terkelola**: **Railway Managed PostgreSQL 18** dengan volume persisten `/var/lib/postgresql/data`, terhubung privat ke backend lewat `${{Postgres.DATABASE_URL}}`.

## 2. Audit Konfigurasi (Sebelum vs Sesudah)

| Konfigurasi | Sebelum (Hard-coded / Lokal) | Sesudah (Environment Variable) |
| --- | --- | --- |
| Bind host & port (`backend/src/main.ts`) | `app.listen(Number(process.env.PORT ?? 3000), '127.0.0.1')` | `HOST` (default `'0.0.0.0'`), `PORT` (disuntik Railway) |
| CORS (`backend/src/main.ts`) | Belum dikonfigurasi (satu origin lokal) | `CORS_ORIGIN` (allowlist origin Vercel, koma-separated) + `Helmet crossOriginResourcePolicy: 'cross-origin'` |
| Base URL API frontend (`plan-common.js`, `membership-preview.js`) | Path relatif `'/api/membership-plans'` | `API_BASE_URL` di Vercel -> menghasilkan `gym-website/js/runtime-config.js` (gitignored) saat build |
| Masa berlaku JWT (`backend/src/auth/auth.module.ts`) | Hard-coded `expiresIn: 900` | `JWT_EXPIRES_IN` (default `900`) |
| Timeout & Referer AI (`backend/src/ai/ai.service.ts`) | `timeoutMs = 15000`, `'http://127.0.0.1:3000'` | `AI_TIMEOUT_MS`, `APP_PUBLIC_URL` |
| Kredensial & secret (`DATABASE_URL`, `JWT_SECRET`, `MANAGER_INVITE`, `GEMINI_API_KEY`) | Tersimpan di `backend/.env` lokal (`.gitignore`) | Variabel lingkungan terkelola di Railway (rotasi baru untuk production) |

## 3. Database Production & Perbedaan Migrasi

Production menggunakan **Railway Managed PostgreSQL 18** dengan volume persisten dan komunikasi privat internal (`postgres.railway.internal:5432`) sehingga port database tidak perlu dibuka ke publik.

- **Pengembangan lokal (`npx prisma migrate dev`)**: interaktif, mendeteksi *drift*, membuat file SQL migrasi baru, dan dapat me-reset database lokal jika terjadi ketidaksesuaian riwayat migrasi.
- **Production (`npx prisma migrate deploy`)**: dijalankan otomatis pada `preDeployCommand` Railway sebelum container baru menerima trafik; bersifat non-interaktif, hanya menerapkan file migrasi yang sudah di-commit di `backend/prisma/migrations/`, tidak pernah membuat migrasi baru, dan tidak pernah me-reset atau menghapus data produksi. Setelahnya `npm run db:seed` dijalankan secara idempotent untuk memastikan 12 paket awal tersedia tanpa menimpa data yang sudah ada.

## 4. Konfigurasi & Bukti CORS Lintas Origin

Frontend (`https://fittrack-web-nine.vercel.app`) dan backend (`https://fittrack-api-production-846ea05e.up.railway.app`) berjalan pada origin berbeda. Komunikasi berhasil tanpa CORS error karena:
1. Backend mengaktifkan `app.enableCors({ origin: allowedOrigins, methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'], allowedHeaders: ['Content-Type', 'Authorization'] })` dengan `CORS_ORIGIN` berisi domain Vercel secara eksplisit (bukan wildcard `*`).
2. `helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } })` mengizinkan respons JSON dibaca oleh browser lintas origin.
3. Frontend menyuntikkan `API_BASE_URL` saat build ke `runtime-config.js` agar `fetch()` mengarah ke domain Railway.

## 5. Bukti Pengujian Asli di Production

- [01-prod-app-ai-draft.png](screenshots/tugas-14/01-prod-app-ai-draft.png) — Aplikasi FitTrack + fitur AI Plan Draft Assistant berjalan live di `https://fittrack-web-nine.vercel.app/pages/membership.html`
- [02-prod-devtools-cors-headers.png](screenshots/tugas-14/02-prod-devtools-cors-headers.png) — Chrome DevTools Network (Headers): preflight CORS `OPTIONS` lintas origin `https://fittrack-web-nine.vercel.app` -> `https://fittrack-api-production-846ea05e.up.railway.app/api/ai/plan-draft` (`204 No Content`, `Access-Control-Allow-Origin: https://fittrack-web-nine.vercel.app`, `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`)
- [03-prod-devtools-ai-response.png](screenshots/tugas-14/03-prod-devtools-ai-response.png) — Chrome DevTools Network (Response): respons JSON fitur AI `200 OK` di production tanpa CORS error
