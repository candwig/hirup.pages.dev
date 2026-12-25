# PLAN — Hirup Game (web)

Status: T0.2, T0.3, T0.4 **dikerjakan** 25 Des 2026 (pak dokumen 21 file + `main.html` + `tools/check.mjs`, 23 tes lolos). T0.1 tetap milik pemilik. Sisanya usulan.
Dibuat 25 Des 2026 setelah membaca semua dokumen pak `Hirup_Project_Pack.zip` (19 file) + kode `Hirup.html`.
Keputusan Candra (25 Des): situs = **game + halaman depan + devlog**; deploy ke **hirup.pages.dev** dulu.

## 1. Kondisi nyata proyek ini

| Hal | Fakta (dibaca dari file) |
|---|---|
| Build | `Hirup.html`, 1 file, 192 KB (67 KB gzip), tanpa build step |
| Engine | three.js **r128** dari `cdnjs` (CDN), bukan npm |
| Aset | Semua prosedural (geometri + shader). Tidak ada file gambar/model yang dipakai |
| Domain | Blok `/*DOMAIN*/` baris 43–72: `B, ITEM, TAS_MAKS, SHIFT, GIG, fresh, tx, maju, laju, alasanShift, sisaGig, selesaiGig, beliItem, pakai, sah, migrasi` |
| Uang | `tx()` integer rupiah, > 0, tidak boleh minus, 1 catatan; ledger maks 100 entri |
| Waktu | `maju()` per menit game, akumulator integer (`hAcc`, `eAcc`, `sAcc`), sewa hari 8 lalu tiap 7 hari |
| Save | `localStorage`: `hirup_save` (v2), `hirup_save_bak`, `hirup_save_rusak`; `sah()` + `migrasi()` dari v1 |
| Dunia | Data `PAGARSIH` (baris 113–114) hasil Map2Model dari `map2model-*.3mf`; builder rumah/ruko/warung/gang |
| Render | Shader sendiri: normal map dari peta tinggi, roughness, AO dipanggang, kabut + kerucut lampu, SSS tiruan, rim fresnel, refleksi datar; geometri digabung per petak 28 m |
| Hidup | NPC warga + pejalan, lalu lintas 2/4 roda, genangan, halte, pasar malam, mini-game shift (`RONDE`) |
| Kontrol | Joystick kiri (gerak), joystick kanan / Q–E (kamera), tombol oranye / F (aksi), WASD |
| Belum ada | git, tes, audio, PWA/manifest, loader GLB, lebih dari 1 distrik (4 tetangga baru nama), halaman situs di luar game |
| Aset nganggur | `gerobak.zip` → `gerobak.glb` (67 KB), belum dipakai; `.3mf` (472 KB) = sumber peta |

Catatan: `Hirup (export).md` cuma teks layar judul hasil ekspor, bukan dokumentasi.

## 2. Beda dengan pak Android

Pak Android mengunci Unity 6.3 + C# + URP + APK. Proyek ini web: satu file HTML+JS, three.js, localStorage, tanpa toko aplikasi. Yang bisa dipertahankan dari pak lama: **struktur dokumen, aturan kejujuran, disiplin angka, dan desain game**. Yang harus diganti: seluruh bagian teknis/engine/distribusi/performa.

## 3. Pemetaan dokumen (19 file, isi diganti)

| Pak Android | Jadi | Isi baru |
|---|---|---|
| AGENTS.md | AGENTS.md | aturan agent untuk HTML/JS: hanya API three r128 yang terbukti ada, uang integer, satu file, tes wajib sebelum lapor, commit setelah OK |
| README.md | README.md | peta dokumen + cara jalan lokal (`python -m http.server`) |
| SETUP_WINDOWS.md | SETUP_WINDOWS.md | Node (hanya untuk tes), server lokal, VS Code, wrangler/Cloudflare Pages, Hermes. Tanpa Unity/Android SDK |
| PROMPTS.md | PROMPTS.md | prompt kerja, prompt audit, prompt "agent ngawur" |
| TASKS.md | TASKS.md | task web (§4) |
| DECISIONS.md | DECISIONS.md | keputusan web (§5) |
| PROJECT_STATUS.md | PROJECT_STATUS.md | status nyata + tabel hasil uji browser/HP |
| GDD.md | GDD.md | sama, platform: browser desktop + mobile, PWA, tanpa IAP di MVP |
| GAME_BALANCE.md | GAME_BALANCE.md | angka **disalin dari kode**: `B`, 7 item, tas 10, 2 shift, 4 gig, sewa 140.000/7 hari, decay; plus bonus mini-game ≤20% upah |
| ECONOMY_DESIGN.md | ECONOMY_DESIGN.md | sama + aturan ledger 100 entri + `tx()` sebagai satu-satunya pintu |
| WORLD_DESIGN.md | WORLD_DESIGN.md | distrik Pagarsih dari OSM/Map2Model, 4 distrik tetangga (Pasar Baru, Dipati Ukur, Braga, Gedebage) belum dibangun |
| TDD.md | TDD.md | three r128 tanpa build, satu file, localStorage, shader milik sendiri, geometri digabung per petak |
| ARCHITECTURE.md | ARCHITECTURE.md | pembagian file: DOMAIN → dunia → render → UI → loop; aturan tanpa framework/global liar |
| SAVE_DATA_SCHEMA.md | SAVE_DATA_SCHEMA.md | skema **v2 aktual** (field `fresh()`), `sah()`, backup, migrasi v1→v2, urutan tulis |
| API_GUARDRAILS.md | API_GUARDRAILS.md | jebakan r128 (tidak ada `outputColorSpace`, pakai `sRGBEncoding`; `BufferGeometry`; tidak ada `MeshStandardMaterial` properti baru), localStorage, pointer events, unlock audio iOS |
| ANDROID_LOW_END_PERFORMANCE.md | **WEB_PERFORMANCE.md** | profil Low/Medium/High: batas `devicePixelRatio`, render scale, matikan refleksi/kabut/AO, budget draw call & tris, target 30 FPS Chrome di HP 2 GB, batas memori Safari iOS |
| ACCEPTANCE_CRITERIA.md | ACCEPTANCE_CRITERIA.md | checklist browser (desktop + 2 HP) + vertical slice 10 langkah |
| ASSET_PIPELINE.md | ASSET_PIPELINE.md | GLB lewat `GLTFLoader` r128, budget tris, atlas, kredit ODbL |
| ASSET_LICENSES.md | ASSET_LICENSES.md | ODbL peta (wajib), gerobak.glb, font, audio nanti |
| BRAND_GUIDELINE.md | BRAND_GUIDELINE.md | sama + judul tab, ikon PWA, teks kredit peta wajib di layar judul |
| (tidak ada di pak lama) | **WEBSITE.md** | rute halaman, teks halaman depan, struktur devlog, meta/SEO, halaman privasi + kredit |

Jumlah: 20 dokumen.

## 4. Task (urutan kerja)

**Sprint 0 — pondasi**
- T0.1 [H] `git init`, `.gitignore`, commit awal. Tanpa LFS (file terbesar 472 KB).
- T0.2 Tulis 20 dokumen di atas.
- T0.3 Susun rute: `index.html` = halaman depan, `main.html` = game (dipindah dari `Hirup.html`), `devlog/index.html` = daftar tulisan, `assets/site.css` = satu CSS untuk halaman depan + devlog. Game tetap satu file.
- T0.4 `tools/check.mjs`: potong blok DOMAIN dari `main.html`, jalankan assert (tx tolak negatif/saldo kurang, sewa hari 8, hutang saat saldo kurang, beli gagal tidak mengubah apa pun, pakai clamp 100, migrasi v1, `sah()` tolak data rusak). Accept: `node tools/check.mjs` exit 0.

**Sprint 1 — bisa dibuka orang**
- T1.1 Vendor `three.min.js` r128 ke `assets/`, buang CDN.
- T1.2 Halaman depan: judul, tagline, satu tombol "Main", kredit ODbL, tautan devlog + kredit.
- T1.3 Devlog: satu tulisan pembuka (HTML statis, tanpa build) + daftar tulisan.
- T1.4 Halaman privasi + kredit (teks saja: tanpa analytics, tanpa cookie, data peta ODbL).
- T1.5 PWA: `manifest.json` (`start_url: /main.html`), ikon, service worker (cache main.html + three + glb).
- T1.6 Kredit ODbL tampil di layar judul game + di halaman kredit.
- T1.7 Deploy Cloudflare Pages → hirup.pages.dev, URL dicatat di PROJECT_STATUS.

**Sprint 2 — kualitas web**
- T2.1 Profil kualitas Low/Med/High (DPR, refleksi, kabut, AO, jumlah NPC) + pilihan di menu, auto-deteksi kasar.
- T2.2 Ukur FPS di 2 HP + 1 laptop, tulis di PROJECT_STATUS.
- T2.3 iOS Safari: `100dvh`, safe-area, cegah zoom/scroll saat joystick.
- T2.4 Audio minimal (ambience + klik), unlock saat tap pertama. Hanya kalau diminta.
- T2.5 `gerobak.glb` masuk dunia lewat GLTFLoader, atau asetnya dibuang.

**Sprint 3 — isi**
- T3.1 Distrik kedua dari 3MF baru.
- T3.2 Tombol reset save + konfirmasi.

## 5. Keputusan yang saya usulkan (ubah kalau tidak setuju)

| ID | Keputusan |
|---|---|
| W-01 | Tetap satu file, tanpa build, tanpa framework. 67 KB gzip; tidak ada toolchain baru |
| W-02 | three r128 **tidak** di-upgrade sekarang: semua shader/geometri ditulis untuk r128, upgrade = kerja berisiko tanpa nilai pemain |
| W-03 | Domain & aturan domain tetap di `main.html` (blok DOMAIN); tes mengekstrak blok itu, bukan menyalin kode |
| W-04 | Save di localStorage; tidak ada backend, tidak ada cloud save |
| W-05 | Distribusi: Cloudflare Worker `hirup-games` di `hirup-games.dwigunacandra7.workers.dev`; domain sendiri nanti lewat custom domain Worker |
| W-06 | Tanpa IAP/ads di MVP |
| W-07 | Halaman depan + devlog = HTML + satu CSS statis, tanpa framework, tanpa generator. Devlog = satu file HTML per tulisan |
| W-08 | Game tetap di `main.html`; halaman depan tidak menampilkan canvas game, hanya tautan |

## 6. Risiko

1. **ODbL**: geometri peta adalah data turunan OSM → atribusi wajib tampil, dan share-alike berlaku untuk basis data turunan. Jangan hapus teks kredit; kalau nanti dikomersialkan, baca ulang ODbL.
2. **three r128 (2021)** sudah tidak dirawat. Setiap contoh kode modern di internet akan salah untuk r128. Ini alasan `API_GUARDRAILS.md` harus ada.
3. **Safari iOS** membunuh tab berat: refleksi + kabut + DPR 3 bisa lewat 300 MB.
4. **HP 2 GB**: klaim "jalan di HP kentang" hanya boleh setelah diukur, bukan setelah dilihat di laptop.
5. Editor lambat di file 4.000+ karakter per baris (data peta). Kalau mengganggu, data peta dipisah ke `assets/pagarsih.js` — satu baris `<script>`, tanpa build.
