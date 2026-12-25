# Brand guideline — Hirup

## 1. Dasar
- **Judul resmi:** Hirup: A Bandung Life Sim
- **Pendek:** Hirup
- **Tagline:** **Besok Masih Ada.**
- **Kategori:** life sim 3D orang ketiga, browser, satu pemain
- **Latar:** kota bergaya Bandung, fiktif, terinspirasi, bukan tiruan
- **Janji:** merasakan rutinitas kota yang padat, mahal, lucu, dan tidak bisa ditebak — tanpa kehilangan akal sehat.

## 2. Nada bicara
Bahasa Indonesia sehari-hari, observatif, agak sinis tapi sayang pada kotanya. Humor datang dari situasi: harga cabai, kabel semrawut, sewa yang datang terlalu cepat, warung yang tutup saat kita lapar.

**Lakukan**
- Bercanda soal sistem dan keadaan, bukan soal orang.
- Kalimat pendek. Satu ide per kalimat.
- Sebut hal kecil yang konkret: es teh, genteng bocor, galon, parkir di bahu jalan.

**Jangan**
- Menjadikan logat atau identitas Sunda sebagai bahan tertawaan.
- Lelucon kelas sosial atau menyasar kelompok rentan.
- Mengaku berafiliasi dengan Kota Bandung atau instansi apa pun.
- Nada iklan pariwisata ("jelajahi pesona..."). Ini life sim, bukan brosur.
- Kalimat pemasaran kosong: "pengalaman tak terlupakan", "revolusioner", "dive into".

## 3. Teks yang sudah ada di game (jangan diubah tanpa alasan)
- Layar judul: "Hirup", kredit peta, "Besok masih ada. Kamu ngontrak dekat perempatan Pagarsih-Jamika. Lamar kerja di warung, makan, bayar sewa Rp140.000 tiap 7 hari.", petunjuk kontrol.
- Toast: "Mulai lapar.", "Mulai capek.", "Shift hari ini beres.", "Mulai antara 08.00 sampai 16.00."
- Nama NPC dan kalimatnya: Bu Euis, Teh Rina, Mang Ujang, Dinda.

Kalau mengubah teks, pertahankan panjang dan nadanya: pendek, tidak menjelaskan hal yang sudah jelas, tidak memuji pemain.

## 4. Visual
- Low-poly, siluet jelas, proporsi agak dilebihkan.
- Palet hangat agak kusam: aspal gelap (`#2f3438`), kertas krem (`#f2eee3`), daun (`#3f7a52`), kuning lampu (`#f2a03d`), bata (`#b4533b`).
- Kekayaan visual dari tumpukan benda dan cahaya, bukan saturasi.
- Kontras: ruang pribadi (kamar sempit, hangat) vs jalan (padat, terang, berisik).

Warna UI sekarang mengikuti variabel CSS di `main.html`: `--ink`, `--paper`, `--leaf`, `--sun`, `--warn`. Jangan menambah warna baru tanpa alasan hierarki.

## 5. Tipografi
Font sistem sekarang (`system-ui`, `-apple-system`). Itu pilihan sadar: nol unduhan, tidak ada FOUT, tidak ada lisensi font. Kalau nanti ada display font untuk judul, satu keluarga saja, dan catat lisensinya di `ASSET_LICENSES.md`.

## 6. Identitas web
- Judul tab: `Hirup — Besok Masih Ada.`
- Ikon PWA: belum ada (W-13). Kalau dibuat: huruf "H" tebal di atas kertas krem, satu warna aksen, terbaca di 48 px.
- Kredit peta wajib di layar judul game dan di `kredit.html`.

## 7. Nama dan penulisan
- Sebutan pertama di dokumen resmi: **Hirup: A Bandung Life Sim**. Sesudahnya: **Hirup**.
- Jangan memakai "Bandung Life" sebagai nama produk.
- Jangan mengganti nama kunci `localStorage`, nama fungsi, atau nama berkas sebagai efek samping perubahan brand.

## 8. Daftar periksa brand
- [ ] Nama konsisten di semua permukaan yang dilihat pemain.
- [ ] Tagline persis "Besok Masih Ada." (titik tetap).
- [ ] Kredit ODbL terbaca sebelum pemain mulai.
- [ ] Tidak ada lelucon yang menyasar orang atau kelompok.
- [ ] Tidak ada klaim afiliasi dengan kota atau merek nyata.
- [ ] Teks baru tidak terdengar seperti brosur.
