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
| LOD | shader petak statis dan papan nama (lihat bagian 3); fog 45–115 |
| NPC | 4 berjadwal + pejalan ambien yang didaur ulang lewat `lahir()` |

Yang **belum** ada: deteksi perangkat otomatis (profil dipilih manual), knob jumlah NPC dan kepadatan kendaraan.

## 3. Profil kualitas (T2.1, sudah ada di kode)
| Profil | DPR maks | Bayangan | Genangan + pantulan |
|---|---|---|---|
| `rendah` | 1.0 | mati | mati (genangan disembunyikan, bukan dibiarkan hitam) |
| `sedang` (default) | 1.5 | PCF | nyala |
| `tinggi` | 2.0 | PCF | nyala |

Cara ganti: layar judul → tombol "Kualitas: sedang (tap untuk ganti)". Tersimpan di `localStorage` kunci `hirup_kualitas` (terpisah dari save). Dengan `?fps=1`, chip HUD menampilkan `NN fps · sedang · 1.5x`.

**Profil pertama otomatis** (`profilAwal`): kalau `hirup_kualitas` belum ada, HP layar kecil (≤ 560 CSS px) dengan DPR ≥ 2 dan pointer kasar dapat `rendah`; selain itu `sedang`. Aturan ini dari pengukuran iPhone 11 di bawah, bukan tebakan.

**Hasil ukur iPhone 11 / Safari (25 Des 2026, `?fps=1`)**
| Profil | DPR | fps |
|---|---|---|
| `rendah` | 1.0 | **60–61** (mentok vsync) |
| `sedang` | 1.5 | **41** |
| `tinggi` | 2.0 | **31–35** |

Bacaan: biaya naik hampir sebanding jumlah piksel (1.5→2.0 area +78%, fps −25%; 1.5→1.0 area −56%, fps +46%). Jadi di perangkat ini yang membatasi adalah fill rate, bukan jumlah draw call. Kalau suatu saat profil `rendah` tidak lagi menyentuh 60 di HP kelas bawah, tuas berikutnya tetap piksel (DPR < 1.0), bukan memangkas NPC.

Belum masuk profil (knob masih perlu dibuktikan tidak merusak tampilan): jumlah NPC ambien, kepadatan kendaraan, kabut volumetrik (`KABUT_ON` sudah mati permanen). Angka di tabel "rencana" sebelumnya tidak dipakai — jangan ditulis seolah sudah ada.

Aturan: mengurangi kepadatan tampilan boleh, mengubah aturan main (uang, waktu, peluang) tidak boleh.

### Optimasi lag HP (2 Jan 2027)
| Knob | Isi |
|---|---|
| LOD shader (`LOD_SHADER`) | `rendah`: semua petak statis memakai shader ringan. `sedang`: petak > 26 unit. `tinggi`: > 48 |
| Resolusi dinamis (`skalaBaru`) | rata-rata frame > 28 ms → skala × 0.85 (min `SKALA_MIN`); < 18 ms → naik lagi. Matikan untuk uji: `?mati=skala` |
| LOD papan nama | > 42 unit tidak digambar |
| Shader penuh | noise 3D diganti tekstur, normal satu sampel |

Diukur di emulator perender perangkat lunak (bukan HP asli; hanya sahih sebagai perbandingan), viewport 390×844:

| Profil | Sebelum | Sesudah | + resolusi dinamis |
|---|---|---|---|
| `rendah` | 134–184 ms | 66–89 ms | 41 ms (skala .7) |
| `sedang` | 458–568 ms | 441–536 ms | 208 ms (DPR .98) |

Draw call 45–160 dan segitiga 55k–195k tidak berubah: yang mahal piksel, bukan geometri. Frustum culling sudah ada (bawaan three.js + `cullStatis`). Belum diukur di HP asli.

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
