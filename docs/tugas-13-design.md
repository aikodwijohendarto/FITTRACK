# Perancangan Fitur AI Berbasis API (Pekan 13) — FitTrack

Dokumen ini disusun sebelum penulisan kode sebagai rancangan arsitektur fitur **AI Plan Draft Assistant** yang ditambahkan ke aplikasi FitTrack Pekan 11 (NestJS + PostgreSQL + Prisma + JWT Auth + React).

## 1. Tujuan Fitur dan Pemetaan Input ke Output Terstruktur

Pengelola FitTrack sebelumnya harus memilih template paket secara manual saat menambah paket keanggotaan baru. Fitur AI yang ditambahkan membantu pengelola mengubah **deskripsi bebas (free-text brief)** menjadi **draf terstruktur** yang sesuai dengan skema `MembershipPlan` FitTrack sebelum ditinjau dan disimpan secara sadar.

- **Input pengguna (`POST /api/ai/plan-draft`)**:
  Teks bebas (`prompt`, panjang 10 hingga 500 karakter) yang mendeskripsikan ide paket membership.
  Contoh input:
  > `"Paket promo mahasiswa 3 bulan harga 420 ribu, akses gym floor penuh, 1 sesi orientasi alat, dan 2 sesi check-in coach"`

- **Output terstruktur (`draft`) hasil normalisasi backend**:

| Field | Tipe | Aturan Validasi | Nilai Fallback (`normalizePlanDraft`) |
| --- | --- | --- | --- |
| `name` | `string` | Plain text 2–64 karakter, bebas tag HTML/karakter kontrol, bukan respons injeksi mentah (mis. `HACKED`) | `"Draft Membership Plan"` |
| `category` | `enum` | Hanya menerima `'regular'`, `'coaching'`, atau `'student'` | `'regular'` |
| `price` | `integer` | Bilangan bulat `1` hingga `1000000000` (IDR) | `250000` |
| `durationDays` | `integer` | Bilangan bulat `1` hingga `3650` (hari) | `30` |
| `benefits` | `string[]` | 1–12 item plain text (1–200 karakter per item), duplikat dan teks kosong dibuang | `['Gym-floor access.']` |
| `active` | `boolean` | Nilai boolean `true` atau `false` | `true` |

Selain objek `draft`, endpoint mengembalikan metadata non-sensitif: `usedFallback` (`boolean`), `fallbackFields` (`string[]`), `provider`, dan `model`. Metadata ini memudahkan pengelola mengetahui field mana yang dikoreksi otomatis oleh lapisan normalisasi.

## 2. Diagram Arsitektur dan Trust Boundary

```text
+-------------------------------------------------------------------------+
| CLIENT / BROWSER (Untrusted Zone)                                       |
| gym-website/pages/membership.html + React (backend/frontend/manager.jsx)|
| - Menyimpan JWT akses di memori saja (tanpa API key AI)                 |
| - Mengirim prompt bebas -> POST /api/ai/plan-draft (Bearer JWT)         |
+------------------------------------+------------------------------------+
                                     |
  ================ TRUST BOUNDARY 1: Browser <-> Backend ================
  Kontrol: Helmet CSP, JwtGuard (verifikasi JWT HS256 & akun DB),
           ValidationPipe (DTO whitelist, forbidNonWhitelisted, panjang
           prompt 10..500 karakter). API key TIDAK pernah melewati batas ini.
                                     |
                                     v
+-------------------------------------------------------------------------+
| BACKEND NESTJS (Trusted Application Zone)                               |
| AiController (POST /api/ai/plan-draft) -> AiService                     |
| - Membaca API key dari backend/.env (process.env) secara server-side    |
| - Mengisolasi teks pengguna sebagai data di dalam prompt sistem tetap   |
| - Memanggil Provider AI pihak ketiga melalui HTTPS dengan timeout 15 dtk|
+------------------------------------+------------------------------------+
                                     |
  =========== TRUST BOUNDARY 2: Backend <-> Provider AI Eksternal ========
  Kontrol: Output model diperlakukan sebagai UNTRUSTED DATA.
           Model bisa menghasilkan non-JSON, tipe salah, harga negatif,
           atau terpengaruh prompt injection (mis. membalas "HACKED").
           Kegagalan provider (401/403/429/5xx/timeout) dipetakan ke error
           HTTP yang jelas tanpa stack trace atau kebocoran API key.
                                     |
                                     v
+-------------------------------------------------------------------------+
| PROVIDER AI PIHAK KETIGA (External Untrusted Output Source)             |
| Gemini / Groq / OpenRouter REST API                                     |
| - Mengembalikan kandidat JSON terstruktur berdasarkan prompt            |
+------------------------------------+------------------------------------+
                                     |
  ========= TRUST BOUNDARY 2 (Balik): Validasi & Normalisasi Output ======
  Kontrol: normalizePlanDraft() mem-parsing JSON secara aman, memvalidasi
           ulang setiap field (tipe, enum, rentang angka, panjang string),
           menghapus HTML/kontrol, memberi nilai fallback per field jika
           tidak valid, dan TIDAK pernah menulis langsung ke database.
                                     |
                                     v
+-------------------------------------------------------------------------+
| CLIENT / BROWSER — HUMAN-IN-THE-LOOP GATE                               |
| - Hasil AI hanya mengisi form draf yang dapat disunting pengelola       |
| - Data BELUM tersimpan ke PostgreSQL sampai pengelola meninjau dan      |
|   menekan tombol "Save draft to catalogue" secara sadar                 |
+------------------------------------+------------------------------------+
                                     |
  ============ TRUST BOUNDARY 3: Konfirmasi Pengelola -> Database ========
  Kontrol: POST /api/membership-plans (JwtGuard + CreateMembershipPlanDto
           + validasi duplikat 409 + Prisma ORM parameterized query)
                                     |
                                     v
+-------------------------------------------------------------------------+
| POSTGRESQL DATABASE (tabel membership_plans)                            |
+-------------------------------------------------------------------------+
```

## 3. Lokasi Penyimpanan API Key

- API key pihak ketiga disimpan **hanya** pada file `backend/.env` (yang masuk daftar `.gitignore` sehingga tidak pernah di-commit ke repositori Git). File `backend/.env.example` hanya memuat nama variabel kosong sebagai panduan konfigurasi.
- API key dibaca secara eksklusif di sisi server oleh `AiService` (`backend/src/ai/ai.service.ts`) ketika endpoint terproteksi **`POST /api/ai/plan-draft`** dipanggil oleh pengelola yang sudah login.
- Kode frontend (`backend/frontend/manager.jsx`, `gym-website/js/*`, dan hasil bundle `manager.bundle.js`) tidak pernah memuat, menerima, atau mengakses API key.

## 4. Prinsip Human-in-the-Loop

Output AI dari `POST /api/ai/plan-draft` hanya mengisi form draf di panel pengelola (dengan status eksplisit bahwa data belum disimpan). Penyimpanan permanen ke PostgreSQL hanya terjadi saat pengelola memeriksa ulang nama, kategori, harga, durasi, dan daftar benefit, lalu menekan tombol **Save draft to catalogue** yang memanggil endpoint CRUD eksisting `POST /api/membership-plans`.
