# NAKATA POS v2

POS berbasis HTML/CSS/JavaScript dengan Google Sheets + Google Apps Script sebagai database.

## Fitur
- Dashboard, katalog produk, transaksi, riwayat dan export CSV.
- Validasi input; transaksi di atas Rp100.000 meminta konfirmasi.
- Harga modal per produk dan perhitungan laba kotor dari snapshot modal pada saat transaksi.
- Shift kasir: buka/tutup shift, uang tetap kas Rp100.000, hitung kas fisik, dan selisih plus/minus.
- Stok masuk, keluar, dan penyesuaian dengan riwayat.
- Scan barcode via kamera browser yang mendukung BarcodeDetector; scanner USB juga didukung melalui input kode/barcode lalu Enter.
- Cetak struk melalui dialog cetak browser untuk printer thermal 58 mm.
- Jam, tanggal, announcement berjalan, dark mode.
- Sinkronisasi antarperangkat dengan polling berkala (sekitar 12 detik), bukan push realtime instan.

## Deploy frontend
Upload `index.html`, `styles.css`, `app.js`, dan `config.js` ke repository GitHub Pages. Pastikan semua file berada pada folder yang sama.

## Deploy backend Google Apps Script
1. Buka project Apps Script yang digunakan sebelumnya.
2. Ganti seluruh isi `Code.gs` dengan file `Code.gs` dari paket ini.
3. Simpan.
4. Deploy > Manage deployments > Edit deployment.
5. Pilih New version, Execute as: Me, Who has access: Anyone.
6. Deploy. Pertahankan URL Web App `/exec` yang sama jika deployment diedit.
7. Buka website POS > Pengaturan > Database Cloud, masukkan URL `/exec` > Simpan & Hubungkan.
8. Tes koneksi. Spreadsheet `Nakata POS Database` dibuat di Drive akun yang menjalankan Apps Script.

Backend akan menambahkan kolom dan tab baru pada spreadsheet yang sudah ada: Shifts, StockMoves, Announcements. Data lama dipertahankan; produk lama yang belum memiliki `costPrice` akan dianggap modal Rp0 sampai diisi melalui edit produk.

## Cara pakai shift
- Buka Shift Kasir, isi nama kasir, pastikan kas awal Rp100.000, lalu Buka Shift.
- Setiap transaksi tunai masuk ke perhitungan shift aktif. QRIS/debit/transfer tidak menambah kas fisik.
- Saat tutup shift, hitung seluruh uang fisik di laci termasuk uang tetap Rp100.000. Masukkan angka tersebut.
- Sistem menghitung selisih = kas fisik - (kas tetap + penjualan tunai shift).

## Scan barcode
- Kamera hanya berjalan pada HTTPS (GitHub Pages sudah HTTPS), localhost, dan browser yang mendukung BarcodeDetector. Izinkan akses kamera saat diminta.
- Daftarkan barcode di form produk terlebih dahulu.
- Scanner USB umumnya bekerja sebagai keyboard: fokus ke kolom pencarian, scan barcode, lalu tekan Enter (kebanyakan scanner mengirim Enter otomatis).

## Cetak thermal
Setelah transaksi sukses, browser membuka dialog cetak. Pilih printer thermal dan ukuran kertas 58 mm. Dukungan cetak langsung tanpa dialog bergantung pada driver/printer dan tidak disediakan browser web biasa.

## Catatan penting
- Sinkronisasi saat ini polling sekitar 12 detik. Bukan websocket/push realtime.
- Google Sheets cocok untuk toko kecil dan penggunaan ringan; bukan database transaksi high-volume. Beberapa kasir yang menulis bersamaan tetap berisiko konflik karena Sheets bukan database transaksional penuh.
- Web App dengan akses Anyone adalah endpoint publik. Jangan menyimpan data rahasia. Untuk pemakaian multi-kasir produksi, tambahkan autentikasi/otorisasi dan backend database yang lebih kuat.
- Harga modal harus diisi agar laporan laba kotor akurat. Laba kotor = total penjualan - modal barang yang terjual; belum mengurangi biaya operasional, pajak, dan biaya pembayaran.
- Selalu lakukan backup berkala melalui menu Pengaturan.
