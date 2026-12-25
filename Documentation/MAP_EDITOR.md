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

## Daftar jenis prop (35)
Palet di panel editor memakai nama Indonesia; kunci internal ada di `title` tombol.

| Kelompok | Jenis |
|---|---|
| Bangunan kecil & jalanan | Gerobak, Tenda, Meja warung, Etalase, Pos ronda, Spanduk, Lampu jalan, Rambu jalan, Kerucut jalan, Polisi tidur |
| Sampah | Tong sampah, Tong pilah, Bak sampah, Kantong sampah, Sampah serakan, Tumpukan sampah, Gerobak sampah, Drum bekas, Ban bekas |
| Kendaraan | Motor, Mobil, Angkot |
| Tanaman & halaman | Pot tanaman, Pohon peneduh, Pohon pisang, Bangku, Kursi plastik |
| Bahan & bangunan | Tumpukan bata, Tembok bata, Pagar besi, Got selokan |
| Rumah tangga | Galon air, Ember, Jemuran, Kompor gas |

Semua dibangun dengan primitif r128 yang sama (`box` tumpul, `silinder`, `bola`, `roda`), tanpa tekstur dan tanpa geometri impor.

**Yang belum dimasukkan** (15 jenis dari lembar props): Lemari, Kasur Kos, Kipas Angin, Rice Cooker, Amplop Tagihan, Celengan Ayam, Piring Nasi, Mi Instan, Es Teh, Gorengan, Tas Ojol, Helm, Laptop, HP Retak, Nampan. Semuanya barang seukuran tangan atau isi kamar (10–30 cm), jadi kalau ditaruh di jalan hasilnya mainan raksasa, bukan prop. Kalau mau, itu lebih tepat jadi **item di tas** atau dekorasi meja, bukan prop peta. Tiang listrik juga tidak dimasukkan karena peta sudah punya tiang + kabel yang dibangun sendiri.

## Memindah dan memutar
- **Tap prop** (bukan tanah kosong) = memilihnya. Toast menyebut jenis dan sudutnya sekarang.
- **Seret** prop yang sudah dipilih = memindah. Lepas jari/tombol → tersimpan.
- Tombol **Putar ⟲ / ⟳** = memutar prop terpilih 15° per tekan.
- Tap tanah kosong tetap **menaruh** prop baru; tap di atas prop tidak pernah menaruh, jadi tidak ada prop bertumpuk tak sengaja.

Penyimpanan:
| Kunci | Isi |
|---|---|
| `hirup_peta` | prop hasil editor: `{j,x,z,r}` |
| `hirup_peta_hapus` | id prop dunia yang dihapus |
| `hirup_peta_ubah` | ubahan prop dunia: `{ "gerobak@20.5,6.9": {x,z,r} }` |

Setiap grup prop sekarang **dipusatkan** saat dibangun (anak-anaknya digeser ke sekitar 0 dan grup diletakkan di titik pusatnya). Tanpa itu, memutar prop akan memutarinya mengelilingi titik (0,0) peta, bukan di tempatnya.

## Menghapus prop yang sudah ada di peta
Sejak versi ini **semua prop yang saya/dunia bangun bisa dihapus**, bukan hanya yang kamu taruh sendiri. Urutannya: mode **Hapus** → tap propnya → hilang.

- Prop dunia (gerobak, tenda, sampah, bangku, kursi, tong pilah, pos ronda, bak sampah, spanduk) punya id stabil **`jenis@x,z`** — contoh `gerobak@-58.5,2.5`. Id itu disimpan di `localStorage` kunci **`hirup_peta_hapus`** dan diterapkan ulang tiap halaman dimuat.
- Prop yang kamu taruh sendiri dihapus dari daftar `hirup_peta` (bukan dari daftar hapus), karena prop itu memang tidak akan dibangun lagi.
- Tombol **Pulihkan** mengosongkan daftar hapus dan memuat ulang halaman — semua prop dunia kembali. Ini jalan keluar kalau kamu salah hapus.
- Kalau sebuah prop dihapus lalu **koordinatnya di kode berubah**, id lamanya tidak cocok lagi sehingga prop itu muncul kembali. Itu disengaja: id yang tidak cocok lebih aman daripada menghapus prop yang salah.
- Bangunan, jalan, pohon, tiang, dan kabel **bukan prop** — tidak bisa dihapus dari editor.

## Batasan yang disengaja
- **Tidak ada rotasi** dan tidak ada tarik-drag. Tambah/hapus saja.
- Prop dekorasi hasil editor **tidak menambah tabrakan**; prop dunia yang kamu hapus tetap menghilang dari daftar `PROP` sehingga tidak ada penghalang sisa.
- Prop dekorasi **tidak menambah tabrakan** (`padat()` dimatikan untuk prop editor) supaya menghapusnya bersih tanpa meninggalkan penghalang tak terlihat.
- Kalau `hirup_peta` kosong, dipakai susunan bawaan (`PETA_BAWAAN`) di depan halte, warung, pasar malam, dan halte terakhir.
- Peta disimpan per perangkat/per peramban. Membagikan hasil editan ke perangkat lain lewat **Ekspor** (JSON) lalu tempel di sana.

## Kalau mau menambah jenis prop baru
1. Pastikan fungsi pembuatnya sudah ada di `main.html` (`gerobak`, `tenda`, … ) dan menerima `(x,z)`.
2. Tambahkan ke `SKEMA` di blok editor **dan** ke `JENIS_EDIT` di blok DOMAIN (dua tempat, karena `JENIS_EDIT` dipakai validasi yang dites).
3. Jalankan `node tools/check.mjs` — ada tes yang memastikan validasi peta tidak menerima jenis liar.
