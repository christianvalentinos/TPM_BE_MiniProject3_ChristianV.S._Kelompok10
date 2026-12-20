# Mini Project 3 - Scouting API

REST API untuk data pemain sepak bola (lanjutan Week 2), dengan tambahan autentikasi JWT, kepemilikan data (ownership), upload gambar, dan email selamat datang.

**Teknologi:** Node.js, Express, Prisma ORM, MySQL, JWT, bcrypt, Multer, Nodemailer (Mailtrap), express-rate-limit.

## Fitur Week 3

- Register dan login dengan password di-hash (bcrypt), login mengembalikan token JWT.
- Middleware JWT yang membedakan token hilang, tidak valid, dan kedaluwarsa (semuanya 401).
- Ownership: pengguna hanya bisa mengubah atau menghapus pemain miliknya sendiri. Akses ke data milik orang lain ditolak dengan 403.
- Rate limiting pada route register dan login (10 permintaan per 15 menit per IP).
- Upload gambar pemain dengan Multer: hanya JPG, PNG, WEBP, maksimal 2 MB, disimpan di folder `uploads/`. Gambar lama dihapus saat diganti, file baru dihapus jika proses gagal, dan file ikut terhapus saat pemain dihapus.
- Email selamat datang via Nodemailer + Mailtrap setelah registrasi. Kegagalan email tidak menggagalkan registrasi.

## Cara Menjalankan

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Salin `.env.example` menjadi `.env`, lalu isi nilainya:

   ```bash
   cp .env.example .env
   ```

   (Windows PowerShell: `Copy-Item .env.example .env`)

   | Variabel | Keterangan |
   |---|---|
   | `DATABASE_URL` | Koneksi MySQL, contoh `mysql://root:@localhost:3306/mini_project3` |
   | `PORT` | Port server (bawaan 3000) |
   | `JWT_SECRET` | String acak untuk menandatangani token |
   | `JWT_EXPIRES_IN` | Masa berlaku token, contoh `1d` |
   | `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM` | Kredensial SMTP dari Mailtrap Sandbox |

3. Jalankan migrasi dan isi data awal:

   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

4. Jalankan server:

   ```bash
   npm run dev
   ```

Server berjalan di `http://localhost:3000`. Setelah mengubah `.env`, server harus dimatikan lalu dinyalakan lagi.

Akun dari seeder (password sama): `user1@example.com` dan `user2@example.com`, password `password123`.

## Endpoint

| Method | URL | Token | Keterangan |
|---|---|---|---|
| POST | `/api/auth/register` | Tidak | Daftar akun baru (body: `nama`, `email`, `password`) |
| POST | `/api/auth/login` | Tidak | Login, mengembalikan token |
| GET | `/api/players` | Tidak | Daftar pemain beserta posisi dan pemiliknya |
| GET | `/api/players/:id` | Tidak | Detail pemain |
| POST | `/api/players` | Ya | Tambah pemain (pemilik = pengguna yang login) |
| PUT | `/api/players/:id` | Ya, pemilik | Ubah pemain |
| DELETE | `/api/players/:id` | Ya, pemilik | Hapus pemain beserta file gambarnya |
| PUT | `/api/players/:id/image` | Ya, pemilik | Unggah atau ganti gambar (`multipart/form-data`, field `image`) |

Endpoint `/api/positions` tidak berubah dari Week 2.

Header untuk route yang butuh token:

```
Authorization: Bearer <token>
```

Gambar yang sudah diunggah dapat dibuka di `http://localhost:3000/uploads/<nama-file>`.

## Kode Status

| Status | Arti |
|---|---|
| 200 / 201 / 204 | Berhasil / dibuat / dihapus |
| 400 | Input tidak valid, format atau ukuran file tidak sesuai |
| 401 | Token hilang, tidak valid, atau kedaluwarsa; login salah |
| 403 | Bukan pemilik data |
| 404 | Data tidak ditemukan |
| 409 | Email sudah terdaftar |
| 429 | Terlalu banyak percobaan login/register |

## Pengujian

File `postman_collection.json` (format Thunder Client) berisi skenario positif dan negatif. Cara memakainya:

1. Impor file tersebut ke Thunder Client atau Postman.
2. Jalankan `POST login - 200`, salin token dari respons, lalu ganti `TOKEN_ANDA` di header Authorization pada request yang membutuhkannya.
3. Untuk request upload, pilih ulang file gambar dari komputer Anda.
4. Request register memakai email contoh. Jika dijalankan lagi, ganti emailnya (email yang sama menghasilkan 409).
5. Pemain id 1 milik `user1`, pemain id 2 milik `user2`. Id 26 pada request tertentu adalah pemain uji yang dibuat sendiri, sesuaikan dengan id di database Anda.

## Struktur Folder

```
prisma/        schema.prisma, seed.js
src/
  config/      multer.js, mailer.js, app.config.js
  controllers/ authController.js, playerController.js, positionController.js
  routes/      authRoutes.js, playerRoutes.js, positionRoutes.js, index.js
  middlewares/ authMiddleware.js, upload.js, rateLimiter.js, errorHandler.js, validator.js
  utils/       prismaClient.js, response.js
uploads/       folder penyimpanan gambar (isi tidak ikut Git)
```