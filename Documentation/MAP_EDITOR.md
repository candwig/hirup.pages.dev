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

## Adegan (barang kecil di tempat yang masuk akal)
Sejak v21, 15 jenis barang kecil **tidak lagi hilang** dan **tidak ditaruh acak**. Masing-masing masuk ke adegan yang punya konteks:

| Adegan | Isi | Ditempatkan di |
|---|---|---|
| **Dagangan gorengan** | gerobak + nampan + 5 gorengan + mangkuk sambal | depan warung |
| **Meja warteg** | meja + etalase + piring nasi + mi instan + es teh + nampan | depan warung (sisi lain) |
| **Ojol ngetem** | motor + helm + tas ojol | halte |
| **Kamar kos** | lantai + 2 dinding + atap + kasur + lemari + kipas angin + rice cooker | dekat kontrakan |
| **Meja tagihan** | meja + laptop + HP retak + amplop tagihan + celengan ayam | dekat warung |

Adegan juga ada di palet (54 jenis), jadi bisa kamu taruh ulang di mana pun. Barang kecilnya sendiri juga bisa ditaruh lepas (Lemari, Kasur, Kipas, Rice cooker, Laptop, HP, Amplop, Celengan, Nampan, Nasi, Mi, Teh, Helm, Tas) — kalau ditaruh di tanah hasilnya memang kecil, karena ukurannya sebenarnya.

## Perabot jalan sekarang menurut konteks
Dulu 46 perabot disebar dengan rumus `i × 7,9` di sepanjang Pagarsih dan Jamika, sehingga ada yang bertumpuk atau menembus halaman orang. Sekarang perabot ditempatkan menurut fungsinya: warung dapat gerobak + kursi + sampah, pasar malam dapat 2 tenda + gerobak + kursi, halte dapat bangku + gerobak, dengan jarak minimum antar-perabot 2,6 m. Hasilnya 10 perabot yang benar-benar di tempatnya, bukan 46 yang acak.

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
- Setiap prop **menambah tabrakan** (`padat`), dan tabrakan itu dicabut saat prop dihapus (`q[2]=q[3]=-9`), jadi tidak ada penghalang tak terlihat yang tertinggal. Catatan: kotak tabrakan tidak ikut berputar saat prop diputar — hanya posisinya yang bergeser.
- Prop dekorasi **tidak menambah tabrakan** (`padat()` dimatikan untuk prop editor) supaya menghapusnya bersih tanpa meninggalkan penghalang tak terlihat.
- Kalau `hirup_peta` kosong, dipakai susunan bawaan (`PETA_BAWAAN`) di depan halte, warung, pasar malam, dan halte terakhir.
- Peta disimpan per perangkat/per peramban. Membagikan hasil editan ke perangkat lain lewat **Ekspor** (JSON) lalu tempel di sana.

## Kalau mau menambah jenis prop baru
1. Pastikan fungsi pembuatnya sudah ada di `main.html` (`gerobak`, `tenda`, … ) dan menerima `(x,z)`.
2. Tambahkan ke `SKEMA` di blok editor **dan** ke `JENIS_EDIT` di blok DOMAIN (dua tempat, karena `JENIS_EDIT` dipakai validasi yang dites).
3. Jalankan `node tools/check.mjs` — ada tes yang memastikan validasi peta tidak menerima jenis liar.

## Edit semua benda + simpan ke kode (terbaru, menggantikan bagian lama bila berbeda)

Semua benda peta bisa dipilih, dipindah, diputar, dihapus: rumah, ruko, halte, kontrakan, lapak pasar, tiang, lampu, pohon, papan nama, prop. Jalan, tanah, warga, kendaraan bergerak, botol, lapak dadakan tidak.

1. Jalankan `python -m http.server 8080`, buka `http://localhost:8080/main.html?edit=1`.
2. Tap = pilih. Seret benda terpilih = pindah. Seret lain = geser kamera. Tap tanah = taruh. Kabel/garis terkunci sampai dibuka.
3. **Simpan ke kode** → pilih `assets/peta-edit.js` (Chrome/Edge PC). Browser lain: unduh, lalu salin ke `assets/`.
4. Commit dan push. Naikkan `CACHE` di `sw.js` tidak perlu untuk `peta-edit.js`.

Draf tersimpan di `localStorage` `hirup_peta_draf`, berlaku selama `rev` berkas sama. Tombol **Pulihkan** mengembalikan semua yang dihapus.
