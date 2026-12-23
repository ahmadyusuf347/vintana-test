# Vintana Trip

## Deploy ke Vercel

Lihat [Panduan Deployment Vercel dengan GitHub dan Neon](DEPLOYMENT-VERCEL.md).

## Menjalankan di lokal (VS Code, Windows/Mac)
1. Pasang Node.js LTS (22 atau 24), PostgreSQL, dan VS Code. Catat password user `postgres`.
2. Ekstrak zip, lalu di VS Code pilih File > Open Folder > `vintana-trip`.
3. Buat database: buka pgAdmin, klik kanan Databases > Create > Database, beri nama `vintana`.
4. Salin `.env.example` menjadi `.env`. Ganti password di `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD`. Atur `APP_URL` ke alamat situs dan isi `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, serta `EMAIL_FROM` dari provider email Anda.
5. Di Terminal VS Code jalankan `npm install`, lalu `npm run dev`.
6. Buka http://localhost:3000. Login admin memakai ADMIN_EMAIL, dashboard ada di /admin.html.

Tabel dan data contoh dibuat otomatis. Akun admin dibuat saat pertama kali dijalankan; mengubah ADMIN_PASSWORD setelahnya tidak mengganti password lama.
Dashboard menampilkan jumlah booking dan pesan yang belum dibaca. Jumlah tersebut diperbarui otomatis, lalu ditandai terbaca setelah menu Booking atau Pesan dibuka. Perubahan status booking harus disimpan melalui tombol **Simpan**.
Pelanggan baru harus memverifikasi email sebelum login. Email reset password hanya dikirim untuk akun yang sudah terverifikasi; tautan verifikasi berlaku 24 jam dan tautan reset berlaku 1 jam.
SMTP umumnya memakai port 587 dengan `SMTP_SECURE=false` atau port 465 dengan `SMTP_SECURE=true`; pastikan alamat `EMAIL_FROM` diizinkan oleh provider.

## Deploy ke Hostinger (paket dengan Node.js Web App)
1. **Database.** PostgreSQL tidak termasuk di web hosting biasa, jadi buat database gratis di neon.tech (region Singapore). Salin connection string-nya (berakhiran `?sslmode=require`).
2. **Siapkan file.** Zip isi folder proyek TANPA `node_modules` dan `.env` (atau push ke GitHub privat).
3. Di hPanel: Websites > buat situs > **Web App** > pilih domain > Upload your files (atau Import Git repository).
4. Pengaturan build: framework Express/Other, Node 22, build command `npm run build`, entry file `server.js`, start `npm start`.
5. Isi Environment Variables: `DATABASE_URL` (dari Neon), `JWT_SECRET` (acak, min. 32 karakter), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NODE_ENV=production`, `APP_URL` (domain HTTPS situs), dan pengaturan SMTP dari provider email. Jangan isi PORT.
6. Klik Deploy. Aktifkan SSL untuk domain (wajib agar login berfungsi di mode production).
7. Login sebagai admin, lalu ganti nomor WhatsApp, rekening, harga, tanggal, dan gambar (semua masih contoh). Di menu **Destinasi**, lengkapi deskripsi, foto hotel, dan fasilitas paket agar tampil di halaman detail paket. Tambahkan ulasan pelanggan nyata melalui menu **Testimonial**. Di menu **Tampilan & Brand**, atur palet warna, logo navbar/footer, serta gambar panel login.

Jika gagal, lihat log deployment/runtime di hPanel. Perubahan kode: upload ulang zip atau push ke GitHub. Data dan gambar tersimpan di database, jadi tidak hilang saat deploy ulang.
