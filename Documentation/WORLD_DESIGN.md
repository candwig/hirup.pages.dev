# World design — distrik Pagarsih

## 1. Sumber dunia
Dunia tidak digambar tangan. Peta dibuat dari data OpenStreetMap di sekitar perempatan **Pagarsih–Jamika**, diekspor lewat Map2Model menjadi `map2model-*.3mf`, lalu diubah menjadi data `PAGARSIH` di `main.html` (baris ~114).

- Skala: 1 mm model = 1.5 unit dunia.
- Isi data `PAGARSIH`: daftar bangunan `{x, z, arah, lebar, dalam, jarak ke jalan, lebar jalan, tinggi}` dan daftar ruas jalan (`l`) berupa segitiga aspal.
- **Kredit wajib:** "© OpenStreetMap contributors (ODbL), Map2Model" tampil di layar judul. Jangan dihapus (W-10).
- Batas main: x −110…113, z −119…113.

## 2. Distrik
```js
const DISTRIK = { id:'pagarsih', nama:'Pagarsih',
  terhubung:['Pasar Baru','Dipati Ukur','Braga','Gedebage'] };
```
Hanya `pagarsih` yang ada. Empat lainnya **hanya nama** di array, ditampilkan di halte bus sebagai "segera". Jangan menulis dokumen atau kode seolah distrik itu bisa dikunjungi.

Struktur definisi distrik (untuk distrik kedua nanti): `id`, `nama`, data peta, titik spawn, daftar spot, profil lalu lintas, distrik tetangga.

## 3. Titik interaksi (SPOT)
Radius interaksi default 3 unit, dicek lewat `cari()` (jarak / radius, ambil yang terdekat dalam 1.2 unit).

| Spot | Nama di layar | Isi |
|---|---|---|
| Kontrakan | Kontrakan | tidur 1–10 jam, lunasi hutang sewa |
| Warung | Warteg Teh Rina | nasi warteg, es teh; lamar/kerja shift warung; gig cuci piring |
| Minimarket | AprilMart | mie rebus, es teh; gig angkat galon |
| Miksu | Miksu | es krim, boba, es teh |
| Pasar malam | Pasar Malam (radius 6) | buka ≥ 17.00: cimol, martabak, nasi warteg; gig jaga lapak |
| Percetakan | Percetakan | gig lipat brosur |
| Halte bus | Halte Bus | daftar distrik lain, semua "segera" |

Pasar malam punya opsi "Tunggu sampai 17.00" yang memajukan waktu langsung — satu-satunya tempat pemain bisa membuang waktu dengan sadar.

## 4. Bangunan
Tiga jalur pembangunan, dari data peta:
1. `bangunan()` — rumah Bandung: genteng berteras, atap limas, dua lantai berbalkon, dak beton dengan toren/jemuran, warung rumahan.
2. `toko()` — ruko Pagarsih: tingkat tak rata, cat kusam, rolling door/pagar, kanopi seng atau terpal, papan nama.
3. `ringkas()` — rumah di bagian dalam peta: bentuk dari data saja, tanpa detail.

Detail lingkungan: tiang listrik, kabel semrawut, motor parkir, pohon, pot, lampu jalan, halte, pasar malam, garis putus di dua jalan utama.

## 5. NPC
Empat NPC bernama, jadwal harian berbasis jam game (`jd(jam, titik, kegiatan)`), plus pejalan ambien yang muncul di jalan kaki (`lahir()`).

| NPC | Jadwal |
|---|---|
| Bu Euis (pemilik kontrakan) | nyapu halaman → belanja di AprilMart (09.00) → jaga kontrakan (12.00) |
| Teh Rina (warung) | buka warung → jalan malam ke pasar malam (20.00) |
| Mang Ujang | nunggu penumpang di halte → makan siang di warung (11.00) → ngetem (13.00) → cari cimol (18.00) |
| Dinda | nge-print tugas → jajan es krim (12.00) → muter pasar malam (17.00) |

Mereka punya 3 kalimat obrolan tetap. Belum bisa diajak transaksi; transaksi tetap lewat menu spot.

## 6. Lalu lintas
Kendaraan 2 dan 4 roda berjalan di ruas jalan dari data peta. Lampu lalu lintas satu simpang dengan siklus 18 detik; kepadatan mengikuti jam game (malam jauh lebih sepi).

## 7. Transisi distrik
Belum ada. Kalau distrik kedua dibuat (T3.1), urutannya: validasi tujuan → simpan state → hentikan simulasi → muat data distrik → tempatkan pemain di spawn → lanjutkan. Gagal memuat tidak boleh merusak save.

## 7b. Skala acuan (diukur 25 Des 2026)
Semua ukuran di bawah ini nyata di kode. Kalau menambah model, cocokkan ke tabel ini — bukan ke perasaan.

| Objek | Ukuran |
|---|---|
| Manusia (pemain & NPC) | **1,72 m** tinggi (grup orang diskalakan 0,79 dari geometri 2,18 m) |
| Pintu rumah | 1,78 m |
| Tinggi satu lantai | 2,5–2,8 m; ruko 2 lantai 4,5–6,7 m |
| Ambang jendela | 0,7 m dari tanah; jendela 1,16 m + ambang/lintel |
| Mobil | panjang **4,27 m**, tinggi **1,54 m**, lebar 1,6 m |
| Angkot | panjang 5,4 m, tinggi 2,06 m |
| Motor | panjang 1,95 m, roda r 0,30 m |
| Bangku | dudukan 0,47 m |
| Tempat sampah | 0,64 m |
| Gerobak dorong | 1,66 m termasuk kanopi |
| Tenda warung | tinggi tiang 2,1 m |

Catatan: sebelum 25 Des, manusia 2,18 m sementara pintu 1,55–1,7 m — karakter lebih tinggi dari pintu. Itu sebabnya proporsi terasa aneh walau tiap objek "benar" sendiri-sendiri.

## 7c. Props jalanan (25 Des 2026)
| Prop | Ukuran | Tempat | Catatan |
|---|---|---|---|
| Tong pilah | 3 bin 0,44×0,66 m + palang 1,9 m | depan halte | `padat()` 1×0,3 |
| Pos ronda | pondok 2,15×1,75 m, tiang 2,1 m | depan warung | papan "POS RONDA / RW 05" |
| Bak sampah beton | 1,34×0,94 m + 2 karung | depan pasar malam | papan larangan |
| Spanduk kos | kain 2,5×0,72 m di 2 tiang 2,2 m | depan halte terakhir | "TERIMA KOS PUTRA / HUB. IBU KOS" |

Aturan penempatan: `diTrotoar(spotX,spotZ,geser)` menggeser prop ke arah jalan (maks 75% jarak ke tengah jalan) supaya terlihat dari jalan; `taruhProp()` menolak tempat <4,5 m dari prop lain atau <2,2 m dari titik interaksi. Teks pada props memakai `papanTeks()` — canvas di **plane**, bukan sprite, supaya tidak ikut berputar mengikuti kamera.

## 7d. Zona peta (27 Des 2026)
`zona(x,z)` di `main.html` mengembalikan satu dari tujuh kategori, dihitung dari kanvas 2px/unit saat muat: `ZONE.MAIN` (jalur kendaraan Jl. Jamika / Jl. Pagarsih), `ZONE.EDGE` (bahu jalan utama), `ZONE.SIDEWALK` (trotoar), `ZONE.ALLEY` (aspal gang), `ZONE.ALLEY_EDGE` (tepi gang), `ZONE.BUILDING` (tapak bangunan/solid), `ZONE.YARD` (halaman kosong). Setengah lebar lajur ada di `ZONA_LEBAR` (Jamika 4,8 / 6 / 8; Pagarsih 1,8 / 2,6 / 4,2).

Aturan penempatan: `zonaPropOK(jenis,x,z)` menolak `BUILDING` dan `MAIN`/`ALLEY` (tengah jalan hanya untuk `ZONA_TENGAH`: polisi tidur, kerucut). `EDGE` (bahu jalan, masih aspal) hanya untuk `ZONA_BAHU`: motor, mobil, angkot, becak, tiang, lampu, beringin, kerucut — gerobak/etalase/tenda/tong dan perabot lain hanya di `SIDEWALK`/`ALLEY_EDGE`/`YARD`, jadi jualan berdiri di trotoar. `zonaCari()` menggeser prop ke titik terdekat yang boleh; `letakProp()` dan geser di editor menolak tap di tengah jalan/bangunan. `jalanKaki()` = SIDEWALK, EDGE, ALLEY, ALLEY_EDGE, dan `bebas()`.

## 7e. Bangunan tempat asli (27 Des 2026)
Daftar `TEMPAT` (OSM), `MASJID`, dan `LAIN` (Overture) di awal `main.html` menjadi `POI`. Tiap POI dapat satu tapak `DENAH` valid terdekat (maks 55 unit) yang belum dipakai; tapak itu dibangun dengan model khusus lewat `bangunPoi()` (masjid: kubah hijau + menara; puskesmas: 2 lantai + palang hijau; sekolah/madrasah: genteng + tiang bendera; bank/ATM: fasad kaca + papan nama; toko: kanopi belang; kantor/klinik). Papan nama hanya sprite di atas bangunan (`POI_JADI`), tidak lagi ditempel di jalan lewat `jalanKaki`.

## 8. Aturan penambahan distrik
Distrik baru = data + spot + NPC, bukan salinan sistem global. Angka khusus distrik (harga, jadwal, kepadatan) tinggal di data, bukan di fungsi.
