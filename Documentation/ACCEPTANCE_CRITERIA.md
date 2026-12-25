# Acceptance criteria

Fitur tidak selesai karena kode ditulis. Harus ada bukti: `node tools/check.mjs` exit 0, atau pemilik mengonfirmasi di browser/HP.

## Umum
- Semua file yang disebut task ada, dan tidak ada file yang tidak diminta ikut berubah.
- `node tools/check.mjs` lolos.
- Tidak ada error baru di console browser saat memuat dan bermain 5 menit.
- Tidak ada nilai uang yang pecahan; tidak ada saldo negatif.

## Domain (diuji otomatis)
- `tx()` menolak jumlah 0, negatif, bukan integer, dan pengeluaran melebihi saldo.
- Transaksi berhasil = saldo berubah **dan** tepat satu entri ledger.
- Beli gagal (uang kurang / tas penuh) tidak mengubah saldo, tas, maupun ledger.
- Makan memotong tas satu, dan `kenyang`/`energi` tidak melewati 100.
- Waktu hanya maju lewat `maju()`; hasilnya sama untuk jumlah menit yang sama, berapa pun frame rate-nya.
- Sewa dipotong sekali pada hari 8, 15, 22 …; kalau saldo kurang, saldo tidak berubah dan hutang naik 140.000.
- Shift hanya bisa dimulai dalam jendela 08.00–16.00, energi ≥ 20, kenyang > 0, satu kali per hari.
- Gig menghormati jatah harian dan memotong energi sesuai tabel.
- Bonus mini-game ≤ 20% upah dan kelipatan 500.
- Tidak ada rantai yang membuat pemain buntu: saldo 0, kenyang 0, energi 0 → masih bisa tidur → bangun → ambil gig.

## Save (diuji otomatis + manual)
- Save v2 valid dipulihkan persis (uang, hari, menit, kenyang, energi, tas, hutang, ledger).
- Save rusak tidak dipakai; isinya diparkir di `hirup_save_rusak`; cadangan dipakai kalau ada.
- Save v1 dimigrasi tanpa kehilangan uang dan hari.
- Save tidak pernah dihapus atau ditimpa tanpa aksi pemilik.
- Reload halaman mengembalikan posisi pemain dan hari yang sama.

## Browser (manual, pemilik)
- Judul "Hirup" dan kredit peta terbaca sebelum mulai.
- Joystick kiri menggerakkan, joystick kanan (atau Q/E) memutar kamera, tombol oranye (atau F) berinteraksi.
- Tombol aksi hanya muncul saat dekat spot; tidak ada aksi dari jauh.
- HUD berubah warna saat kenyang/energi ≤ 20 dan saat sisa hari sewa ≤ 2 dengan saldo kurang.
- Modal membuka/menutup tanpa membuat pemain bisa bergerak di belakangnya.
- Portrait dan landscape sama-sama bisa dimainkan; tidak ada tombol tertutup home bar iOS.
- Tab tidak ikut ter-scroll saat menggeser joystick.

## Vertical slice (10 langkah, manual)
1. Buka halaman, pilih "Mulai baru".
2. Bangun di kamar kontrakan, hari 1 jam 07.00, saldo Rp2.000.000.
3. Keluar, jalan ke warung.
4. Beli nasi warteg, lihat saldo turun Rp15.000 dan kenyang naik.
5. Ambil gig cuci piring, selesaikan 5 ronde, terima upah.
6. Lamar kerja warung, mulai shift (kalau dalam jam), selesaikan, terima Rp60.000.
7. Tidur 8 jam: jam melompat, energi naik.
8. Majukan waktu sampai hari 8: sewa Rp140.000 terpotong (atau jadi hutang).
9. Reload halaman: "Lanjut hari N" muncul dan memulihkan semua di atas.
10. Selesaikan sesi tanpa error console.

## Kinerja
- Ada baris pengukuran nyata di `PROJECT_STATUS.md` (perangkat, profil, FPS).
- Tidak ada klaim "jalan di HP 2 GB" tanpa baris itu.
- Tidak ada frame macet > 0.5 detik saat berjalan atau membuka menu di perangkat minimum.

## Situs (setelah T1.2–T1.4)
- `index.html` punya satu tombol "Main" yang membuka `main.html`.
- `kredit.html` menyebut ODbL peta, lisensi three.js, sumber `gerobak.glb`, dan pernyataan privasi yang benar.
- Devlog minimal satu tulisan, tertaut dua arah dengan halaman depan.
- Halaman situs tidak memuat three.js dan tidak memuat canvas.
