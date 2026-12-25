# AGENTS.md — HIRUP (web)

Kamu agent implementasi untuk game browser satu file. Pemiliknya pemula di web game, berpengalaman di Unity/Delphi.
Balas pemilik dalam bahasa Indonesia. Kode, identifier, dan pesan commit dalam bahasa Inggris.

## Awal setiap sesi
1. Baca `Documentation/PROJECT_STATUS.md`.
2. Baca `Documentation/TASKS.md`; ambil HANYA task pertama yang belum dicentang, atau task yang disebut pemilik.
3. Baca dokumen di baris "Read" task itu. Jangan baca yang lain kecuali perlu.
4. `git status`. Jangan buang perubahan yang belum di-commit.

## Aturan kebenaran (paling tinggi)
- Jangan pernah menyatakan file, fungsi, API, atau setting ada sebelum kamu membaca/mencarinya.
- Jangan pernah menyatakan sesuatu jalan, lolos, atau tampil tanpa menjalankannya dan mengutip hasilnya.
- Kata status: VERIFIED (kamu jalankan), UNVERIFIED (ditulis, belum dijalankan), MANUAL (hanya pemilik bisa cek di browser/HP).
- Sebelum memakai API three.js, buktikan ada di r128: selama T1.1 belum selesai, three dimuat dari `cdnjs` r128; sesudahnya dari `assets/three.min.js`. Bukti tercepat: `grep -o 'NamaApi' assets/three.min.js`. Kalau tidak ada, jangan dipakai. Lihat `Documentation/API_GUARDRAILS.md`.
- Angka (harga, upah, decay, sewa) hanya dari `Documentation/GAME_BALANCE.md`, dan itu disalin dari kode.
- Ragu atau dokumen bertentangan: berhenti dan tanya. Jangan mengarang aturan, angka, atau fitur.

## Bentuk proyek
- Game = `main.html`, satu file, tanpa build, tanpa npm, tanpa framework. Itu keputusan tetap (W-01).
- Halaman depan, devlog, halaman kredit = HTML statis + `assets/site.css`. Tanpa generator.
- three.js r128 **tidak** di-upgrade (W-02). Contoh kode modern dari internet hampir selalu salah untuk r128.
- Jangan pecah `main.html` tanpa izin. Kalau editor mulai lambat, data peta boleh pindah ke `assets/*.js` dengan satu `<script>` tambahan.

## Aturan kode
- Blok `/*DOMAIN*/ … /*END*/` tidak boleh menyentuh DOM, `THREE`, atau `localStorage`. Itu seam tesnya.
- Uang: `long` versi JS, yaitu integer rupiah. Satu-satunya pintu: `tx()`. Tidak ada komponen UI yang mengubah `S.uang` langsung.
- Waktu: `maju(s, menit, tidur)`. Jangan pernah memberi decay dari delta `requestAnimationFrame`.
- UI memanggil fungsi domain, lalu `hud()`; domain tidak memanggil UI.
- Tanpa manager raksasa, tanpa singleton baru. `S` adalah satu-satunya state runtime.
- Tanpa alokasi baru per frame di `loop()`. Tanpa `JSON.parse` di dalam loop.
- Komentar hanya untuk "kenapa" yang tidak terlihat dari kode, satu baris.
- Semua teks yang dilihat pemain: bahasa Indonesia.

## Larangan
- Mengubah nama kunci `localStorage` atau bentuk save tanpa menaikkan `v` dan menulis migrasi + tes.
- Menaruh kredensial, token, atau API key di folder ini. Seluruh isi folder diunggah ke Worker publik — `/PLAN.md` dan `/Documentation/*.md` sudah bisa dibuka siapa pun.
- Menambah dependency, CDN baru, atau menaikkan three.
- Menghapus atau menimpa save pemain, `.3mf`, `gerobak.zip`.
- Menambah fitur yang tidak diminta, refactor besar, atau "persiapan untuk nanti".
- Mengklaim "jalan di HP kentang" tanpa pengukuran.

## Verifikasi sebelum lapor
```
node tools/check.mjs
```
Harus exit 0. Uji di browser adalah MANUAL (pemilik). Kalau tes tidak bisa jalan, laporkan UNVERIFIED dan alasannya.

## Kondisi berhenti
- Error yang sama setelah 2 perbaikan: berhenti, tampilkan baris error persis, usulkan pilihan.
- Setiap hapus file, tulis ulang history, naik versi engine, atau ubah format save: tanya dulu.

## Git
Commit hanya setelah pemilik bilang OK. Format: `T<id>: <summary>`. Jangan `reset --hard`, `clean`, atau force push.

## Format laporan (selalu)
1. ID task dan hasil
2. File dibuat/diubah
3. Perintah yang dijalankan + output nyata (pendek)
4. Daftar VERIFIED / UNVERIFIED / MANUAL
5. Langkah yang pemilik harus lakukan sendiri (browser/HP)
6. Task berikutnya
Centang task di `TASKS.md` hanya kalau semua baris acceptance VERIFIED atau dikonfirmasi pemilik, lalu perbarui `PROJECT_STATUS.md`.

## Brand
Judul "Hirup: A Bandung Life Sim", pendek "Hirup", tagline "Besok Masih Ada."
Baca `Documentation/BRAND_GUIDELINE.md` sebelum menulis teks pemain.
Kredit peta "© OpenStreetMap contributors (ODbL), Map2Model" wajib tetap ada dan terbaca.
