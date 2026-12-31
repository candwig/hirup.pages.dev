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
- [x] Deploy: **https://hirup-games.dwigunacandra7.workers.dev/** (Worker + static assets), terverifikasi 25 Des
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
- URL: **https://hirup-games.dwigunacandra7.workers.dev/** (Cloudflare Worker `hirup-games` + static assets, bukan Pages)
- Deploy: `git push` ke `main` → **Workers Builds** (check-run "Workers Builds: hirup-games", sukses per 25 Des). Manual: `npx wrangler deploy`. `.assetsignore` menentukan apa yang diunggah.

## Kenyataan hosting (diukur 25 Des 2026)
| Hal | Hasil |
|---|---|
| `/` | 200, 1.573 byte HTML |
| `/main.html` | **307** → `/main` → 200, 193.505 byte (71.827 byte terkompresi) |
| `/kredit.html`, tulisan devlog | **307** ke versi tanpa `.html`, lalu 200 |
| `/devlog` | 307 → `/devlog/` → 200 |
| `/manifest.json`, `/sw.js`, semua `/assets/*` | 200, MIME benar (`application/json`, `text/javascript`, `image/png`, `text/css`) |
| `/tidak-ada` | 404 |
| `/.git/config` | 404 (tidak terunggah) |
| `/PLAN.md`, `/README.md`, `/Documentation/*.md`, `/tools/check.mjs`, `/wrangler.jsonc`, `/.assetsignore` | **404** sejak `.assetsignore` dipasang 25 Des |
| `/gerobak.zip`, `/icon hirup.png`, `/*.3mf` | 404 (sumber tidak diunggah) |
| `/.wrangler/tmp/no-op-worker.js` | sempat **200** pada deploy pertama (wrangler mengunggah folder sementaranya sendiri), lalu 404 setelah pola `.wrangler` ditambahkan. Penyebab: `assets.directory: "."` |

Penyebab 307: Worker static assets memakai `html_handling: auto-trailing-slash` (default Cloudflare). Artinya URL kanonis tanpa `.html`. Jangan "memperbaiki" tautan menjadi tanpa `.html`: lokal (`python -m http.server`, `file://`) tidak bisa me-rewrite, jadi tautan `.html` yang sekarang adalah pilihan yang jalan di dua tempat.

## Perangkat uji
| Perangkat | RAM | Browser | Profil | FPS rata-rata | Catatan |
|---|---|---|---|---|---|
| iPhone 11 | 4 GB | Safari iOS (versi belum dicatat) | rendah 60–61 · sedang 41 · tinggi 31–35 | **41 fps (sedang)** | diukur 25 Des dengan `?fps=1`, main beberapa menit per profil; kini HP kecil otomatis dapat `rendah` |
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
- 2026-12-25: pass art 1–4: kendaraan (profil bodi di-extrude, roda di dalam potongan rumah roda), fasad (kusen + kaca masuk + ambang + talang + AC), props jalan (gerobak, tenda, sampah, bangku, kursi) dan kabel menjuntai. Harness potret `tools/shot.mjs` (CDP + Brave headless) dipakai untuk melihat hasil; SW harus di-bypass saat memotret.
- 2026-12-25: aktivitas jalanan (kurir, botol, titipan NPC, lapak dadakan) + ambience (balon percakapan, pedagang keliling, pengunjung pasar malam). Tes 43.
- 2026-12-25: **situs hidup** di `https://hirup-games.dwigunacandra7.workers.dev/` (Worker, bukan Pages). Diukur: `/` 200, `/main` 200 (193.505 byte / 71.827 terkompresi), `manifest.json` + `sw.js` + semua `assets/*` 200 dengan MIME benar, `.git` tidak terunggah, `/PLAN.md` dan `Documentation/*.md` terbuka. `hirup.pages.dev` bukan milik proyek ini — diabaikan.
- 2026-12-27: aset sampah `sampah-berserakan.glb` (+ GLTFLoader r128 lokal) masuk peta di 6 titik; semua bangunan peta diganti tipe `assets/bangunan.js` (port `bandung_3d_building_generator.html`), tag POI menentukan tipe. Tes 53 lolos; atap dua sisi (tidak tembus), variasi palet/atap/lantai per bangunan, culling frustum per petak 16m: 706 petak, ~113 tampil, ~297rb tris/frame.
- 2026-12-31: kode sinkron (W-19): `worker.js` (3 rute `/api/simpan`), D1 `hirup-sinkron` dibuat + skema diterapkan (remote), `wrangler.jsonc` +`main`/`run_worker_first`/binding `DB`, `main.html` menu Sinkron di HP dan layar judul, `sw.js` v61 melewati `/api/` dan tak mem-cache-nya. Tes domain 65 lolos; rute Worker diuji lokal dengan `wrangler dev --local` (POST/GET/PUT/409/400/404 sesuai). Belum di-deploy, belum diuji di browser.
