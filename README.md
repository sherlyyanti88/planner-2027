# Life Organizer 2027 — Sherly Labs

Aplikasi planner 2027 berbahasa Indonesia. Pendamping planner cetak *2027 Ultimate Life Organizer*.

## Isi folder
- `index.html` — seluruh aplikasi (tampilan + logika) dalam satu file
- `sw.js` — service worker supaya aplikasi bisa dibuka tanpa internet
- `manifest.webmanifest` — supaya bisa "Tambahkan ke Layar Utama"
- `manifest.json` — versi baru manifest (dipakai `index.html`); `manifest.webmanifest` tetap disimpan untuk HP yang sudah memasang versi lama
- `icons/` — ikon aplikasi, favicon, logo header (`logo-header.png`), dan logo cetak (`logo-flat-diamond.png`)
- `audio/` — tempat MP3 panduan (opsional, lihat `audio/BACA-SAYA.txt`)

## Upload ke GitHub Pages
1. Buat repository baru di GitHub (misalnya `planner-2027`), pilih **Public**.
2. Klik **Add file → Upload files**, lalu seret SEMUA isi folder ini (bukan foldernya) ke sana. Klik **Commit changes**.
3. Buka **Settings → Pages**. Di *Branch*, pilih `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Link aplikasi: `https://NAMA-AKUN.github.io/planner-2027/`

## Pasang di HP
- **Android (Chrome):** buka link → menu ⋮ → *Tambahkan ke layar utama* / *Instal aplikasi*.
- **iPhone (Safari):** buka link → tombol Bagikan → *Tambah ke Layar Utama*.

## Fitur baru (versi 3)

### 📋 Papan (ala Trello)
Tab baru **Papan** di menu bawah (sesudah Hari Ini).
- 6 papan siap pakai: **Minggu Ini**, **Target 2027**, **Rencana Bulanan** (12 bulan, warna per bulan), **Bisnis & Proyek**, **Rumah & Keluarga**, **Ide & Catatan**. Bisa tambah papan sendiri.
- Tiap papan berisi **daftar** (kolom) dan **kartu**. Geser kartu ke daftar lain untuk ubah statusnya. Di HP: tekan tahan sebentar, lalu geser. Geser ikon ⋮⋮ untuk memindah daftar.
- Ketuk kartu untuk isi **label** warna, **tenggat**, **daftar centang**, **catatan**, atau pindah ke papan lain.
- Kartu yang dipindah ke daftar **Selesai / Tercapai / Lunas** otomatis dicentang.
- Kartu yang jatuh tempo muncul di **Hari Ini**, dan semua kartu bisa dicari lewat 🔍.
- Ada kartu contoh di awal; tombol **Hapus semua kartu contoh** mengosongkannya.
- Isi papan ikut tersimpan di **cadangan** (.zip / .json).
- Fitur geser memakai pustaka SortableJS dari internet. Setelah aplikasi dibuka sekali saat online, pustaka ikut tersimpan untuk dipakai offline. Kalau belum, kartu tetap bisa dipindah lewat "Pindah ke daftar" di dalam kartu.

## Fitur baru (versi 2)

### 📁 Dokumen Penting + foto, scan & link
1. Di **Hari Ini**, ketuk kartu **Dokumen Penting** (atau buka **Lainnya → Daftar & Organisasi**).
2. Ketuk nama dokumen (misalnya KTP) atau ikon ✏️ untuk membuka **detail**.
3. Di detail kamu bisa:
   - **📷 Ambil foto** langsung dengan kamera, atau **📎 Unggah foto / PDF** (bisa beberapa file sekaligus). Foto otomatis dikecilkan ±1600px supaya hemat tempat.
   - **🔗 Tambah Link**, misalnya link Google Drive ke scan aslinya.
   - Isi **nomor dokumen** (otomatis tersamar, ketuk 👁️ untuk melihat), **tanggal terbit**, **berlaku sampai**, **tempat menyimpan aslinya**, dan **catatan**.
4. Di daftar, item yang punya lampiran menampilkan foto kecil dan jumlah lampiran 📎.
5. Ketuk foto kecil untuk melihat **layar penuh**: cubit / ketuk dua kali / tombol + − untuk zoom, lalu **Bagikan** atau **Unduh**.
6. Dokumen yang **habis masa berlakunya dalam 60 hari** muncul di **Hari Ini** dan di **Pengingat**.

Semua ini berlaku untuk **semua daftar** (Belanja, Wishlist, dll.), bukan hanya Dokumen Penting.

### 🔍 Cari cepat
Ketuk ikon 🔍 di kanan atas. Ketik nama dokumen ("paspor"), label link ("drive"), tempat simpan ("map biru"), catatan, tugas, target, atau transaksi. Hasil menampilkan foto kecil dan langsung membuka detailnya.

### 🖨️ Cetak & PDF
Di setiap daftar (dan di bawah **Daftar & Organisasi** untuk mencetak semuanya sekaligus):
- Pilih ukuran kertas **A4** atau **A5**.
- **Cetak**: daftar lengkap dengan kotak centang, nomor dokumen tersamar, masa berlaku, tempat simpan, dan foto kecil.
- **Cetak Kosong**: versi kosong untuk diisi tangan.
- **Ekspor PDF**: di jendela cetak, pilih tujuan **Simpan sebagai PDF**.

### ✨ Tanya AI
Ketuk tombol **✨ Tanya AI** (ada di setiap halaman) atau tile **Asisten AI** di Lainnya.
- Pilih pertanyaan siap pakai: *Rangkum bulan ini*, *Buat rencana minggu depan*, *Cek dokumen yang belum lengkap*, *Ide menu & belanja mingguan*, *Saran hemat dari data Uang saya*. Atau tulis pertanyaan sendiri.
- Aplikasi menyusun prompt lengkap dengan data planner-mu (**nomor dokumen dan angka pribadi selalu disembunyikan, foto tidak pernah ikut**).
- Ketuk **Salin & buka ChatGPT / Claude / Gemini**, lalu tempel (paste) di kolom chat. Gratis, tanpa pengaturan.
- **Mode lanjutan (opsional):** di **Pengaturan → Asisten AI**, tempel kunci API milikmu sendiri (OpenAI, Anthropic, atau Google) untuk mendapat jawaban langsung di aplikasi. Kunci hanya tersimpan di HP itu, tidak ikut file cadangan, dan biaya pemakaian ditagih penyedia ke akunmu. Jangan pasang kunci di HP yang dipakai bersama.

### 💾 Cadangkan & Pulihkan
Di **Pengaturan**:
- **💾 Cadangkan (.zip)**: menyimpan semua data plus foto, scan, dan rekaman dalam satu file .zip. Simpan di Google Drive atau email.
- **⬇️ Simpan cadangan (.json)**: cara lama, tetap bisa dipakai.
- **⬆️ Pulihkan**: pilih file .zip atau .json cadangan (jangan diekstrak).
- Lakukan **setiap bulan**, karena data hanya ada di HP itu.

### 🔒 Privasi
Semua data, foto, dan scan tersimpan hanya di HP pengguna dan tidak pernah diunggah ke server mana pun. Tidak ada login dan tidak ada pelacakan. Data hanya keluar kalau pengguna sendiri menempel prompt di situs AI atau memakai kunci API miliknya.

## Catatan penting
- Semua data tersimpan hanya di HP/browser pengguna. Tidak ada server, login, atau pelacakan.
- Ingatkan pembeli untuk menyimpan cadangan (Pengaturan → Simpan cadangan) sebulan sekali.
- Kalau mengubah `index.html`, naikkan versi di baris `const VERSI` pada `sw.js` (sekarang `lo2027-id-v3`, berikutnya `lo2027-id-v4`) supaya HP pengguna mengambil versi terbaru.
- Pembeli yang sudah memasang versi lama cukup membuka aplikasi sekali saat online; versi baru otomatis masuk dan datanya tetap aman.

## Versi 4 — English switch (1 Des 2026)
- Tombol **Bahasa Indonesia / English** di layar pertama dan di Pengaturan. Bahasa dipilih otomatis dari bahasa HP untuk pengguna baru.
- Semua kata ada di `en.js` (Bahasa → English). Data pengguna tidak diterjemahkan, hanya nama contoh (daftar, papan, kebiasaan).
- Pengguna baru berbahasa Inggris: daftar dokumen internasional, mata uang $ (bisa diganti: Rp, $, €, £, A$, S$, RM, ₱, ₹, ¥), libur Indonesia bisa dinyalakan.
- Asisten AI menyusun prompt dalam bahasa yang dipilih; panduan audio dibacakan dalam bahasa yang dipilih.
