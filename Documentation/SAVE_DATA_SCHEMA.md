# Save data schema v2

JSON di `localStorage`. Hanya fitur yang benar-benar ada yang disimpan.

## 1. Kunci
| Kunci | Isi |
|---|---|
| `hirup_save` | save utama, versi 2 |
| `hirup_save_bak` | salinan save utama terakhir yang valid |
| `hirup_save_rusak` | save yang gagal validasi, diparkir untuk diperiksa pemilik |
| `hirup2` | **warisan versi 1**, hanya dibaca saat migrasi |
| `hirup_kode` | kode sinkron 8 huruf perangkat ini (kosong/tidak ada = sinkron mati) — bukan bagian save |
| `hirup_rev` | rev server terakhir yang diketahui untuk kode itu — bukan bagian save |

Kunci di luar save (pengaturan kualitas nanti) memakai kunci sendiri, jangan di dalam save.

## 2. Bentuk v2
```json
{
  "v": 2,
  "day": 1,
  "min": 420,
  "uang": 50000,
  "hutang": 0,
  "kenyang": 80,
  "energi": 100,
  "hAcc": 0,
  "eAcc": 0,
  "sAcc": 0,
  "kerja": false,
  "barista": false,
  "shift": 0,
  "gigHari": 0,
  "gigN": {},
  "tas": {},
  "nid": 1,
  "buku": [],
  "x": null,
  "z": null
}
```
| Field | Arti |
|---|---|
| `v` | versi skema, sekarang 2 |
| `day` | hari, mulai 1 |
| `min` | menit hari ini, 0–1439 (420 = 07.00) |
| `uang` | saldo, integer rupiah |
| `hutang` | tunggakan sewa yang belum dibayar |
| `kenyang`, `energi` | 0–100 |
| `hAcc`, `eAcc`, `sAcc` | akumulator integer untuk decay/pemulihan |
| `kerja`, `barista` | sudah melamar pekerjaan itu? |
| `shift` | hari terakhir shift dikerjakan (0 = belum pernah) |
| `gigHari`, `gigN` | tanggal jatah gig berlaku + jumlah per id |
| `tas` | `{ itemId: jumlah }`, total maksimal 10 |
| `nid` | penghitung id transaksi |
| `buku` | ledger, entri terbaru di depan, maksimal 100: `{id, day, min, masuk, kat, n, ket}` |
| `x`, `z` | posisi pemain terakhir; `null` = belum pernah jalan |
| `botol` | jumlah botol yang dibawa (0–20) |
| `kirim` | paket kurir aktif: `{ke, batas, bayar}`; `null` = tidak ada |
| `titip` | titipan aktif: `{i, item, upah}`; `null` = tidak ada |
| `jajan` | id jajanan gang yang sudah ditemukan |
| `foto` | indeks sudut yang sudah difoto (gambar di kunci terpisah `hirup_foto`) |
| `antarHari`, `antarN` | jatah antar ke alamat per hari |
| `dompet` | dompet aktif `{x, z, px, pz, bawa}`; `null` = tidak ada. `kirim` ke alamat memakai `ke: -1` + `nama, x, z` |

### Kunci terpisah: `hirup_peta`
Peta dekorasi hasil editor **bukan** bagian save permainan. Isinya array `[{j,x,z}]`, maks 200 entri, kunci `hirup_peta`. Hilang/tidak ada = dipakai susunan bawaan. Karena terpisah, "Mulai baru" tidak menghapus editan peta, dan mengedit peta tidak bisa merusak progres.

Save lama (sebelum field di atas ada) tetap diterima: `rapikan()` mengisi `botol=0`, `kirim=null`, `titip=null` saat dibaca, jadi tidak perlu menaikkan `v` dan tidak ada progres yang hilang. Kalau nanti ada field yang **wajib** (bukan opsional), baru naikkan `v` + migrasi + tes.

Tidak disimpan: kamera, NPC, lampu lalu lintas, status modal, `paused`, botol yang sudah dipungut hari ini (pulih saat halaman dimuat ulang — nilainya kecil, sengaja). Semuanya dibangun ulang saat muat.

## 3. Validasi (`sah()`)
Save dipakai hanya kalau **semua** benar:
- `v === 2`
- `day`, `min`, `uang`, `hutang`, `kenyang`, `energi`, `nid` adalah `Number.isInteger` dan ≥ 0
- `buku` adalah array

Tidak diperiksa (celah yang diketahui): `kenyang`/`energi` ≤ 100, `min` < 1440, id item di `tas` dikenal, panjang `buku` ≤ 100. Save yang disunting tangan bisa lolos. Risiko: tampilan aneh, bukan kehilangan data. Kalau diperketat, naikkan `v` dan tulis migrasi.

## 4. Tulis (`save()`)
1. Kalau `sibuk` (sedang mini-game) atau game belum dimulai (masih di layar judul): **tidak menulis** apa pun.
2. Baca isi `hirup_save` sekarang; kalau valid, salin ke `hirup_save_bak`.
3. Tulis `hirup_save` = `JSON.stringify(S)`.

Dipanggil setelah tiap aksi, tiap 10 detik selama tab terlihat, dan saat tab disembunyikan/ditutup. "Mulai baru" minta konfirmasi kalau sudah ada save.

Tidak ada berkas sementara: `localStorage.setItem` atomik per kunci, jadi tulisan tidak bisa setengah jadi. Yang tidak dilindungi adalah daya mati **di antara** langkah 2 dan 3 — akibatnya cadangan berisi versi sebelumnya, bukan kerusakan.
Semua akses dibungkus `try/catch`: kalau `localStorage` penuh atau diblokir, game tetap jalan tanpa menyimpan dan pemain diberi tahu sekali.

## 5. Baca (`load()`)
1. `hirup_save` valid → pakai.
2. Kalau `hirup_save` ada tapi tidak valid → simpan ke `hirup_save_rusak`, set `rusak = true`, lanjut.
3. `hirup_save_bak` valid → pakai.
4. `hirup2` (v1) → `migrasi()` → pakai kalau hasilnya tidak null.
5. Semua gagal → `null` → menu judul hanya menampilkan "Mulai baru".

Save tidak pernah dihapus otomatis. Menu judul menampilkan peringatan kalau `rusak` true.

## 6. Migrasi v1 → v2
`migrasi()` menerima objek lama dan mengembalikan bentuk v2:
- wajib ada `uang` dan `day` berupa angka; kalau tidak, `null`.
- angka di-`Math.max(0, Math.round(x))`, `min` di-`% 1440`.
- `kenyang`/`energi` dipotong ke ≤ 100.
- `kerja` lama dipakai untuk `kerja` dan `barista` (versi 1 hanya punya satu pekerjaan).
- `x`, `z` disalin apa adanya (divalidasi lagi oleh `sync()`).

Setiap perubahan field baru = naikkan `v` dan tambah jalur migrasi + tes di `tools/check.mjs`.

## 7. Contoh uji manual
DevTools → Application → Local Storage → `http://localhost:8080`:
- salin `hirup_save` sebelum mengubah kode yang menyentuh save;
- untuk menguji kerusakan: ubah `"v":2` menjadi `"v":1`, muat ulang, pastikan game memakai `hirup_save_bak` dan tidak menghapus data.

- `prolog` (integer): indeks langkah prolog, `-1` = tidak ada. Save lama diisi `-1` oleh `rapikan()`.

- `nama` (maks 12; huruf, angka, spasi, `' . -`), `gender` (`L`/`P`), `rambut` (id `RAMBUT`), `warnaRambut` (indeks 0–4). Save lama: diisi default, layar buat karakter muncul saat "Lanjut". Teks memakai `{nama}`, `{kang}`, `{akang}` lewat `sebut()`.
- `barang` (array): id perabot kamar yang sudah dibeli (`PERABOT`). Opsional; save lama diisi `[]` oleh `rapikan()`, jadi `v` tidak naik.
