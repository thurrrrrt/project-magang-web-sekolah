# TEI SMKN 1 Jabon — Supabase Normalized Migration

## Urutan aman

1. Pastikan `.env` backend berisi `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `JWT_SECRET`, `CORS_ORIGIN`, dan `PORT`.
2. Buka Supabase SQL Editor.
3. Jalankan `supabase/001_final_normalized.sql`.
4. Jangan hapus `tei_collections` atau `tei_messages` lama.
5. Jalankan backend: `npm run server`.
6. Login Admin di website satu kali.
7. Setelah login, buka:
   `POST /api/admin/migrate-legacy`
   dengan Authorization Bearer token admin.
   Cara paling mudah: endpoint ini bisa dipanggil dari DevTools setelah login, atau kita bisa tambahkan tombol migrasi di AdminPage.
8. Periksa tabel baru di Supabase.
9. Pastikan frontend dan Admin CRUD bekerja.
10. Setelah yakin, baru hapus tabel lama secara manual.

## Catatan arsitektur

Frontend tidak perlu langsung mengakses Supabase. `DataContext.tsx` dan `src/lib/api.ts` tetap menggunakan endpoint `/api/collections/*` agar perubahan frontend minimal.

Backend `server.js` sekarang bertindak sebagai compatibility layer:

- `departmentInfo` → `department_info`, `department_contact`, tabel list department, `spotlight_settings`, `spotlight_gallery`
- `headSpeech` → `head_speech`
- array collection → tabel masing-masing
- messages → `messages`

Dengan pola ini, bentuk data yang diterima frontend tetap sama walaupun database sudah dinormalisasi.
