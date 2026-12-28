# Walimah Undangan

Undangan pernikahan digital yang sederhana, gratis, dan open source. Satu file, tanpa server, tanpa database.

## Cara memakai
Buka situsnya, isi formulir, tekan **Buat undangan**, lalu bagikan tautannya.
Nama tamu: `https://situs-anda/?to=Nama%20Tamu#kode`

## Memasang gratis di GitHub Pages
1. Buat akun GitHub, lalu buat repository **publik** bernama `walimah-undangan`.
2. Unggah semua file dalam folder ini.
3. Buka Settings > Pages, pilih "Deploy from a branch", branch `main`, folder `/ (root)`, lalu Save.
4. Situs aktif di `https://NAMAPENGGUNA.github.io/walimah-undangan/`.

## Privasi
Data undangan tersimpan di dalam tautan. Siapa pun yang memegang tautan bisa membacanya.

## Pasang sebagai aplikasi
Android (Chrome): buka situs, menu ⋮ > Instal aplikasi.
iPhone (Safari): tombol Bagikan > Tambah ke Layar Utama.

## Foto dan musik
Unggah file ke repository, lalu isi namanya di formulir (misalnya `pria.jpg`, `lagu.mp3`). Pakai musik yang boleh Anda gunakan.

## Ucapan tamu
1. Buat Google Sheets baru, buka Ekstensi > Apps Script.
2. Tempel isi `ucapan.gs`, lalu Save.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
4. Salin tautan Web app ke formulir.

## Mengaktifkan tombol unggah
1. Daftar akun gratis di cloudinary.com.
2. Di Settings > Upload, tambahkan upload preset dengan Signing Mode **Unsigned**. Batasi format file yang diizinkan.
3. Di `index.html`, isi `CLOUD` (cloud name) dan `PRESET` (nama preset).

Nama preset terlihat di kode situs, jadi orang lain bisa mengunggah ke akun Anda. Periksa pemakaian secara berkala.
