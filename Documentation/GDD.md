# Game Design Document — Hirup: A Bandung Life Sim (web)

**Versi:** 2.0 (web)
**Status:** mendeskripsikan prototipe yang ada, bukan cita-cita
**Genre:** life sim orang ketiga + survival ringan + manajemen uang
**Platform:** browser — desktop dan HP, dipasang sebagai PWA opsional
**Mode:** satu pemain, offline setelah dimuat

## 1. Konsep
Pemain mulai sebagai perantau yang ngontrak satu kamar dekat perempatan Pagarsih–Jamika, Bandung. Uang terbatas, tidak punya kendaraan, belum punya kerja tetap. Yang harus dikelola: waktu, uang, kenyang, energi. Kota tidak menunggu: sewa jatuh tempo, warung tutup, pasar malam baru buka jam 17.00.

**Janji desain:** kebebasan memilih, konsekuensi yang jelas, dan tidak ada jalan buntu.

## 2. Pilar
1. **Hidup yang bebas** — pindah kerja, ambil gig, atur jam tidur, pilih mau hemat atau nekat.
2. **Kota yang hidup** — NPC punya jadwal harian, lalu lintas punya lampu, genangan memantulkan lampu.
3. **Survival ekonomi** — pemasukan dan pengeluaran saling kejar; waktu dan tenaga punya harga.
4. **Kekacauan urban** — harga naik, antrean, hujan, macet: ganggu, bukan menghukum tanpa alasan.
5. **Cerita yang muncul sendiri** — dari sistem, bukan dari misi berskrip.

## 3. Loop inti
1. Cek HUD: hari, jam, saldo, kenyang, energi, sisa hari sebelum sewa.
2. Jalan ke spot: warung, minimarket, miksu, percetakan, pasar malam, kontrakan.
3. Beli makan / ambil shift / ambil gig. Waktu maju, kenyang dan energi berubah, uang masuk atau keluar.
4. Tidur untuk memulihkan energi; waktu tidur memilih 1–10 jam.
5. Sewa Rp140.000 jatuh tiap 7 hari. Kalau tidak cukup: jadi hutang, bukan pengusiran.
6. Ulang dengan pilihan yang makin sadar.

## 4. Fantasi pemain
Menjadi orang biasa di kota yang mahal, yang tetap bisa menikmati hal kecil: nasi warteg hangat, es teh, cimol di pasar malam, dan tidur yang tenang karena besok masih ada.

## 5. Ruang lingkup MVP (terkunci — ini yang sudah ada di `main.html`)
- Kenyang dan energi (0–100), decay berbasis menit game.
- Uang integer rupiah, satu pintu transaksi, ledger 100 entri.
- 7 item makanan/minuman, tas maksimal 10 item, makan lewat HP atau langsung saat beli.
- 2 pekerjaan shift (jaga warung, barista), maksimal 1 shift per hari, syarat jam dan energi.
- 4 gig harian (angkat galon, cuci piring, lipat brosur, jaga lapak) dengan jatah per hari.
- Mini-game 5 ronde per shift/gig, bonus maksimal 20% upah, berhenti di tengah = tanpa upah.
- Sewa Rp140.000 mulai hari 8, lalu tiap 7 hari; hutang kalau saldo kurang; pelunasan di kontrakan.
- Tidur 1–10 jam, memulihkan energi.
- Save otomatis di `localStorage` + cadangan + migrasi dari versi lama.
- HUD: hari, jam, saldo, kenyang, energi, hutang, hitung mundur sewa.

**Tidak ada di MVP:** kematian, pengusiran, bank, bunga, usaha, properti, kendaraan milik sendiri, NPC yang bisa diajak transaksi, cuaca hujan, distrik kedua, monetisasi.

## 6. Kebutuhan (needs)
MVP: kenyang, energi. Angka di `GAME_BALANCE.md`.
Ditunda dan belum dirancang angkanya: kebersihan, kesehatan, stres, suasana hati.

Aturan: penalti harus terbaca (HUD berubah warna, ada toast) dan selalu bisa dipulihkan. Tidak ada penalti yang tidak bisa dilihat pemain.

## 7. Kerja dan usaha
Ada: warung (shift + gig cuci), minimarket (gig galon), percetakan (gig brosur), pasar malam (gig lapak, hanya buka ≥17.00), barista (shift).
Rencana, belum dirancang: kurir, montir, pemilik warung, kontrakan, laundry.

## 8. Dunia
Satu distrik: Pagarsih, dibangun dari data peta OpenStreetMap lewat Map2Model. Lihat `WORLD_DESIGN.md`.
Nama distrik lain (Pasar Baru, Dipati Ukur, Braga, Gedebage) baru muncul sebagai tujuan "segera" di halte bus — jangan dianggap ada.

## 9. Sistem urban
Ada sekarang: siklus siang–malam (matahari bergerak, warna langit, lampu jalan menyala), lampu lalu lintas 18 detik, genangan yang memantulkan cahaya, NPC 4 orang dengan jadwal + pejalan ambien.
Rencana: hujan, banjir setempat, listrik mati, parkir liar, perbaikan jalan. Setiap peristiwa harus punya sebab, wilayah, akibat, dan jalan keluar.

## 10. Kesulitan dan keadilan
Sulit, bukan menghukum. Jalan pulih: gig apa saja (jatah harian), tidur lebih lama, makan murah, menunda sewa jadi hutang.
Tidak ada pengusiran, tidak ada kematian, tidak ada game over (W-11).

## 11. Arah visual
Low-poly stylized, warna hangat agak kusam: aspal gelap, genteng merah bata, plester krem, lampu kuning. Detail datang dari tumpukan benda (tiang, kabel, jemuran, gerobak, motor), bukan dari tekstur resolusi tinggi. Tanpa tekstur gambar sama sekali — semua geometri + shader.
Sudut kamera orang ketiga agak tinggi, sehingga gang sempit terasa padat.

## 12. UX browser
- Joystick kiri untuk gerak, joystick kanan (atau Q/E) untuk kamera, tombol oranye (atau F) untuk aksi.
- WASD untuk keyboard.
- Satu modal untuk semua menu; dunia berhenti saat modal terbuka.
- HUD berupa chip di atas; angka memakai format `id-ID`.
- Semua target sentuh ≥ 44 px.

## 13. Monetisasi
Ditunda (W-06, W-14). Kalau nanti ada: premium untuk konten tambahan, bukan untuk kebutuhan hidup dasar. Tidak ada iklan yang merusak ekonomi.

## 14. Non-tujuan
Multiplayer, open world mulus, ekonomi online, cloud save, simulasi lalu lintas penuh, simulasi hidup NPC penuh, semua distrik sekaligus, toko aplikasi.
