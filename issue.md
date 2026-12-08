# Tugas: Login, Dashboard, Logout, dan Seeder Superadmin

## Riwayat permintaan

- Buat halaman login yang mengarahkan pengguna yang berhasil masuk ke dashboard dan menyediakan fitur logout.
- Buat akun yang diminta melalui seeder sebagai superadmin; isi detail profil lainnya secara acak.
- Batasi implementasi pada alur autentikasi ini.

## Rencana

- [x] Tambahkan penanda superadmin dan migrasi database.
- [x] Buat akun superadmin melalui seeder.
- [x] Tambahkan login berbasis sesi, dashboard terlindungi, dan route logout.
- [x] Buat halaman login dan dashboard dengan Inertia.
- [x] Tambahkan tes fitur untuk login, logout, akses tamu, dan akun admin dari seeder.
- [ ] Jalankan migrasi dan seeder pada database lokal yang akan digunakan.

## Verifikasi

- `cargo test`
- `npm run types:check`
- `npm run check`
- `npm run build`

## Alur kerja vibe coding

1. Jelaskan hasil yang diinginkan dan batasannya secara garis besar.
2. Minta model perencana menyusun langkah implementasi dan kriteria penerimaan.
3. Tinjau rencana sebelum implementasi dimulai.
4. Implementasikan lingkup yang disetujui, jalankan pemeriksaan di atas, lalu perbarui file ini dengan hasilnya.

Kredensial seeder dan perintah untuk menyiapkan lingkungan lokal tercantum di [README.md](./README.md).
