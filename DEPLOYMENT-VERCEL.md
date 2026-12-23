# Panduan Deployment Vintana Trip ke Vercel

Panduan ini menggunakan GitHub sebagai sumber kode, Vercel untuk hosting, dan Neon sebagai database PostgreSQL.

## Status kesiapan aplikasi

Aplikasi ini dapat di-deploy ke Vercel menggunakan deteksi Express bawaan. Vercel mengenali `server.js` sebagai entry point Express dan menjalankan aplikasinya sebagai Vercel Function; `app.listen()` boleh tetap digunakan. Folder `public/` disajikan sebagai aset statis oleh Vercel. Tidak perlu membuat adapter API atau `vercel.json` khusus untuk routing.

Inisialisasi database di `server.js` sekarang memakai transaksi dan PostgreSQL advisory lock. Ini membuat pembuatan tabel serta data awal berjalan satu per satu walaupun beberapa instance serverless mulai pada waktu bersamaan. Data upload disimpan sebagai `bytea` di PostgreSQL, bukan di disk lokal.

## 1. Siapkan Neon

1. Buat akun di [Neon](https://neon.tech/) dan buat project PostgreSQL. Pilih region yang dekat dengan target pengguna dan Vercel.
2. Dari halaman koneksi project, salin connection string PostgreSQL. Untuk aplikasi serverless, gunakan endpoint **pooled** Neon bila tersedia, dan pastikan koneksi menggunakan SSL (`sslmode=require`).
3. Simpan connection string untuk environment variable `DATABASE_URL`. Jangan menaruhnya di source code atau mengunggahnya ke GitHub.
4. Aplikasi membuat/memperbarui tabel dan data awal saat startup. Advisory lock di database mencegah proses inisialisasi berjalan bersamaan.

> Semua upload gambar aplikasi disimpan di database Neon. Perhatikan pertumbuhan ukuran database dan buat backup sebelum perubahan besar.

## 2. Siapkan repository GitHub

1. Pastikan `.env` lokal tidak masuk ke Git. File tersebut berisi kredensial dan sudah tercantum di `.gitignore`.
2. Periksa file yang akan diunggah sebelum commit:

   ```powershell
   git status --short
   ```

   Pastikan `.env` dan `node_modules/` tidak muncul sebagai file yang akan di-commit. `package-lock.json` sebaiknya tetap diikutkan.

3. Jika folder proyek belum menjadi repository Git:

   ```powershell
   git init
   git add .
   git status --short
   git commit -m "Initial Vintana Trip deployment"
   ```

4. Buat repository baru di GitHub, lalu hubungkan dan push branch utama (sesuaikan nama branch jika bukan `main`):

   ```powershell
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPOSITORY.git
   git push -u origin main
   ```

Ganti `USERNAME` dan `NAMA-REPOSITORY` dengan alamat repository Anda. Jangan pernah commit file `.env` atau kredensial database.

## 3. Hubungkan repository ke Vercel

1. Masuk ke [Vercel](https://vercel.com/) dan pilih **Add New → Project**.
2. Hubungkan akun GitHub, lalu import repository Vintana Trip.
3. Atur project:
   - **Root Directory:** folder utama repository (biasanya `.`).
   - **Framework Preset:** `Express` jika terdeteksi otomatis; jika tidak, pilih `Other`.
   - **Build Command:** `npm run build`.
   - **Install Command:** `npm ci` (menggunakan versi dependency yang terkunci di `package-lock.json`).
   - **Output Directory:** biarkan kosong.
   - **Node.js Version:** gunakan versi yang didukung Vercel dan memenuhi `engines` di `package.json` (Node.js 20 atau lebih baru; Node.js 22 disarankan).
4. Tidak perlu menambahkan konfigurasi routing: Express menangani endpoint `/api/*` dan `/files/*`, sedangkan Vercel melayani file statis dari `public/`.
5. Sebelum menekan **Deploy**, tambahkan environment variables seperti pada bagian berikut.

## 4. Atur Environment Variables

Di **Vercel → Project → Settings → Environment Variables**, masukkan variabel berikut. Pilih environment yang sesuai (Production, Preview, Development); kemudian lakukan redeploy setelah perubahan.

| Nama             | Nilai                                                          |
| ---------------- | -------------------------------------------------------------- |
| `DATABASE_URL`   | Connection string Neon; gunakan pooled connection dan SSL      |
| `JWT_SECRET`     | String acak rahasia, minimal 32 karakter                       |
| `ADMIN_EMAIL`    | Email untuk akun administrator awal                            |
| `ADMIN_PASSWORD` | Password kuat untuk akun administrator awal                    |
| `NODE_ENV`       | `production`                                                   |
| `APP_URL`        | URL HTTPS situs, misalnya `https://nama-domain.vercel.app`     |
| `SMTP_HOST`      | Host SMTP provider email                                       |
| `SMTP_PORT`      | Umumnya `587` atau `465`, sesuai provider                      |
| `SMTP_SECURE`    | `false` untuk port 587, `true` untuk port 465 (ikuti provider) |
| `SMTP_USER`      | Username SMTP                                                  |
| `SMTP_PASS`      | Password/app password SMTP                                     |
| `EMAIL_FROM`     | Alamat pengirim yang diizinkan provider SMTP                   |

Email diperlukan untuk pendaftaran, verifikasi email, dan reset password. Pastikan `APP_URL` adalah URL HTTPS yang benar agar tautan email menuju ke situs yang di-deploy. Bila Preview memakai domain berbeda, atur `APP_URL` khusus untuk environment Preview.

`ADMIN_EMAIL` dan `ADMIN_PASSWORD` hanya membuat akun admin ketika email tersebut belum ada. Mengubah kedua variabel setelah akun dibuat **tidak** mengubah password akun yang sudah ada; gunakan alur reset password melalui email untuk akun admin yang sudah dibuat.

Jangan isi `PORT` pada Vercel. Vercel mengelola port/function runtime sendiri.

## 5. Deploy dan verifikasi

1. Jalankan deployment dari Vercel. Build command `npm run build` membuat `public/style.css`; Vercel lalu melayani file tersebut bersama aset lain di `public/`.
2. Setelah status deployment berhasil, buka URL HTTPS Vercel.
3. Periksa halaman utama, CSS, gambar, dan halaman admin.
4. Uji koneksi database dengan memuat data situs. Pastikan tabel tersedia dan data awal hanya dibuat satu kali.
5. Uji alur email: daftar akun, terima tautan verifikasi, login, dan (bila diperlukan) reset password.
6. Uji booking, upload bukti pembayaran, upload gambar admin, akses `/files/...`, dan unduh invoice PDF setelah booking ditandai lunas.
7. Login ke dashboard admin dan ganti data contoh (kontak, rekening, destinasi, harga, tanggal, logo, dan gambar) sebelum situs dibuka untuk umum.
8. Lihat **Vercel → Deployments → Functions/Logs** serta log project Neon bila ada error.

## 6. Hubungkan domain sendiri (opsional)

Di **Vercel → Project → Settings → Domains**, tambahkan domain dan ikuti instruksi DNS Vercel. Setelah HTTPS aktif, perbarui `APP_URL` ke domain tersebut pada environment Production, lalu redeploy. Pastikan email verifikasi dan reset password menggunakan domain baru.

## Catatan operasional

- Setiap push ke branch yang terhubung dapat memicu deployment baru otomatis. Pull request biasanya mendapat Preview Deployment.
- Vercel menjalankan Express sebagai runtime serverless: jangan mengandalkan proses background yang terus berjalan, state dalam memori, atau penyimpanan file lokal yang persisten.
- `express-rate-limit` saat ini menyimpan hitungan di memori proses. Di serverless, batas tersebut tidak dibagi antar-instance; gunakan rate-limit store eksternal bila membutuhkan pembatasan global yang konsisten.
- Jika pengiriman email gagal dari function, periksa log dan kebijakan jaringan SMTP provider. Bila koneksi SMTP tidak tersedia, gunakan layanan email dengan API HTTPS.
- Jika deployment gagal, pastikan framework Express terdeteksi (atau pilih `Other`), environment variables tersedia, Build Command benar, dan Neon mengizinkan koneksi dari aplikasi.
