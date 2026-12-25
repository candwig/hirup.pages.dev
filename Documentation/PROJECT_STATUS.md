# Project status
Terakhir diperbarui: 2026-12-25. Hanya nilai yang diamati.

## Keadaan
- [x] Dokumen web ditulis (21 file)
- [x] `main.html` ada (pindahan dari `Hirup.html`)
- [x] Tes domain `tools/check.mjs` lolos
- [x] Git repo dibuat (T0.1, 1 commit `62d3649`)
- [x] three r128 di-vendor ke `assets/three.min.js` (603.445 byte, `node --check` lolos)
- [x] Halaman depan `index.html`, `kredit.html`, `devlog/` + satu tulisan
- [x] Semua halaman dibalas 200 oleh `python -m http.server`
- [ ] Dijalankan di browser pada sesi ini — **UNVERIFIED** (render WebGL belum terbukti)
- [x] PWA: `manifest.json`, `sw.js`, ikon 192/512 + apple-touch, registrasi di `main.html` (acceptance `[H]` terbuka)
- [ ] Deploy `hirup.pages.dev` — **404** per 25 Des; repo GitHub `candwig/hirup.pages.dev` masih kosong
- [ ] Audio
- [ ] Distrik kedua

Task sekarang: T1.1 — atau T0.1 untuk pemilik.

## Diukur (2026-12-25)
| Hal | Nilai | Cara |
|---|---|---|
| `main.html` | 193.106 byte, 630 baris | `wc -l`, `du -b` |
| Gzip | 68.719 byte | `gzip -c main.html \| wc -c` |
| three.js | r128 lokal, `assets/three.min.js` 603.445 byte | `node --check`, `curl` 200 |
| Node | v24.15.0 | `node -v` |
| `devicePixelRatio` | dibatasi 1.5 | baris 85 |
| Kabut volumetrik | `KABUT_ON=false` (kode ada, mati) | baris ~349 |
| Bayangan | `PCFShadowMap`, `sun.castShadow=true`, `autoUpdate` dimatikan saat dunia statis | baris ~290 |
| Ronde mini-game | 5 | `const RONDE=5` |
| FOV | 55; 66 potret / 52 lanskap saat resize | baris 86, 605 |

## Lingkungan
- OS kerja: Windows 10
- Node: v24.15.0
- Python: 3.x dengan Pillow 13 (dipakai hanya untuk membuat ikon)
- Browser uji PC: (belum dicatat)
- Repo: `github.com/candwig/hirup.pages.dev` (publik), branch `main`
- URL: `hirup.pages.dev` — dibuat, **belum melayani** (404 per 25 Des)

## Perangkat uji
| Perangkat | RAM | Browser | Profil | FPS rata-rata | Catatan |
|---|---|---|---|---|---|
| | | | | not measured | |
| | | | | not measured | |

## Hasil tes
| Tanggal | Yang diuji | Hasil |
|---|---|---|
| 2026-12-25 | `node tools/check.mjs` | **LOLOS 23 tes**, exit 0 |
| 2026-12-25 | muat di browser | belum dijalankan pada sesi ini (UNVERIFIED) |

## Masalah yang diketahui
1. three dimuat dari CDN → tidak offline, dan cdnjs bisa berubah. T1.1.
2. Data peta = turunan OSM (ODbL). Kredit wajib tetap tampil; share-alike berlaku untuk basis data turunan (W-10).
3. `sah()` memeriksa integer ≥ 0 tetapi tidak membatasi `kenyang`/`energi` ≤ 100. Save yang disunting tangan bisa bernilai 999. Risiko rendah (bukan kehilangan data).
4. `save()` menulis kunci utama langsung tanpa berkas sementara. `localStorage.setItem` atomik per kunci, jadi aman untuk sekarang; dicatat di `SAVE_DATA_SCHEMA.md`.
5. Belum ada audio sama sekali.
6. `gerobak.glb` belum dipakai dan sumbernya belum tercatat.
7. Hanya 1 distrik; 3 nama distrik lain hanya ada di array `DISTRIK.terhubung`.

## Log
- 2026-12-25: pak dokumen web ditulis; `Hirup.html` → `main.html`; tes domain dibuat (23 tes).
- 2026-12-25: `git init` + commit awal; three r128 di-vendor; halaman depan, kredit, dan devlog dibuat. Tes 26. Render WebGL belum diuji di browser (headless Brave menggantung setelah memuat `main.html` dan `three.min.js`).
- 2026-12-25: T1.1–T1.4 di-commit setelah pemilik menyetujui. Cek tampilan di browser masih terbuka.
- 2026-12-25: PWA ditulis (manifest, sw v1, ikon 192/512 + apple-touch dari `icon hirup.png`, logo 880 px di halaman depan). Tes 30. Repo `candwig/hirup.pages.dev` (publik) di-push ke `main`. Situs masih 404: Cloudflare Pages belum melayani repo ini (wrangler tidak terautentikasi di sesi ini, jadi deploy harus dari dashboard atau `wrangler login`).
