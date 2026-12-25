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

## 8. Aturan penambahan distrik
Distrik baru = data + spot + NPC, bukan salinan sistem global. Angka khusus distrik (harga, jadwal, kepadatan) tinggal di data, bukan di fungsi.
