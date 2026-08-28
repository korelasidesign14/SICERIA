# SI CERIA P2P 2026 — Web App

Aplikasi input data & dashboard capaian program P2P (HIV, TBC, Diabetes
Mellitus, Hipertensi, Usia Produktif, Kesehatan Jiwa) untuk tahun 2026.
Bisa diakses banyak petugas dari perangkat berbeda, dengan data tersimpan
permanen di database.

**Teknologi:** HTML/CSS/JS murni (tanpa proses build) + Supabase (database +
login) + Chart.js (grafik). Karena tanpa proses build, situs ini bisa
langsung di-deploy ke Netlify dengan cara paling sederhana: drag & drop folder.

---

## 1. Siapkan database (Supabase — gratis)

1. Buat akun & project baru di **https://supabase.com** (pilih region Singapore
   agar lebih cepat diakses dari Indonesia).
2. Buka **SQL Editor > New query**, tempel seluruh isi file `schema.sql`,
   lalu klik **Run**. Ini akan membuat tabel `capaian` beserta aturan
   keamanannya (Row Level Security).
3. Buka **Project Settings > API**. Salin dua nilai:
   - `Project URL`
   - `anon public` key
4. Buka file `assets/config.js` di kode ini, isi:
   ```js
   const SUPABASE_URL = "https://xxxxx.supabase.co";
   const SUPABASE_ANON_KEY = "eyJhbGciOi....";
   ```

## 2. Buat akun untuk tiap petugas

Di Supabase Dashboard: **Authentication > Users > Add user**.
Isi email dan password untuk tiap petugas P2P. Tidak perlu verifikasi email —
akun langsung aktif dan bisa dipakai login di aplikasi ini.

> Tips: pakai email sederhana seperti `hiv@puskesmas-anda.id` kalau tidak
> semua petugas punya email pribadi.

## 3. Deploy ke Netlify

**Cara termudah (drag & drop, tanpa akun GitHub):**
1. Buka **https://app.netlify.com/drop**
2. Seret seluruh folder `si-ceria-p2p-2026` (folder ini) ke halaman tersebut.
3. Netlify otomatis memberi Anda alamat web, misalnya
   `https://si-ceria-p2p-2026.netlify.app`.
4. Bagikan alamat itu ke seluruh petugas.

**Cara lain (lewat GitHub, agar bisa update otomatis):**
1. Upload folder ini ke repository GitHub baru.
2. Di Netlify: **Add new site > Import an existing project** → pilih repo
   tersebut.
3. Build command: kosongkan. Publish directory: `.` (folder utama).

## 4. Pemakaian sehari-hari

- **index.html** — halaman login petugas.
- **input.html** — pilih program → pilih bulan → isi angka numerator
  (jumlah yang dilayani/ditemukan) dan denominator (target/sasaran).
  Persentase capaian dihitung otomatis. Data bisa diubah/ditimpa kapan saja
  untuk bulan yang sama (upsert).
- **dashboard.html** — kartu ringkasan capaian bulan terakhir per program,
  ditambah grafik tren bulanan Januari–Desember 2026 untuk tiap program.

## 5. Menyesuaikan indikator

Struktur indikator per program (nama, tipe persentase/jumlah, warna)
didefinisikan di `assets/config.js` pada objek `PROGRAMS`. Untuk menambah,
mengganti nama, atau menghapus indikator, ubah objek tersebut — form input
dan dashboard akan otomatis menyesuaikan.

## 6. Catatan struktur data

Karena isi lengkap tiap tab di spreadsheet Google Sheets sumber
(HIV/TBC/DM/Hipertensi/Usia Produktif/Keswa) tidak sepenuhnya bisa dibaca
otomatis, indikator awal di atas disusun mengikuti angka capaian yang
tampak pada tab DASHBOARD sumber (mis. Capaian Tes HIV, Capaian Mulai ART,
Capaian Terduga TBC, dst). Jika ada indikator lain yang biasa dicatat per
bulan di spreadsheet asli Anda, tambahkan ke `PROGRAMS` di `config.js` —
beri tahu saya daftar kolomnya dan saya bisa sesuaikan langsung.
