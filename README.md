# FitTrack Fitness Club — Tugas 9 & Tugas 10

Aplikasi web full-stack **FitTrack Fitness Club** dengan frontend katalog Membership (`gym-website/`) dan backend REST API **NestJS + PostgreSQL + Prisma ORM** (`backend/`).

Demo memakai satu peran, yaitu pemilik FitTrack. Melalui satu halaman [Membership](http://127.0.0.1:3000/pages/membership.html), pemilik dapat melihat katalog paket dan mengelola paket (tambah, edit, hapus) yang tersimpan permanen di PostgreSQL.

## Menjalankan aplikasi (Tugas 10 — PostgreSQL + Prisma)

Gunakan Node.js 24, npm, dan server PostgreSQL lokal (mis. PostgreSQL 17 pada `127.0.0.1:5432`, database `fittrack`).

1. Salin `backend/.env.example` menjadi `backend/.env` dan sesuaikan kredensial PostgreSQL lokal (`backend/.env` diabaikan Git).
2. Dari folder proyek:

```powershell
cd backend
npm ci
npx prisma migrate dev
npm run db:seed
npm run start:dev
```

Script `npm run db:seed` memasukkan 12 paket awal dari `initial-plans.ts` secara **idempotent** (paket yang sudah ada di database dilewati sehingga tidak menggandakan atau menimpa perubahan data yang sudah tersimpan).

Buka [Membership](http://127.0.0.1:3000/pages/membership.html). Klik **Add plan**, pilih kategori dan template, isi nama unik, lalu **Add package**. Pilih nama pada **Saved package** untuk mengedit atau menghapus paket. Semua perubahan tersimpan permanen di PostgreSQL dan tetap ada setelah server NestJS di-restart.

## Struktur dan arsitektur

- **Prisma Schema** (`backend/prisma/schema.prisma`): mendefinisikan enum `PlanCategory` (`regular`, `coaching`, `student`) dan model `MembershipPlan` yang dipetakan ke tabel PostgreSQL `membership_plans` dengan kolom `id`, `name`, `category`, `price`, `duration_days`, `benefits` (`text[]`), `active`, `created_at`, `updated_at`, serta unique constraint `(category, name)`.
- **PrismaService** (`backend/src/prisma/prisma.service.ts` & `prisma.module.ts`): provider NestJS global yang memperluas `PrismaClient` serta mengelola `$connect()` dan `$disconnect()` melalui lifecycle hooks.
- **Service** (`backend/src/membership-plans/membership-plans.service.ts`): menerima `PrismaService` lewat constructor injection dan menggantikan penyimpanan array Tugas 9 dengan query Prisma Client, tetap menjaga validasi duplikat case-insensitive (409) dan pengecekan ID tidak ditemukan (404).
- **Controller** (`backend/src/membership-plans/membership-plans.controller.ts`): mempertahankan kontrak REST API yang dipakai frontend (`/api/membership-plans`).
- **Bonus Query Controller** (`backend/src/membership-plans/membership-plan-stats.controller.ts`): menambahkan endpoint query lanjutan (`count`, `groupBy`, `aggregate`, dan filter `where`) tanpa mengubah controller utama.
- **View** (`gym-website/pages/membership.html`): katalog dan form pengelolaan pada satu halaman memakai API yang sama melalui `js/plan-common.js`.
- **DTO & ValidationPipe** (`backend/src/membership-plans/dto/` & `src/main.ts`): memvalidasi input create, partial update, dan query filter, serta menolak field tambahan (`whitelist`, `forbidNonWhitelisted`).

## Endpoint dan pengujian

Base URL lokal adalah `http://127.0.0.1:3000/api/membership-plans`. Gunakan [koleksi request](docs/membership.http) dengan ekstensi REST Client di VS Code.

| Method | Jalur | Hasil sukses |
| --- | --- | --- |
| GET | `/api/membership-plans` | 200, daftar paket dari PostgreSQL |
| POST | `/api/membership-plans` | 201, paket dengan ID baru tersimpan di DB |
| GET | `/api/membership-plans/:id` | 200, satu paket |
| PATCH | `/api/membership-plans/:id` | 200, paket setelah perubahan |
| DELETE | `/api/membership-plans/:id` | 204, body kosong |
| GET | `/api/membership-plan-stats` *(Bonus)* | 200, statistik total, aktif/nonaktif, ringkasan harga, dan jumlah per kategori (`count`, `groupBy`, `aggregate`) |
| GET | `/api/membership-plan-stats/filter` *(Bonus)* | 200, filter dinamis (`where`: `category`, `active`, `minPrice`, `maxPrice`, `search`) |

Nama paket harus unik dalam satu kategori, termasuk saat mengubah nama atau kategori. Service mengembalikan `409 Conflict` untuk duplikat, `404 Not Found` untuk ID yang tidak ditemukan, dan `400 Bad Request` untuk DTO yang tidak valid.

## Bukti pengerjaan — Tugas 10 (PostgreSQL + Prisma)

Bukti pengujian Tugas 10 tersimpan di [docs/screenshots/tugas-10](docs/screenshots/tugas-10/):

| Tahap | Bukti |
| --- | --- |
| Prisma schema (`schema.prisma`) dan status migrasi (`prisma migrate dev`) | [01](docs/screenshots/tugas-10/01-prisma-schema-migration.png) |
| Verifikasi tabel PostgreSQL (`\dt`, `\d membership_plans`), seed idempotent, dan 12 data awal | [02](docs/screenshots/tugas-10/02-postgres-table-seed.png) |
| `PrismaService` provider dan dependency injection pada `MembershipPlansService` | [03](docs/screenshots/tugas-10/03-prisma-service-di.png) |
| Pengujian API CRUD: GET list, POST create (201), GET detail (200), PATCH update (200) | [04](docs/screenshots/tugas-10/04-api-crud-create-read.png) |
| Pengujian error validasi DTO (400) dan konflik duplikat nama (409) | [05](docs/screenshots/tugas-10/05-api-validation-conflict.png) |
| Bukti persistensi data setelah restart server NestJS (PID 42748 → PID 32920) | [06](docs/screenshots/tugas-10/06-api-persistence-restart.png) |
| Pengujian DELETE (204), GET setelah hapus (404), dan verifikasi jumlah baris PostgreSQL (12) | [07](docs/screenshots/tugas-10/07-api-delete-notfound.png) |
| Bonus endpoint query lanjutan: statistik (`count`/`groupBy`/`aggregate`) dan filter (`where`) | [08](docs/screenshots/tugas-10/08-api-bonus-stats-filter.png) |
| Tampilan halaman Membership — Desktop (1280×900) | [09](docs/screenshots/tugas-10/09-frontend-desktop-catalog.png) |
| Tampilan halaman Membership — Mobile (390×844) | [10](docs/screenshots/tugas-10/10-frontend-mobile-catalog.png) |
| Verifikasi alur CRUD langsung melalui antarmuka Membership (Add → Edit → Delete) | [11](docs/screenshots/tugas-10/11-frontend-ui-crud-verified.png) |
| Prisma Studio — Tabel PostgreSQL `MembershipPlan` (12 paket awal hasil seed) | [12](docs/screenshots/tugas-10/12-prisma-studio-table.png) |
| Prisma Studio — Data uji tersimpan di PostgreSQL (`Showing 13 of 13`) | [13](docs/screenshots/tugas-10/13-prisma-studio-persisted.png) |

## Bukti pengerjaan — Tugas 9 (Arsip)

Bukti Tugas 9 disimpan terpisah di [docs/screenshots/tugas-9](docs/screenshots/tugas-9/):

| Tahap | Bukti |
| --- | --- |
| Nest CLI (`nest g resource`) dan entity `MembershipPlan` | [01](docs/screenshots/tugas-9/01-cli-entity.png) |
| Controller, dependency injection, dan service CRUD (in-memory array) | [02](docs/screenshots/tugas-9/02-controller.png), [03](docs/screenshots/tugas-9/03-service.png) |
| Validasi DTO (`class-validator`) dan `ValidationPipe` global + log server NestJS | [04](docs/screenshots/tugas-9/04-validation.png), [05](docs/screenshots/tugas-9/05-global-pipe.png) |
| REST Client: GET daftar, POST (201), GET detail (200), PATCH (200) | [06](docs/screenshots/tugas-9/06-get-list.png), [07](docs/screenshots/tugas-9/07-create.png), [08](docs/screenshots/tugas-9/08-get-one.png), [09](docs/screenshots/tugas-9/09-update.png) |
| REST Client: Duplikat (409), validasi (400), DELETE (204), ID terhapus (404) | [10](docs/screenshots/tugas-9/10-conflict.png), [11](docs/screenshots/tugas-9/11-validation-error.png), [12](docs/screenshots/tugas-9/12-delete.png), [13](docs/screenshots/tugas-9/13-not-found.png) |
| Frontend Membership: modal tambah & paket baru tampil di katalog | [14](docs/screenshots/tugas-9/14-frontend-add-modal.png), [15](docs/screenshots/tugas-9/15-frontend-created.png) |
| Frontend Membership: modal edit, paket berubah, & paket dihapus kembali ke 12 paket awal | [16](docs/screenshots/tugas-9/16-frontend-edit-modal.png), [17](docs/screenshots/tugas-9/17-frontend-updated.png), [18](docs/screenshots/tugas-9/18-frontend-deleted.png) |

## Build & pengujian

```powershell
cd backend
npm run build
npm run lint
npm test
npm run test:e2e
```

Untuk catatan aset dan desain frontend, lihat [dokumentasi website](gym-website/README.md).
