# Portal Teknik Elektronika Industri — SMKN 1 Jabon

Portal ini sudah dipisahkan menjadi **frontend React/Vite** dan **backend Express** yang menyimpan data ke **Supabase PostgreSQL**.

## Audit singkat versi lama

Masalah utama yang ditemukan:
- Data website masih disimpan di `localStorage`, sehingga perubahan hanya ada di browser/perangkat tersebut.
- Password admin (`admin123`, dll.) ditanam langsung di frontend dan ditampilkan sebagai credential demo. Ini **tidak aman untuk production**.
- Belum ada backend/API yang menjadi penghubung ke database.
- Foto menggunakan URL eksternal; belum ada storage upload terkelola.
- `resetToDefaultData()` memakai `localStorage.clear()`, yang dapat menghapus data aplikasi lain pada domain yang sama.
- Struktur frontend sangat besar tetapi sudah memiliki pemisahan halaman/komponen yang baik; refactor utama difokuskan pada layer data agar UI yang sudah dibuat tidak perlu ditulis ulang.

## Arsitektur final

`React/Vite → Express API → Supabase`

- Browser hanya mengetahui `VITE_API_URL`.
- `SUPABASE_SERVICE_ROLE_KEY` hanya berada di backend.
- Login admin dilakukan ke backend dan menghasilkan token sesi 8 jam.
- CRUD admin disimpan ke Supabase.
- Pengunjung dapat membaca data melalui endpoint bootstrap.
- Form kontak menyimpan pesan langsung ke Supabase.

## Instalasi

1. Install Node.js 20+.
2. Buat project Supabase.
3. Buka **SQL Editor** Supabase dan jalankan `supabase/001_init.sql`.
4. Salin `.env.example` menjadi:
   - `.env` untuk backend
   - `.env.local` untuk frontend, atau gunakan `.env` dengan `VITE_` variable.
5. Isi:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSWORD`
   - `JWT_SECRET`
   - `CORS_ORIGIN`
   - `VITE_API_URL`
6. Install:
   `npm install`
7. Jalankan backend:
   `npm run server`
8. Jalankan frontend di terminal lain:
   `npm run dev`

Frontend: http://localhost:3000  
API: http://localhost:4000/api/health

## Catatan keamanan

- Jangan pernah memasukkan `SUPABASE_SERVICE_ROLE_KEY` ke `.env.local` frontend atau commit ke Git.
- Ganti `ADMIN_PASSWORD` dan `JWT_SECRET` dengan nilai acak yang panjang.
- Untuk production, gunakan HTTPS dan batasi `CORS_ORIGIN` ke domain website.
- Untuk skala besar/multi-admin, langkah berikutnya sebaiknya pindah ke Supabase Auth + role/RLS per pengguna.

## Seed data

Data awal dari `src/data/initialData.ts` akan di-seed otomatis **hanya untuk collection yang belum ada** saat admin pertama kali login. Data produksi yang sudah ada tidak ditimpa.

## Struktur data

Konten non-pesan disimpan sebagai collection JSONB:
`departmentInfo`, `headSpeech`, `orgMembers`, `teachers`, `facilities`, `projects`, `activities`, `achievements`, `alumni`, `partners`, `announcements`, `businessUnits`.

Pesan kontak memakai tabel `tei_messages` terpisah agar dapat difilter dan diubah statusnya secara aman.
