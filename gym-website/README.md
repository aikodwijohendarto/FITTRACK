# FitTrack Fitness Club

Versi kandidat 1.0 · 1 Desember 2026

Website informasi klub kebugaran untuk tugas HTML dan CSS. Salin seluruh folder `gym-website`, lalu buka `index.html` dengan browser. Semua halaman, gaya, dan foto tersedia secara lokal. Pengunjung dapat memilih salah satu dari lima tujuan melalui navigasi di bagian atas setiap halaman.

## Peta halaman

| Berkas | Isi |
| --- | --- |
| `index.html` | Pengenalan klub, fasilitas, layanan latihan, peran pelatih, dan contoh paket |
| `pages/about.html` | Latar belakang konsep, misi, visi, nilai, dan filosofi latihan |
| `pages/facilities.html` | Empat kategori peralatan dan galeri ber-caption |
| `pages/membership.html` | Dua kartu paket, tabel perbandingan, dan tautan pertanyaan ke Contact |
| `pages/contact.html` | Status alamat, petunjuk lokasi, jam operasional, dan kanal kontak |

## Pemeliharaan

Gunakan editor teks untuk mengubah HTML. Navigasi dan footer disalin di kelima berkas. Saat memperbaruinya, pertahankan urutan tujuan, periksa jalur relatif dari kedua tingkat direktori, dan beri tepat satu tautan navigasi atribut `aria-current="page"` per halaman.

Stylesheet dimuat berurutan dari Bootstrap 5.3.3, `css/style.css`, kemudian `css/responsive.css`. Bootstrap menyediakan grid dan utilitas jarak. Warna, tipografi, fokus, dan komponen ada di style.css. Aturan untuk layar kecil dan preferensi gerakan ada di responsive.css. Jika mengganti versi Bootstrap, perbarui salinan CSS lokal beserta lisensi, catat versinya, dan ulangi pengujian seluruh halaman. [Distribusi Bootstrap](https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css) · [Lisensi MIT lokal](css/bootstrap-license.txt)

## Data dan foto

Sumber kebutuhan adalah FitTrack-PRD.md versi 1.0, 1 Desember 2026. Narasi, fasilitas, layanan, profil peran pelatih, dan harga merupakan materi ilustratif. Ubah paket di kartu dan tabel Membership lebih dahulu, lalu cocokkan ringkasannya di Home. Foundation berharga IDR 250.000 untuk satu bulan. Progress berharga IDR 675.000 untuk tiga bulan penuh.

Alamat Bandung dan petunjuk masuk merupakan contoh. Pemilik proyek menentukan jam 06.00–21.00. Hari Senin–Minggu digunakan sebagai contoh jadwal dalam WIB. Pada 9 Desember 2026 pemilik proyek memberikan email fittrack@gmail.com, telepon +62123456789 dan Instagram @fittrack. Peta SVG lokal dibuat khusus sebagai ilustrasi lokasi fiktif. Setelah mendapat konfirmasi, catat sumber dan tanggalnya di sini. Gunakan tautan mailto atau tel yang sesuai dengan nilai yang terlihat, serta tautan akun resmi untuk media sosial. Uji penyerahan tindakan ke aplikasi eksternal setelah mengaktifkan kanal.

Foto stok berikut menggambarkan aktivitas latihan. Simpan berkas pengganti di `assets/images/`, optimalkan ukurannya, dan sesuaikan alt, caption, dan catatan sumber. Wordmark menggunakan teks dan bentuk CSS lokal. Direktori `assets/icons/` tersedia untuk ikon yang disetujui.

| Berkas | Sumber dan penggunaan |
| --- | --- |
| strength-machine-area.webp | [Max Vakhtbovych, Pexels 7031706](https://www.pexels.com/photo/7031706/) · Area mesin kekuatan, dipotong untuk galeri Home. |
| cardio-area.webp | [Max Vakhtbovych, Pexels 7031705](https://www.pexels.com/photo/7031705/) · Area kardio di ruangan yang sama, dipotong untuk galeri Home. |
| training-floor.jpg, battle-ropes-hero.jpg | [Pexels 1552242](https://www.pexels.com/photo/1552242/) · Latihan battle rope. Hero memakai potongan 16:9. |
| free-weights.jpg | [Pexels 260352](https://www.pexels.com/photo/260352/) · Rak dumbbell. |
| coaching-session.jpg | [Pexels 414029](https://www.pexels.com/photo/414029/) · Ilustrasi pendampingan latihan dengan tali suspensi di Home. |
| training-studio.jpg | [Pexels 416778](https://www.pexels.com/photo/416778/) · Latihan di atas matras. |

Penggunaan foto dan pemotongan mengikuti [Lisensi Pexels](https://www.pexels.com/license/). Foto tidak digunakan sebagai profil staf.

## Bukti pengujian kandidat 1.0

Uji browser menggunakan URL file lokal, jaringan offline, JavaScript halaman dinonaktifkan, dan preferensi reduced motion. Alat uji berjalan terpisah dari folder distribusi.

| Uji PRD | Persyaratan | Bukti |
| --- | --- | --- |
| TC-01 | FR-NAV-001–002, NFR-USE-001 | Lima tujuan pada setiap halaman, satu status aktif, judul unik, jalur footer menuju Contact. Seluruh target tautan lokal ditemukan. |
| TC-02 | FR-HOME-001–004 | Hero mengarah ke Membership dan Facilities. Ringkasan klub, dua fasilitas, dua layanan, peran pelatih, serta paket Foundation sesuai dengan halaman tujuan. |
| TC-03 | FR-ABOUT-001–002 | Latar belakang ilustratif disertai foto lokal. Empat bagian membedakan misi, visi, nilai, dan filosofi dengan contoh squat. |
| TC-04 | FR-FAC-001–002 | Empat kategori memiliki contoh alat dan kegunaan. Dua figure memiliki caption permanen dan berubah menjadi satu kolom pada layar kecil. |
| TC-05 | FR-MEMBER-001–002 | Dua paket menyatakan durasi dan harga total dalam IDR. Tabel memiliki header baris dan kolom. Tautan pertanyaan menuju Contact. |
| TC-06 | FR-CONTACT-001–002 | Alamat dan jadwal diberi label contoh. Jam buka 06.00 dan jam tutup 21.00 WIB tercantum di kartu kunjungan. Email, telepon, dan Instagram memakai tujuan yang diberikan pemilik proyek. |
| TC-07 | NFR-RESP-001 | Kelima halaman diuji pada 320, 375, 768, 1024, dan 1440 CSS px di ketiga browser. Lebar dokumen tidak melebihi viewport. |
| TC-08 | NFR-ACC-001–003 | Satu h1 per halaman. Skip link menerima Tab pertama dan Enter memindahkan fokus ke main. Navigasi dapat diaktifkan lewat keyboard. Fokus memiliki garis ganda terang/gelap. Pada zoom Chrome 200%, kelima halaman muat pada viewport efektif 631 CSS px. |
| TC-09 | NFR-DES-001 | Tampilan desktop Home diperiksa melalui tangkapan layar. Komponen bersama, galeri responsif, dan aturan fokus dipakai lintas halaman. Kontras teks charcoal/lime 12,12:1, putih/charcoal 15,73:1, label gelap/lime 5,87:1. |
| TC-10 | NFR-MAINT-001, NFR-TECH-001 | Lima dokumen HTML, Bootstrap lokal berlisensi, CSS komponen dan CSS responsif terpisah. Seluruh interaksi situs berupa tautan HTML. |
| TC-11 | NFR-COMP-001 | Chrome 142.0.7444.176, Edge 158.0.4370.45, dan Firefox 159.0 build pengujian Playwright berhasil memuat kelima halaman, gambar, dan navigasi offline. Versi browser mengikuti lingkungan uji. |
| TC-12 | NFR-PERF-001, NFR-CONTENT-001 | Permintaan HTTP(S) saat pengujian offline berjumlah nol. Foto terbesar 125.894 byte. Total CSS dan gambar unik per halaman dalam byte adalah Home 614.035, About 272.800, Facilities 488.207, Membership 238.872, Contact 238.872. |
| TC-13 | NFR-QA-001 | html-validate 11.24.0 memeriksa kelima dokumen. Sintaks penutup elemen kosong diseragamkan setelah pemeriksaan pertama. Hasil akhir 0 error dan 0 warning. |

Contoh fitur yang dapat diperiksa langsung meliputi landmark semantik, navigasi aktif dengan garis bawah, skip link dengan fokus terlihat, grid Bootstrap pada kartu, galeri CSS Grid dengan figure/figcaption, pemuatan foto bawah halaman secara lazy, serta tabel paket dengan scope pada header.

**Status penerimaan:** kandidat siap ditinjau. Keputusan akhir, nama evaluator, dan tanggal persetujuan masih terbuka. Verifikasi visual manual seluruh kombinasi halaman dan lebar layar serta pemeriksaan pada rilis stabil terbaru dapat dicatat oleh evaluator di bagian ini.
