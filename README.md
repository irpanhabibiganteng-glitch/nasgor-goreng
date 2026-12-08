# Resto Pakde Markum Backend

REST API untuk aplikasi Resto Pakde Markum menggunakan Express, TypeScript, MySQL/Aiven, dan Cloudinary.

## Teknologi

- Express.js
- TypeScript
- MySQL2
- JWT
- bcryptjs
- Cloudinary
- Multer

## Endpoint Utama

- `POST /api/auth/register` - Registrasi pengguna
- `POST /api/auth/login` - Login pengguna
- `GET /api/menu` - Mengambil daftar menu
- `POST /api/menu` - Menambahkan menu oleh admin
- `POST /api/pesanan` - Membuat pesanan pelanggan
- `DELETE /api/pesanan/:id/bukti` - Menghapus bukti pembayaran oleh admin

## Persiapan Lokal

1. Masuk ke folder backend:

```bash
cd resto-markum-backend
npm install
```

2. Buat file `.env` dan isi dengan kredensial sendiri:

```env
PORT=3000
JWT_SECRET=ganti_dengan_secret_aman

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password_database
DB_NAME=db_pakde_markum

CLOUDINARY_CLOUD_NAME=nama_cloud
CLOUDINARY_API_KEY=api_key
CLOUDINARY_API_SECRET=api_secret
```

3. Jalankan mode development:

```bash
npm run dev
```

Server berjalan di `http://localhost:3000` secara default.

## Build

```bash
npm run build
npm start
```

Hasil TypeScript dikompilasi ke folder `dist`.

## Database Aiven

Untuk database Aiven, isi `.env` dengan host, port, user, password, dan nama database dari Aiven. Backend menggunakan SSL otomatis untuk host yang berakhiran `aivencloud.com`.

Pastikan tabel berikut tersedia:

- `users`
- `menu`
- `pesanan`

## Cloudinary

Upload gambar menu dan bukti pembayaran memakai Cloudinary. Gunakan API Key dan API Secret milik Cloud Name yang sama. Jangan memasukkan `.env` atau credential ke Git.

## Struktur Folder

- `src/app.ts` - Konfigurasi Express dan route utama
- `src/config` - Koneksi database
- `src/controllers` - Logika autentikasi, menu, dan pesanan
- `src/middlewares` - JWT, role admin, dan upload Cloudinary
- `src/routes` - Definisi endpoint API
- `src/types` - Definisi tipe TypeScript
