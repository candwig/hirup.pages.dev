# Website — rute, teks, devlog

Situs ini bukan cuma game: ada halaman depan, devlog, dan halaman kredit. Semuanya HTML statis + satu CSS. Tanpa framework, tanpa generator, tanpa build.

## 1. Rute
| URL | Berkas | Peran |
|---|---|---|
| `/` | `index.html` | halaman depan: judul, satu tombol Main, kredit peta, tautan |
| `/main.html` | `main.html` | game. `start_url` PWA menunjuk ke sini |
| `/devlog/` | `devlog/index.html` | daftar tulisan, terbaru di atas |
| `/devlog/<tahun-bulan>-<slug>.html` | satu berkas per tulisan | catatan pembuatan |
| `/kredit.html` | `kredit.html` | lisensi, kredit peta, privasi |
| `/assets/site.css` | satu CSS | gaya halaman di luar game |
| `/manifest.json`, `/sw.js` | PWA | T1.5 |

Aturan: halaman situs tidak memuat three.js dan tidak memuat canvas. Game tidak memuat `site.css`.

**URL live.** Host = Cloudflare Worker `hirup-games`, sedang memakai `html_handling: auto-trailing-slash`, jadi URL kanonisnya tanpa `.html`:

| Tautan di kode | URL yang dibuka pengunjung |
|---|---|
| `main.html` | `/main.html` → 307 → `/main` |
| `kredit.html` | `/kredit.html` → 307 → `/kredit` |
| `devlog/` | `/devlog/` (200 langsung) |
| `devlog/<file>.html` | 307 → tanpa `.html` |

Tautan di kode **tetap memakai `.html`** supaya juga benar saat dibuka lewat `python -m http.server` atau `file://`. Jangan diganti menjadi tanpa `.html`; lokal akan 404.

## 2. Teks halaman depan (draf, boleh dipakai apa adanya)

> **Hirup**
> **Besok Masih Ada.**
>
> Kamu baru ngontrak satu kamar dekat perempatan Pagarsih–Jamika. Uang dua juta, kerja belum ada, sewa datang tiap tujuh hari.
>
> Jalan, cari makan, ambil kerja, tidur, ulangi.
>
> **[ Main ]**
>
> Gratis, jalan di browser. Tanpa akun. Progres disimpan di perangkatmu sendiri.
>
> Peta: © OpenStreetMap contributors (ODbL), Map2Model. · [Devlog] · [Kredit]

Aturan teks halaman depan:
- Satu ajakan saja: "Main". Jangan tambah "Daftar", "Newsletter", "Follow".
- Jangan pakai angka pemain, testimoni, atau label "best game" yang tidak benar.
- Jangan menjanjikan fitur yang belum ada (multiplayer, distrik lain, cloud save).
- Tagline titiknya jangan dihilangkan.

## 3. Devlog
- Satu berkas HTML per tulisan. Nama: `YYYY-MM-<slug>.html`, misal `2026-12-kenapa-pakai-three-r128.html`.
- Tak ada sistem komentar, tak ada feed, tak ada JavaScript.
- Isi yang layak ditulis: keputusan teknis yang punya alasan (r128, satu file, ODbL), angka yang berubah dan kenapa, bug yang menarik, potret layar.
- Isi yang tidak perlu: changelog tiap commit, pengumuman kosong, "minggu ini kami belajar banyak".
- Tulisan pertama (T1.3): kenapa game ini dibuat, kenapa satu file, dan bahwa petanya dari OSM.
- Setiap tulisan ditaut dari `devlog/index.html` (judul + tanggal + satu kalimat).

## 4. Meta dan SEO
Di setiap halaman:
```html
<title>Hirup — Besok Masih Ada.</title>
<meta name="description" content="Life sim 3D di browser: ngontrak kamar dekat Pagarsih, cari makan, ambil kerja, bayar sewa. Gratis, tanpa akun.">
<meta property="og:title" content="Hirup — Besok Masih Ada.">
<meta property="og:description" content="…sama…">
<meta property="og:type" content="website">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
```
Gambar og: satu potret layar 1200×630 dari game (belum ada; buat setelah T1.2). Tanpa gambar pun tidak masalah, jangan pakai gambar stok.

## 5. Privasi (untuk `kredit.html`)
Pernyataan yang harus benar saat ditulis:
- Tidak ada akun, tidak ada server, tidak ada analytics, tidak ada cookie.
- Save hanya ada di `localStorage` perangkat pemain.
- Tidak ada data yang dikirim ke mana pun kecuali memuat berkas game dari host.
- Menghapus data situs di browser = menghapus save.

Kalau nanti ada analytics, halaman ini harus diubah **sebelum** analytics dipasang.

## 6. Kredit (untuk `kredit.html`)
- Peta: © OpenStreetMap contributors, ODbL 1.0. Dibuat dengan Map2Model.
- three.js r128, lisensi MIT.
- Model gerobak: sumber + lisensi (belum dicatat — isi sebelum dipakai).
- Semua geometri dan shader lain dibuat untuk proyek ini.

## 7. Yang sengaja tidak dibuat
Tanpa CMS, tanpa blog engine, tanpa komentar, tanpa newsletter, tanpa akun, tanpa analytics. Kalau suatu saat perlu, itu keputusan pemilik dan dicatat di `DECISIONS.md`.
