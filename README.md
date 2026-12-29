# NAKATA POS — Cloud Spreadsheet Edition

POS web sederhana dengan tema kuning terang, mode gelap, katalog produk, keranjang, pembayaran, stok otomatis, riwayat transaksi, ekspor CSV, backup JSON, dan sinkronisasi Google Sheets.

## Isi folder
- `index.html` — struktur aplikasi
- `styles.css` — tema dan layout responsif
- `app.js` — logika POS dan sinkronisasi
- `config.js` — konfigurasi yang bisa diedit
- `Code.gs` — backend Google Apps Script untuk Google Sheets

## Menjalankan lokal
Jalankan folder ini melalui static web server (misalnya VS Code Live Server), atau unggah file frontend ke hosting static seperti GitHub Pages / Netlify. Jangan membuka `index.html` lewat `file://` jika browser memblokir request.

## Menghubungkan Google Sheets milik sendiri
1. Login ke akun Google yang akan menjadi pemilik database.
2. Buka https://script.google.com/ lalu buat project baru.
3. Salin seluruh isi `Code.gs` ke editor Apps Script, lalu Save.
4. Pilih **Deploy → New deployment → Web app**.
5. Pilih **Execute as: Me**. Atur akses sesuai kebutuhan dan kebijakan keamanan akun Google Anda. Untuk pemakaian pribadi, batasi akses jika opsi tersebut tersedia; jika memilih akses publik, siapa pun yang memperoleh URL dapat mencoba mengirim request.
6. Deploy, izinkan otorisasi Google Sheets saat diminta, lalu salin URL Web App berakhiran `/exec`.
7. Buka POS → Pengaturan → Database Cloud, tempel URL tersebut → **Simpan & Hubungkan**.
8. Spreadsheet `Nakata POS Database` akan dibuat otomatis di Google Drive akun yang melakukan deployment ketika API pertama kali dipanggil.

## Konfigurasi
Edit `config.js`:
- `appName`: nama aplikasi
- `storeName`: nama toko awal
- `currency`: kode mata uang (default IDR)
- `defaultTheme`: `light` atau `dark`
- `lowStockThreshold`: batas notifikasi stok menipis
- `apiUrl`: URL Apps Script (opsional; juga bisa diisi dari halaman Pengaturan)
- `accent`: warna aksen

## Catatan penting
- Frontend tetap bisa dipakai dalam mode lokal tanpa koneksi cloud. Data lokal disimpan di browser perangkat tersebut.
- Cloud sync mengirim data produk dan transaksi ke spreadsheet. Saat cloud gagal, transaksi tetap dicatat lokal; sinkronisasi otomatis tidak dijalankan sebagai antrean, jadi periksa status koneksi dan backup data.
- Web App dengan akses publik tidak memiliki autentikasi pengguna/role dan bukan sistem multi-kasir aman untuk penggunaan terbuka. Gunakan akses terbatas, jangan sebarkan URL, dan tambahkan autentikasi/otorisasi sebelum dipakai banyak pengguna atau untuk data bisnis sensitif.
- Ini starter POS, belum mencakup printer thermal, barcode scanner khusus, retur, pajak, shift kasir, audit log, atau kontrol akses.
