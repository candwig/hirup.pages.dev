# Web performance

Menggantikan `ANDROID_LOW_END_PERFORMANCE.md` dari pak Unity. Targetnya browser, bukan APK. Tidak ada klaim yang boleh dipakai tanpa pengukuran.

## 1. Target perangkat
| Tingkat | Perangkat | Target | Profil |
|---|---|---|---|
| Minimum | Android 2 GB, Chrome | 25–30 FPS, dunia tetap bisa dimainkan | Low |
| Disarankan | Android 4 GB / iPhone 2 generasi ke belakang | 30 FPS stabil | Medium |
| Tinggi | Laptop/PC, iPad | 60 FPS kalau GPU kuat | High |

Tidak ada angka "RAM aman" universal. Batas memori tab berbeda per browser; Safari iOS paling ketat (±300 MB untuk satu tab sebelum dibuang).

## 2. Yang sudah ada di kode (jangan diklaim lebih dari ini)
| Knob | Nilai sekarang |
|---|---|
| `devicePixelRatio` | dibatasi `1.5` (baris 85) |
| Anti-alias | aktif |
| `powerPreference` | `'low-power'` |
| Bayangan | `PCFShadowMap`, `sun.castShadow`, `autoUpdate` dimatikan saat tidak perlu |
| Kabut volumetrik | `KABUT_ON = false` (kode ada, mati) |
| Geometri statis | digabung per petak 28 unit → 1–2 draw call/petak |
| Pantulan genangan | pass kamera terbalik tiap frame |
| LOD | tidak ada; jarak pandang kamera 160 unit, fog 45–115 |
| NPC | 4 berjadwal + pejalan ambien yang didaur ulang lewat `lahir()` |

Yang **belum** ada: profil kualitas, deteksi perangkat, tombol mematikan efek, pengukuran FPS di layar.

## 3. Profil yang harus dibuat (T2.1)
| Knob | Low | Medium | High |
|---|---|---|---|
| DPR maks | 1.0 | 1.5 | 2.0 |
| Pantulan genangan | mati | 1 pass / 2 frame | tiap frame |
| Kabut volumetrik | mati | mati | nyala |
| Bayangan | mati | PCF | PCF + radius |
| NPC ambien | 0–4 | 8 | 16 |
| Kendaraan | 0.4× | 1× | 1.2× |

Aturan: mengurangi kepadatan tampilan boleh, mengubah aturan main (uang, waktu, peluang) tidak boleh.

## 4. Cara mengukur
1. **Di HP, tanpa DevTools:** buka `https://hirup-games.dwigunacandra7.workers.dev/main?fps=1`. Muncul chip tambahan di HUD: `NN fps · 1.5x` (fps rata-rata 0.5 detik terakhir, dan DPR yang benar-benar dipakai). Main 2–3 menit: jalan, buka warung, satu mini-game, lalu baca angka paling sering muncul, bukan angka paling bagus.
2. Di desktop: Chrome DevTools → Performance → rekam 20 detik bermain.
3. Catat: FPS rata-rata, frame time p95, memori (Performance monitor), jumlah draw call (`renderer.info.render.calls`).
4. HP Android: Chrome remote debugging (`chrome://inspect`), atau `chrome://gpu` untuk memastikan WebGL dipercepat, bukan SwiftShader.
5. iPhone: tidak ada DevTools tanpa Mac. Pakai chip `?fps=1` + perhatikan apakah Safari memuat ulang halaman sendiri (tanda memori habis).

## 5. Kriteria diterima
### Minimum (Android 2 GB, Chrome)
- Game terbuka dan bisa dimainkan pada profil Low.
- Rata-rata 25–30 FPS; tidak ada macet > 0.5 detik saat berjalan atau membuka menu.
- Tidak ada tab yang mati sendiri selama 15 menit bermain.
- Save tetap benar setelah reload.

### Disarankan
- 30 FPS stabil di profil Medium.
- Tidak ada regresi dari build yang sebelumnya diterima.

### Wajib dicatat untuk setiap perangkat
Model, RAM, OS, browser + versi, profil, FPS rata-rata, frame time p95, memori puncak, lama uji, catatan (panas, throttle).

## 6. Jebakan khusus web
- Laptop dengan GPU terintegrasi sering lebih lambat dari HP kelas menengah; ukur keduanya.
- `devicePixelRatio` 3 di HP membuat 9× piksel; tanpa batas, refleksi + shader = 10 FPS.
- Tab yang tidak aktif menghentikan `requestAnimationFrame`; itu bukan bug.
- `<canvas>` dengan ukuran CSS berubah tanpa `resize()` → gambar kabur atau hitungan FPS salah.
- Setelah PWA dipasang, service worker bisa menyajikan versi lama; naikkan versi cache setiap deploy.

## 7. Aturan untuk agent
- Jangan menulis "jalan di HP kentang" tanpa baris tabel di `PROJECT_STATUS.md`.
- Setiap efek baru harus punya knob on/off yang bisa dipakai profil Low.
- Setiap perubahan yang menyentuh shader/geometri: ukur ulang, jangan mengandalkan perasaan.
