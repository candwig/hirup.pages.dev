# Assets

Kondisi sekarang: **tidak ada tekstur, tidak ada file model yang dipakai.** Seluruh dunia dibangun dari geometri dan shader di dalam `main.html`. Ini fitur, bukan kekurangan: tidak ada aset yang bisa hilang, tidak ada masalah lisensi gambar, ukuran unduhan kecil.

## 1. Yang ada
| Berkas | Isi | Status |
|---|---|---|
| `map2model-6.922s-107.586e.3mf` | model peta Pagarsih (472 KB) | sumber data `PAGARSIH`, tidak dimuat saat runtime |
| `gerobak.zip` → `gerobak.glb` | model gerobak 3D (67 KB) | **belum dipakai**, sumber belum dicatat |
| `gerobak.png` | tangkapan model | referensi |

## 2. Kalau menambah model GLB (T2.5)
- `GLTFLoader` **tidak ada** di `three.min.js` r128. Unduh `GLTFLoader.js` dari tag r128 repo three.js, simpan di `assets/`, muat dengan `<script>` biasa, dan catat di `API_GUARDRAILS.md`.
- Cek ukuran: satu prop ≤ 50 KB, satu karakter ≤ 200 KB. Kalau lebih, kompres/decimate dulu (Blender).
- Budget segitiga: prop ≤ 500, karakter ≤ 5.000, total terlihat di layar ≤ 100.000.
- Tanpa tekstur 4K. Kalau perlu tekstur: ≤ 1024 px, satu atlas per kelompok.
- Format: `.glb` (satu berkas, tanpa folder pendamping).
- Sisipkan lewat sistem yang sudah ada (mesh masuk ke `scene`, digabung ke petak kalau statis).

## 3. Yang dilarang
- Logo dan merek nyata (termasuk papan nama warung yang menyerupai merek asli).
- Wajah orang nyata.
- Aset rip dari game lain, atau "persis gaya" game tertentu.
- Aset tanpa sumber yang dicatat di `ASSET_LICENSES.md`.

## 4. Teks di dalam dunia
Papan nama dan tulisan dibuat manual dari geometri/kanvas, bukan AI image generator — hasil AI sering salah eja, dan salah eja di bahasa Indonesia langsung terlihat.

## 5. Atribusi peta (wajib)
Data peta berasal dari OpenStreetMap (ODbL) lewat Map2Model. Kredit "© OpenStreetMap contributors (ODbL), Map2Model" harus tetap ada di layar judul dan di `kredit.html`. Ini bukan sopan santun, ini syarat lisensi.

## 6. Kalau nanti ada audio
Generate sendiri (WebAudio) atau pakai CC0 dengan sumber dicatat. Jangan pakai potongan musik berhak cipta, sekecil apa pun.
