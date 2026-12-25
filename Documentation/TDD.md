# Technical design document — Hirup (web)

**Versi:** 2.0
**Engine:** three.js **r128** (bukan versi terbaru), dimuat dari `cdnjs` sampai T1.1 selesai
**Bahasa:** JavaScript (ES2017+, satu `<script>` inline, bukan module)
**Build:** tidak ada. `main.html` adalah sumber sekaligus hasil.
**Penyimpanan:** `localStorage`
**Arsitektur:** satu file berlapis bagian, bukan modular monolith ber-assembly

## 1. Tujuan teknis
- Satu berkas yang bisa dibuka dari mana saja, termasuk `file://`.
- Aturan main (uang, waktu, save) bisa diuji tanpa browser.
- Tampilan berat (shader, geometri) tetap jalan di HP kelas bawah.
- Pemilik tunggal + agent bisa bekerja bertahap tanpa toolchain.

## 2. Lapisan (dalam satu file)
1. **CSS + DOM** — HUD, joystick, tombol aksi, satu modal.
2. **DOMAIN** (`/*DOMAIN*/ … /*END*/`) — angka, `tx`, `maju`, shift, gig, tas, validasi save. Tanpa DOM, tanpa `THREE`.
3. **Dunia** — data peta, builder bangunan/jalan/props, NPC, lalu lintas.
4. **Render** — renderer, lampu, material, shader khusus, penggabungan geometri, pass pantulan.
5. **UI & input** — `hud()`, `menu()`, `toast()`, keyboard, joystick.
6. **Loop** — `loop(now)`: waktu, gerak pemain, kamera, render.

Arah ketergantungan: UI memanggil domain dan dunia; domain tidak memanggil apa pun di atasnya.

## 3. Siklus hidup
`intro()` → baca save → menu judul ("Lanjut hari N" / "Mulai baru") → `mulai()` → `sync()` menempatkan pemain → `requestAnimationFrame(loop)`.
Tidak ada scene, tidak ada bootstrap service. `S` adalah state tunggal; `paused` menghentikan waktu dan input.

## 4. Waktu simulasi
- `loop()` mengakumulasi detik nyata; setiap 1 detik penuh memanggil `maju(S, 1)` → 1 detik = 1 menit game.
- Decay memakai akumulator integer di dalam `maju()`, jadi hasilnya tidak bergantung frame rate.
- Saat modal terbuka, `paused=true`: waktu dan gerak berhenti, joystick di-reset.
- Mini-game memajukan waktu per ronde selesai (`m = round(menit × ronde / 5) − lewat`), bukan per detik.

## 5. Render
- `WebGLRenderer({antialias:true, powerPreference:'low-power'})`, `setPixelRatio(min(dpr, 1.5))`.
- Kamera `PerspectiveCamera(55, …, 0.3, 160)`; `resize()` mengganti FOV: 66 potret, 52 lanskap.
- Lampu: `HemisphereLight` + `AmbientLight` hangat + satu `DirectionalLight` sebagai matahari yang bergerak timur→barat; posisi dibulatkan 0.5 unit supaya bayangan tidak bergetar.
- `PCFShadowMap`; `shadowMap.autoUpdate` dinyalakan hanya saat perlu (dunia statis sepanjang hari).
- Kabut: `THREE.Fog` untuk jarak; kabut volumetrik tiruan (`KABUT`) ada kodenya tetapi **mati** (`KABUT_ON=false`).
- Pantulan air/genangan: pass kamera terbalik ke render target, lalu dipakai material genangan (`renderPantul()`).
- Shader/material sendiri: noise permukaan, peta normal dari peta tinggi, roughness per bahan, AO dipanggang sekali saat muat, SSS tiruan untuk kulit/daun, rim fresnel.
- Geometri statis digabung per petak 28 unit → 1–2 draw call per petak. Ini alasan dunia bisa padat tanpa memberatkan GPU.
- Urutan render per frame: `kamera()` → `renderPantul()` → `R.render()`.

## 6. Data statis vs runtime
- Statis: `B`, `ITEM`, `SHIFT`, `GIG`, `PAGARSIH`, `SPOT`, `NPC`, `KENDARA`, `MINI`.
- Runtime: objek `S` (lihat `SAVE_DATA_SCHEMA.md`), posisi mesh, status lampu, `paused`, `sibuk`.
- Jangan menaruh state pemain di konstanta. Jangan menaruh angka gameplay di fungsi tampilan.

## 7. Kesalahan dan ketahanan
- `localStorage` dibungkus `try/catch` (`ambil`, `taruh`): mode privat/kouta penuh tidak boleh mematikan game.
- Save divalidasi sebelum dipakai (`sah()`); save rusak diparkir, bukan dihapus.
- Tidak ada `fetch`, tidak ada backend: satu-satunya kegagalan jaringan adalah CDN three (hilang setelah T1.1).
- Error render tidak ditangkap; kalau WebGL tidak ada, halaman kosong. Deteksi + pesan ramah belum ada (calon task).

## 8. Kinerja
Target dan cara ukur: `WEB_PERFORMANCE.md`. Ringkas: 30 FPS di Chrome HP 2 GB pada profil Low, memori tab di bawah batas Safari iOS.

## 9. Pengujian
- `node tools/check.mjs`: memotong blok DOMAIN dari `main.html`, menjalankan assert. Tidak menyalin kode, jadi tidak bisa melenceng.
- Uji browser = MANUAL (pemilik): muat, gerak, beli, shift, tidur, sewa, lanjut setelah reload.
- Uji HP = MANUAL: FPS, memori, joystick, iOS safe-area.

## 10. Dependensi
Satu: three.js r128. Tidak ada package manager, tidak ada polyfill. Menambah dependensi butuh keputusan pemilik dan catatan di `DECISIONS.md`.
