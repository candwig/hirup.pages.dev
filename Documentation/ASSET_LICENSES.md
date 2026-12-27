# Asset licenses

| Berkas / bagian | Sumber | Pembuat / alat | Lisensi | Komersial boleh | Tanggal |
|---|---|---|---|---|---|
| Data peta `PAGARSIH` (geometri jalan + bangunan) | openstreetmap.org, diekspor Map2Model | kontributor OSM; ekspor oleh Candra | **ODbL 1.0** — atribusi wajib; basis data turunan wajib dibagikan dengan lisensi sama | Ya, dengan syarat ODbL dipenuhi | 2026-12-25 |
| three.js r128 (`three.min.js`) | threejs.org / cdnjs | three.js authors | MIT | Ya | 2026-12-25 |
| Seluruh geometri bangunan, props, karakter, shader | dibuat di dalam `main.html` | Candra (+ bantuan AI) | milik proyek | Ya | 2026-12-25 |
| `assets/sampah-berserakan.glb` + `.blend` | dibuat di Blender 5.2 lewat `tools/blender-sampah.py` | Candra (+ bantuan AI) | milik proyek | Ya | 2026-12-27 |
| `assets/bangunan.js` (port generator bangunan) | diturunkan dari `assets/Bangunan/bandung_3d_building_generator.html` milik proyek | Candra (+ bantuan AI) | milik proyek | Ya | 2026-12-27 |
| `gerobak.zip` / `gerobak.glb` | **belum dicatat** | belum dicatat | belum diketahui | **jangan dipakai sebelum dicatat** | — |
| `map2model-*.3mf` | ekspor Map2Model dari data OSM | Map2Model | mengikuti ODbL data sumbernya | Ya, dengan syarat ODbL | 2026-12-25 |
| Font | font sistem (`system-ui`, `-apple-system`) | OS masing-masing | tidak didistribusikan | Ya | 2026-12-25 |
| Audio | belum ada | — | — | — | — |

## Catatan ODbL (ringkas, bukan nasihat hukum)
1. Atribusi "© OpenStreetMap contributors" wajib terlihat pemain, bukan hanya di komentar kode.
2. Kalau geometri peta dibagikan sebagai bagian dari basis data turunan, basis data itu jatuh di bawah ODbL (share-alike) kalau didistribusikan.
3. Kode game sendiri tidak otomatis jadi ODbL hanya karena memakai data OSM; yang terkena adalah datanya.
4. Sebelum monetisasi, baca ulang teks ODbL di openstreetmap.org/copyright dan, kalau perlu, tanya orang yang paham lisensi.

## Aturan
Setiap aset baru masuk tabel ini **sebelum** di-commit. Kalau sumbernya tidak jelas, aset tidak dipakai.
