# API guardrails — three r128 + browser

Sumber kebenaran: berkas `three.min.js` r128 yang benar-benar dipakai (sekarang dari `cdnjs`, nanti `assets/three.min.js`), bukan ingatan dan bukan dokumentasi versi terbaru.

## 1. Cara membuktikan API ada sebelum dipakai
```
curl -s $CDN -o assets/three.min.js          # sekali, saat T1.1
grep -o 'NamaApi' assets/three.min.js | wc -l   # > 0 berarti ada
```
Kalau hasilnya 0, API itu **tidak ada** di versi ini. Jangan dipakai. Contoh kode dari internet hampir selalu ditulis untuk versi jauh setelah r128.

Sudah diperiksa pada r128 (2026-12-25, `three.min.js` 603.445 byte):

| API | Ada? |
|---|---|
| `outputEncoding` + `sRGBEncoding` | ya |
| `outputColorSpace` | **tidak** (baru sejak r152) |
| `ColorManagement` | **tidak** |
| `InstancedMesh` | ya |
| `BufferGeometryUtils.mergeBufferGeometries` | ya, ikut di dalam build |
| `physicallyCorrectLights` | ya |
| `setAttribute` (BufferGeometry) | ya |
| `GLTFLoader` | **tidak** — ada di `examples/js/loaders/`, harus diunduh terpisah |

## 2. Jebakan r128
| Jangan | Pakai |
|---|---|
| `renderer.outputColorSpace = THREE.SRGBColorSpace` | `renderer.outputEncoding = THREE.sRGBEncoding` |
| `THREE.Geometry` | `BufferGeometry` (dihapus sejak r125) |
| `new THREE.XLoader()` tanpa memeriksa build | loader ada di `examples/js/`, unduh dan cek dulu |
| `material.color.convertSRGBToLinear()` tanpa paham alur warna | biarkan warna hex apa adanya; alur warna proyek ini tidak memakai manajemen warna otomatis |
| Shader `MeshStandardMaterial` yang menimpa semua define | `onBeforeCompile` dan hanya menambah uniform yang dipakai |
| `requestAnimationFrame` untuk decay | `maju()` dengan akumulator integer |

Aturan proyek yang sudah berjalan: semua geometri bikinan sendiri lewat helper (`tumpul`, `silinder`, `bola`, `box`, `cone`), material lewat `M`/`G`, geometri statis digabung (`lebur`) sebelum masuk scene. Jangan menambah mesh baru per frame.

## 3. localStorage
- Bungkus semua akses dengan `try/catch` (sudah: `ambil`, `taruh`). Mode privat, kouta penuh, atau kebijakan browser bisa membuat `setItem` melempar.
- Kunci: `hirup_save`, `hirup_save_bak`, `hirup_save_rusak`, warisan `hirup2`. Jangan ganti nama tanpa migrasi.
- Kouta khas 5 MB per origin. Save sekarang beberapa KB; ledger dibatasi 100 entri justru untuk ini.
- Jangan menyimpan apa pun yang sensitif: semua isi save bisa dibaca pemain lewat DevTools.

## 4. Angka dan format
- `toLocaleString('id-ID')` untuk rupiah. Sudah dipakai; pastikan hasilnya tetap `1.234.567` di browser uji (beberapa build lama tanpa data locale bisa jatuh ke format lain).
- Uang selalu integer. Pembulatan hanya di `bonusMini()`.
- Jangan memakai `parseFloat` atau `Number(x).toFixed()` untuk uang.

## 5. Input dan sentuh
- Proyek memakai `pointerdown`/`pointermove`/`pointerup`, bukan `touchstart`. Pertahankan; pointer event menangani mouse dan sentuh sekaligus.
- `touch-action:none` sudah diset untuk joystick dan body; jangan dilepas, atau halaman ikut ter-scroll saat menggeser joystick.
- Keyboard: `keys[event.code]` (`KeyW`, `KeyQ`, …). Jangan pakai `keyCode`.
- Fokus: `button:focus-visible` sudah punya outline putih. Jangan hapus.

## 6. iOS / Safari
- `100vh` salah saat address bar muncul. Kalau menambah layout baru, pakai `100dvh` (T2.3).
- `env(safe-area-inset-*)` sudah dipakai di HUD, joystick, dan tombol. Pertahankan `viewport-fit=cover`.
- Audio tidak boleh berbunyi sebelum ada sentuhan pengguna; buat `AudioContext` dan `resume()` di `pointerdown` pertama (T2.4).
- Tab Safari dibunuh kalau memori besar. Lihat `WEB_PERFORMANCE.md`.

## 7. Yang dilarang tanpa keputusan pemilik
- Menaikkan versi three (W-02).
- Menambah CDN, font eksternal, atau analytics.
- Menambah framework, bundler, atau `npm install`.
- Memakai `eval`, `new Function`, atau `innerHTML` dengan data yang berasal dari save tanpa sanitasi (`hud()` menyusun HTML dari angka, bukan dari teks bebas — jaga tetap begitu).

## 8. Jebakan helper geometri proyek ini
`box(w,h,d,c,x,y,z,p,r)` — argumen ke-8 adalah **parent**, ke-9 radius bevel. Menulis `box(w,h,d,c,x,y,z,.04)` (lupa `scene`) mengirim `.04` sebagai parent dan meledak dengan `TypeError: p.add is not a function` **saat runtime, di tengah pembangunan dunia** — sisa skrip setelah baris itu tidak pernah jalan, jadi yang terlihat bisa jadi versi cache lama dan bug-nya tidak kelihatan.

- Kalau parent-nya `scene`, pakai pembungkus: `const pb=(w,h,d,c,x,y,z,r)=>box(w,h,d,c,x,y,z,scene,r)`.
- Helper lain: `silinder(ra,rb,h,c,x,y,z,p,seg)`, `bola(r,c,x,y,z,p,sy)`, `roda(r,l,x,y,z,poros,p)`, `kubus(w,h,d,c,x,y,z)` (sudah pakai scene).
- Geometry yang ditambahkan sebelum `putar(n,x,z,a)` ikut dirotasi ke arah bangunan — koordinat lokal, bukan dunia.
