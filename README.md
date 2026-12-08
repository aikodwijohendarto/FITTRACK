# FitTrack Fitness Club — Tugas 9

Demo ini memakai satu peran, yaitu pemilik FitTrack. Melalui halaman Membership, pemilik melihat katalog dan mengelola paket dengan REST API NestJS.

## Menjalankan aplikasi

Gunakan Node.js 24 dan npm. Dari folder proyek:

```powershell
cd backend
npm ci
npm run start:dev
```

Buka [Membership](http://127.0.0.1:3000/pages/membership.html). Klik **Add plan**, pilih kategori dan template, isi nama unik, lalu **Add package**. Pilih nama pada **Saved package** untuk mengedit atau menghapus paket. Katalog diperbarui setelah setiap operasi. Untuk menghentikan server, tekan Ctrl+C.

## Struktur dan data

- **Model** berada di `backend/src/membership-plans/entities/`. Setiap paket memiliki ID numerik yang dibuat server, nama, kategori, harga dalam rupiah, durasi dalam hari, daftar manfaat, dan status aktif.
- **Service** di `membership-plans.service.ts` mengelola array di memori. Saat server dimulai, array berisi 12 paket dari katalog FitTrack. Satu bulan contoh dikonversi menjadi 30 hari. Restart mengembalikan data awal dari `initial-plans.ts`.
- **Controller** di `membership-plans.controller.ts` menerima permintaan HTTP dan menggunakan service melalui constructor injection. Resource dibuat menggunakan Nest CLI dengan perintah `nest g resource membership-plans --type rest --crud --no-spec`.
- **View** berada di `gym-website/pages/membership.html`. Katalog dan form pengelolaan memakai API yang sama melalui `js/plan-common.js`.
- **DTO** di `backend/src/membership-plans/dto/` mengatur input create dan partial update. Aturannya mencakup nama 2–64 karakter, kategori dari enum, harga dan durasi bilangan bulat positif, manfaat berupa array berisi 1–12 teks, serta status boolean. ValidationPipe global di `main.ts` memvalidasi DTO dan menolak field tambahan.

## Endpoint dan pengujian

Base URL lokal adalah `http://127.0.0.1:3000/api/membership-plans`. Gunakan [koleksi request](docs/membership.http) dengan ekstensi REST Client di VS Code. Jalankan request Create lebih dahulu untuk mengisi variabel ID pada request detail, update, dan delete.

| Method | Jalur | Hasil sukses |
| --- | --- | --- |
| GET | /api/membership-plans | 200, daftar paket |
| POST | /api/membership-plans | 201, paket dengan ID baru |
| GET | /api/membership-plans/:id | 200, satu paket |
| PATCH | /api/membership-plans/:id | 200, paket setelah perubahan |
| DELETE | /api/membership-plans/:id | 204, body kosong |

Nama paket harus unik dalam satu kategori, termasuk saat mengubah nama atau kategori. Service mengembalikan 409 untuk duplikat dan 404 untuk ID yang tidak ditemukan. DTO yang tidak valid menghasilkan 400.

## Bukti pengerjaan

Bukti lokal tersedia di [docs/screenshots](docs/screenshots/). Pengujian API dilakukan sebelum frontend dihubungkan. Screenshot REST Client menampilkan request dan respons server aktual. Bukti antarmuka menggunakan Edge.

| Tahap | Bukti |
| --- | --- |
| Nest CLI, entity dan field | [01](docs/screenshots/01-cli-entity.png) |
| Controller, dependency injection dan service CRUD | [02](docs/screenshots/02-controller.png), [03](docs/screenshots/03-service.png) |
| Validasi DTO create/update dan ValidationPipe global | [04](docs/screenshots/04-validation.png), [05](docs/screenshots/05-global-pipe.png) |
| GET daftar, POST, GET detail, PATCH | [06](docs/screenshots/06-get-list.png), [07](docs/screenshots/07-create.png), [08](docs/screenshots/08-get-one.png), [09](docs/screenshots/09-update.png) |
| Duplikat (409), validasi (400), DELETE (204), ID terhapus (404) | [10](docs/screenshots/10-conflict.png), [11](docs/screenshots/11-validation-error.png), [12](docs/screenshots/12-delete.png), [13](docs/screenshots/13-not-found.png) |
| Form, tambah paket, ganti paket, hapus paket | [14](docs/screenshots/14-frontend-form.png), [15](docs/screenshots/15-frontend-created.png), [16](docs/screenshots/16-frontend-updated.png), [17](docs/screenshots/17-frontend-deleted.png) |

Pada demonstrasi, pengelola menambahkan **Weekend Studio Demo** dari template Weekly Pass (7 hari, IDR 95.000), mengganti namanya menjadi **Weekend Studio Plus**, lalu menghapusnya. Katalog Membership diperiksa setelah setiap operasi. Hasil akhirnya kembali ke 12 paket awal.

| Katalog Membership | Screenshot |
| --- | --- |
| Paket baru muncul | [18](docs/screenshots/18-customer-created.png) |
| Nama paket berubah | [19](docs/screenshots/19-customer-updated.png) |
| Paket percobaan sudah dihapus | [20](docs/screenshots/20-customer-deleted.png) |

Build produksi dapat diperiksa dengan `npm run build` dari folder backend. Untuk catatan aset dan desain frontend, lihat [dokumentasi website](gym-website/README.md).
