# NAKATA POS v3

POS berbasis HTML/CSS/JavaScript dengan Google Sheets + Google Apps Script sebagai database cloud.

## Fitur v3
- Dashboard, katalog produk, transaksi, riwayat, shift kasir, pergerakan stok, laporan laba kotor.
- Peringatan transaksi di atas Rp100.000. Ini **bukan batas transaksi**: kasir dapat membatalkan untuk memeriksa input atau mengonfirmasi bahwa nominal memang benar.
- Harga promo produk: harga promo langsung, diskon nominal, atau diskon persentase. Harga promo disimpan sebagai harga transaksi sehingga riwayat tetap akurat.
- Sistem member: daftarkan nama + nomor HP/ID, aktif/nonaktifkan member, lalu validasi ID member di kasir sebelum toggle diskon member dapat digunakan.
- Diskon member dapat diatur di Pengaturan POS.
- Kode referral dapat dibuat bebas (3–20 karakter A-Z, angka, _ atau -), dengan diskon persentase atau nominal. Kode bisa diaktif/nonaktifkan/dihapus.
- Diskon promo, member, referral, dan manual ditampilkan terpisah. Total diskon dibatasi maksimal sebesar subtotal agar total tidak negatif.
- Input produk manual melalui pencarian nama/kode/barcode; tidak ada akses kamera atau scanner kamera. Barcode scanner USB yang mengetik ke kolom pencarian tetap bisa digunakan.
- Struk thermal 58 mm melalui dialog cetak browser.
- Jam, tanggal, pengumuman berjalan, tema terang/gelap.
- Buka/tutup shift dengan kas tetap Rp100.000 dan hitung selisih kas.
- Backup data lokal JSON dan ekspor riwayat CSV.
- Sinkronisasi cloud berkala (12 detik) ke Google Sheets.

## Pasang / upgrade di GitHub Pages
1. Backup folder website lama dan spreadsheet Google Sheets.
2. Ekstrak ZIP ini.
3. Upload/timpa `index.html`, `styles.css`, `app.js`, `config.js` ke repository GitHub Pages.
4. Pastikan URL Apps Script `/exec` yang sama masih diisi pada menu Pengaturan POS (tersimpan di browser). Jika belum, isi ulang.

## Upgrade backend Google Apps Script (WAJIB)
1. Buka project Apps Script yang dipakai versi sebelumnya.
2. Buka `Code.gs`, ganti seluruh isinya dengan `Code.gs` dari paket ini.
3. Save.
4. Deploy → Manage deployments → Edit (ikon pensil) → Version: **New version** → Deploy.
5. Jalankan sebagai akun pemilik spreadsheet; akses Who has access: Anyone.
6. Buka ulang website, tes koneksi cloud.

Backend akan menambahkan kolom baru pada sheet Products dan Transactions serta membuat sheet Members dan Referrals. Spreadsheet ID lama dipertahankan lewat Script Properties. Jangan hapus sheet lama.

## Cara pakai promo
Produk → Edit/Tambah Produk → isi Harga jual dan pilih Promo Produk:
- Diskon persentase: isi misalnya `10` untuk 10%.
- Potongan nominal: isi misalnya `2000` untuk potongan Rp2.000 per unit.
- Harga promo langsung: isi harga final promo.
Pilih Tidak ada promo untuk menonaktifkan promo.

## Cara pakai member
Pengaturan → Database member → masukkan nama dan nomor HP/ID. Atur persentase diskon member di bagian Program member. Di halaman kasir, masukkan nomor HP/ID yang terdaftar, lalu aktifkan toggle diskon member.

## Cara pakai referral
Pengaturan → Buat kode referral → tentukan kode, jenis diskon, dan nilainya. Di halaman kasir masukkan kode yang aktif. Referral bisa ditumpuk dengan promo produk dan diskon member/manual, tetapi total potongan tidak akan melebihi subtotal.

## Perhitungan shift
Kas awal tetap Rp100.000. Kas seharusnya saat tutup = Rp100.000 + total transaksi tunai pada shift. Masukkan uang fisik yang dihitung **termasuk** Rp100.000. Transaksi QRIS/debit/transfer tidak dimasukkan ke kas tunai.

## Catatan dan batasan penting
- Sinkronisasi adalah polling 12 detik, bukan realtime push. Untuk pemakaian multi-kasir serentak dengan transaksi sangat ramai, perlu backend database transaksional (misalnya Firebase/Supabase) agar konflik stok dan penulisan simultan dapat dicegah.
- Apps Script endpoint publik (`Anyone`) tidak memiliki login kasir bawaan. Jangan simpan data sensitif; batasi penggunaan pada lingkungan toko tepercaya. Untuk multi-user produksi, tambahkan autentikasi dan hak akses.
- Browser mencetak melalui dialog print. Pilih printer thermal dan ukuran kertas 58 mm; hasil akhir bergantung pada driver printer.
- Kamera barcode tidak digunakan di versi ini. Input manual dan scanner USB keyboard-wedge tersedia.
- Laporan laba kotor hanya akurat untuk transaksi yang menyimpan snapshot harga modal. Transaksi lama yang tidak punya harga modal tidak dapat direkonstruksi dengan akurat.
- Data lokal di browser berbeda per perangkat. Pastikan cloud terhubung dan status cloud online sebelum transaksi operasional.
