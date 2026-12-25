# Editor Peta — cara pakai

Editor untuk **dekorasi jalanan**: gerobak, tenda, sampah, bangku, kursi, tong pilah, pos ronda, bak sampah, spanduk. Bangunan dan jalan **tidak** ikut diedit — itu dibangun dari kode dan peta OpenStreetMap.

## Membuka editor
1. Layar judul → tombol **"Editor peta"**, atau
2. Saat bermain → tombol **"Peta"** di kanan bawah (di atas HP). Ini yang dipakai kalau mau mengedit tempat jauh: jalan dulu ke sana, lalu buka.

## Di dalam editor
- Kamera otomatis berpindah ke pandangan dari atas.
- **Tap tanah** = menaruh prop yang sedang dipilih (tombol dengan garis oranye).
- **Hapus** (merah) = mode buang. Tap prop untuk menghapusnya (radius 2,2 m dari tap).
- **WASD / panah** = menggeser kamera. Di HP: belum ada pan, jadi berjalan dulu ke lokasi sebelum membuka editor.
- **Ekspor** = seluruh peta disalin ke clipboard sebagai teks JSON.
- **Selesai** = keluar, peta disimpan otomatis.

Setiap perubahan langsung disimpan ke `localStorage` kunci **`hirup_peta`** (terpisah dari save permainan — mengedit peta tidak menyentuh progres pemain).

## Format simpanan
```json
[{"j":"tong","x":-8,"z":16.5},{"j":"ronda","x":16.7,"z":2.7}]
```
`j` = jenis, `x`/`z` = koordinat dunia (meter). Untuk memindahkan prop jauh lebih cepat: Ekspor → tempel ke editor teks → ubah angka → simpan ke `hirup_peta` lewat console:
```js
localStorage.hirup_peta = '[{"j":"tong","x":-8,"z":16.5}]'; location.reload();
```
Data divalidasi saat dibaca: entri dengan jenis tak dikenal, koordinat bukan angka, atau di luar ±200 m akan dibuang. Maksimal 200 prop.

## Batasan yang disengaja
- **Tidak ada rotasi** dan tidak ada tarik-drag. Tambah/hapus saja.
- Prop dekorasi **tidak menambah tabrakan** (`padat()` dimatikan untuk prop editor) supaya menghapusnya bersih tanpa meninggalkan penghalang tak terlihat.
- Kalau `hirup_peta` kosong, dipakai susunan bawaan (`PETA_BAWAAN`) di depan halte, warung, pasar malam, dan halte terakhir.
- Peta disimpan per perangkat/per peramban. Membagikan hasil editan ke perangkat lain lewat **Ekspor** (JSON) lalu tempel di sana.

## Kalau mau menambah jenis prop baru
1. Pastikan fungsi pembuatnya sudah ada di `main.html` (`gerobak`, `tenda`, … ) dan menerima `(x,z)`.
2. Tambahkan ke `SKEMA` di blok editor **dan** ke `JENIS_EDIT` di blok DOMAIN (dua tempat, karena `JENIS_EDIT` dipakai validasi yang dites).
3. Jalankan `node tools/check.mjs` — ada tes yang memastikan validasi peta tidak menerima jenis liar.
