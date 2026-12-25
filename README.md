# Hirup: A Bandung Life Sim — versi web
> Besok Masih Ada.

Life sim 3D di browser: satu file HTML, three.js r128, tanpa build, tanpa framework, simpan di `localStorage`. Bukan aplikasi Android.

**Live:** https://hirup-games.dwigunacandra7.workers.dev/
(Cloudflare Worker `hirup-games`, deploy manual dari dashboard — `git push` tidak mengubah situs.)

Pak dokumentasi Unity/Android lama (19 file) dipakai **hanya sebagai kerangka**; setiap bagian teknisnya diganti. Peta keputusan ada di `PLAN.md`.

## Jalankan di lokal
```
cd "Documents/WEBSITE/Hirup Game"
python -m http.server 8080
```
Buka `http://localhost:8080/main.html`. Bisa juga dibuka langsung dari file, tetapi PWA/service worker nanti hanya jalan lewat http.

## Tes
```
node tools/check.mjs
```
Tes memotong blok `/*DOMAIN*/ … /*END*/` dari `main.html` dan menguji uang, waktu, sewa, tas, save. Tanpa browser, tanpa dependency.

## Peta dokumen
| File | Isi |
|---|---|
| `AGENTS.md` | aturan agent (dimuat otomatis) |
| `PLAN.md` | rencana + keputusan W-01…W-08 + risiko |
| `Documentation/PROJECT_STATUS.md` | kondisi nyata, apa yang sudah diukur |
| `Documentation/TASKS.md` | task kecil berurutan |
| `Documentation/DECISIONS.md` | keputusan dan yang masih menunggu |
| `Documentation/GAME_BALANCE.md` | semua angka gameplay, disalin dari kode |
| `Documentation/GDD.md` | desain game |
| `Documentation/TDD.md`, `ARCHITECTURE.md` | teknis, peta bagian file |
| `Documentation/SAVE_DATA_SCHEMA.md` | format save v2, validasi, cadangan |
| `Documentation/ECONOMY_DESIGN.md`, `WORLD_DESIGN.md` | ekonomi, dunia |
| `Documentation/API_GUARDRAILS.md` | jebakan three r128 dan browser |
| `Documentation/WEB_PERFORMANCE.md` | target HP kentang di browser |
| `Documentation/ACCEPTANCE_CRITERIA.md` | definisi selesai |
| `Documentation/ASSET_PIPELINE.md`, `ASSET_LICENSES.md` | aset dan lisensi (ODbL peta) |
| `Documentation/BRAND_GUIDELINE.md` | nama, nada, kredit wajib |
| `Documentation/WEBSITE.md` | rute situs, teks halaman depan, devlog |
| `Documentation/SETUP_WINDOWS.md`, `PROMPTS.md` | menyiapkan mesin, prompt siap tempel |
| `tools/check.mjs` | tes domain |

## Berkas di folder ini
| Berkas | Isi |
|---|---|
| `main.html` | game, 630 baris, 192 KB (67 KB gzip) |
| `map2model-*.3mf` | model peta Pagarsih, sumber data `PAGARSIH` di `main.html` |
| `gerobak.zip` / `gerobak.png` | model gerobak GLB, **belum dipakai** |
| `Hirup (export).md` | teks layar judul hasil ekspor, bukan dokumentasi |

Dokumen adalah rencana, bukan bukti fitur sudah ada.
