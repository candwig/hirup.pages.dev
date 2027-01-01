# Game balance

Satu-satunya sumber angka gameplay. Semua nilai di bawah **disalin dari `main.html`** (blok `/*DOMAIN*/` baris 45–73 dan fungsi terkait), bukan dari pak Unity lama. Kalau kode berubah, dokumen ini yang menyesuaikan diri, bukan sebaliknya.

## Waktu
- 1 detik nyata = 1 menit game. Game baru: hari 1, 07.00 (`min=420`).
- Waktu berhenti saat modal/menu terbuka (`paused`). Tidak ada progres saat tab ditutup.
- Rollover hari pada `min >= 1440`.

## Kenyang dan energi (0–100; 100 = penuh)
| Aturan | Nilai |
|---|---|
| Awal | kenyang 80, energi 100 |
| Kenyang saat bangun | −1 per 15 menit game |
| Kenyang saat tidur | −1 per 30 menit game |
| Energi saat bangun | −1 per 12 menit game |
| Energi saat tidur | +1 per 4.8 menit game (8 jam ≈ +100) |
| Peringatan | kenyang ≤ 20, energi ≤ 20 (chip HUD merah + toast sekali) |
| Kecepatan jalan | 3.0 m/s |
| Kenyang ≤ 20 | kecepatan ×0.8 |
| Kenyang 0 atau energi 0 | kecepatan ×0.6 |
| Energi ≤ 20 | **tidak** memperlambat; hanya peringatan + syarat shift |

Decay memakai akumulator integer (`hAcc`, `eAcc`, `sAcc`) di `maju()`; tidak bergantung frame rate. Tidur dipilih 1–10 jam.

## Uang
- Saldo awal: **Rp50.000** (sengaja tipis: harus cari kerja sebelum sewa hari 8).
- Semua nilai integer rupiah. Tidak ada pecahan, tidak ada float untuk uang.

| id | Nama | Harga | Kenyang | Energi |
|---|---|---|---|---|
| food_nasi_warteg | Nasi warteg | 15.000 | +40 | 0 |
| food_mie_instan | Mie rebus | 8.000 | +20 | 0 |
| drink_es_teh | Es teh | 4.000 | +5 | 0 |
| snack_es_krim | Es krim | 8.000 | +8 | +5 |
| drink_boba | Boba | 16.000 | +15 | +10 |
| snack_cimol | Cimol | 8.000 | +18 | 0 |
| snack_martabak | Martabak | 25.000 | +55 | 0 |

Tas maksimal **10 item** (semua jenis dijumlah). Beli = bayar dulu, lalu pilih makan sekarang atau simpan di tas. Makan dari tas lewat HP.

## Pekerjaan (shift, maksimal 1 per hari)
| id | Nama | Upah | Lama | Syarat |
|---|---|---|---|---|
| warung | Jaga warung | 60.000 | 240 menit | sudah melamar, mulai 08.00–16.00, energi ≥ 20, kenyang > 0 |
| barista | Barista | 65.000 | 240 menit | sama |

Selesai: upah masuk, energi −10 **ditambah** decay selama shift (240 menit = −20) → total −30. Berhenti di tengah: tanpa upah, waktu yang sudah lewat tetap lewat, energi yang sudah terpakai tetap hilang.

## Gig harian (bisa berkali-kali, ada jatah)
| id | Nama | Upah | Lama | Energi eksplisit | Total energi (dengan decay) | Jatah/hari |
|---|---|---|---|---|---|---|
| galon | Angkat galon | 10.000 | 60 menit | −10 | −15 | 3 |
| cuci | Cuci piring | 12.000 | 60 menit | −10 | −15 | 2 |
| cetak | Lipat brosur | 25.000 | 120 menit | −20 | −30 | 1 |
| lapak | Jaga lapak | 30.000 | 120 menit | −25 | −35 | 1 (pasar malam, ≥ 17.00) |

Syarat: energi > 0 dan jatah hari itu belum habis. Kolom "total" = biaya eksplisit + decay 1 per 12 menit; itu yang dirasakan pemain.

## Mini-game
- 5 ronde per shift/gig (`RONDE=5`); waktu game hanya maju saat satu ronde selesai.
- Bonus: `floor(upah × 0.2 × benar / 5 / 500) × 500` → maksimal 20% upah, kelipatan Rp500.

## Aktivitas jalanan (25 Des 2026)
| Aktivitas | Aturan | Angka |
|---|---|---|
| **Kurir / antar paket** | Ambil di satu spot, antar ke spot **terjauh** (min. 12 m). Satu paket aktif pada satu waktu. Batas waktu = `jarak/3 × 2,2 + 40` menit game | Upah `max(3000, bulat500(jarak × 700))`; telat dibayar **separuh** (bulat 500) |
| **Botol** | 12 titik di pinggir jalan + 3 di sekitar kontrakan; bisa dipungut sekali per hari (pulih saat ganti hari) | Rp1.500/botol, maksimal **20** botol dibawa; tukar di halte |
| **Titipan NPC** | Satu titipan aktif. NPC minta 1 barang; bayaran saat barang diserahkan (diambil dari tas) | Bu Euis mie instan Rp6.000 · Teh Rina es teh Rp4.000 · Mang Ujang cimol Rp5.000 · Dinda es krim Rp6.000 |
| **Antar ke alamat** | Ambil di warteg, antar ke 1 dari 14 alamat. Jatah 5/hari, 3 energi, satu kiriman aktif (slot sama dengan kurir). Batas waktu = kurir | `bulat500(6000 + jarak × 150)`; telat separuh |
| **Titip-beli tetangga** | 4 tetangga dekat kontrakan minta jajanan gang (dibeli dengan uang sendiri) | Ceu Entin surabi Rp11.000 · Pak Dadang cuanki Rp18.000 · Bi Iyam cireng Rp9.000 · Aki Oman bandros Rp10.000 |
| **Jajanan gang** | 5 gerobak tersembunyi (harga, kenyang) | Cuanki 12.000/28 · Surabi 6.000/15 · Batagor 10.000/22 · Bandros 5.000/12 · Cireng 5.000/10 |
| **Foto sudut Bandung** | 8 titik, sekali per titik | Rp5.000/foto; album lengkap +Rp50.000 |
| **Dompet jatuh** | Muncul tiap 150–300 menit game bila tidak ada dompet aktif | Ambil: +Rp40.000; kembalikan: +Rp15.000 |
| **Lapak dadakan** | Muncul di 1 dari 4 titik, pindah tiap hari (`day % 4`); menjual 2 barang bergilir | Harga **80%** dari tabel `ITEM`, dibulatkan ke 500, minimal Rp500 |

## Pedagang kaki lima
| Pedagang | Jam | Menu (harga / kenyang) |
|---|---|---|
| Bubur ayam | 05.00–15.00 | Bubur 12.000/30 |
| Gorengan | 06.00–17.00 | Gorengan 5.000/10 |
| Cakwe odading | 06.00–16.00 | Cakwe 5.000/10 · Odading 3.000/8 |
| Cuanki | 09.00–17.30 | Cuanki 12.000/28 |
| Baso | 10.00–18.00 | Baso 15.000/35 |
| Pecel lele | 16.00–23.00 | Pecel lele 18.000/48 · Nasi goreng 15.000/42 |
| Sate | 16.00–23.00 | Sate 20.000/42 |
| Nasi goreng | 17.00–23.30 | Nasi goreng 15.000/42 |

## Ambience (tidak memengaruhi ekonomi)
| Hal | Angka |
|---|---|
| Balon percakapan warga | 15 kalimat, muncul hanya saat warga berhenti, tampil 3,5 detik |
| Pedagang bakso keliling | 1,05 m/s, memutari Pagarsih (x −100…100), teriak tiap 16 detik selama 4,2 detik |
| Keramaian | warga jalanan 3–26 orang menurut jam (sudah ada); 4 pengunjung pasar malam hanya 17.00–22.00 |

Catatan: ambience **tidak boleh** menyentuh uang, waktu, atau kebutuhan. Kalau suatu saat memberi efek (misal bakso bisa dibeli), itu masuk `GAME_BALANCE` sebagai ekonomi, bukan di sini.

## Perabot kamar
Kamar awal kosong. Beli lewat menu tempat tidur.

| Barang | Harga | Efek |
|---|---|---|
| Poster & kalender | 20.000 | senang +5 |
| Tanaman pot | 25.000 | senang +5 |
| Rak sepatu | 35.000 | senang +3 |
| Gorden | 50.000 | senang +5 |
| Karpet & bantal | 60.000 | senang +8 |
| Nakas & lampu | 80.000 | senang +5 |
| Kipas angin | 120.000 | senang +5 tiap tidur |
| Kasur & dipan | 250.000 | tidur +1 energi per 4 menit (dari 4,8) |
| Dapur kecil | 350.000 | Masak nasi Rp4.000, kenyang +25, 2x/hari |
| TV & meja | 400.000 | membuka Nonton TV |
| Laptop & meja | 1.500.000 | membuka Main game |

## Kalender
7 hari = 1 minggu (Senin–Minggu), 4 minggu = 1 bulan, 6 bulan = 1 tahun (168 hari): Janbruari, Maril, Meni, Julgus, Septober, Novsember. Hari 1 = Senin 1 Janbruari. Sewa jatuh tiap Senin. Diturunkan dari `day`, tidak disimpan di save.

## Sewa
- Rp140.000 dipotong pada 00:00 hari **8**, lalu tiap 7 hari (15, 22, 29, …).
- Saldo kurang: tidak ada potongan, `hutang += 140.000`, peringatan muncul.
- Hutang dilunasi penuh di kontrakan kalau saldo cukup. Tidak ada pengusiran.

## Pergerakan & dunia
- Jalan 3.0 m/s. Tanpa sprint.
- Batas peta: x −110…113, z −119…113.
- NPC berjalan 1.2 m/s, teleport ke titik jadwal kalau terpisah > 14 m.
- Lampu lalu lintas: siklus 18 detik (utara hijau 0–8, timur hijau 9–17).

## Cek kewajaran
Makan ±Rp30.000/hari, sewa ±Rp20.000/hari, satu shift Rp60.000. Surplus tipis: melewatkan kerja dua hari sudah terasa. Gig menutup kebutuhan mendesak, bukan membuat kaya: keempat gig masing-masing sekali = Rp77.000 untuk 360 menit game dan ±95 energi (65 eksplisit + 30 decay) — seharian penuh, dan besok jatahnya baru pulih.

Catatan angka: kolom "total energi" di tabel gig dan shift adalah yang diuji di `tools/check.mjs` (tes "biaya energi gig salah" memakai `GIG[id][3] + GIG[id][2]/12`). Kalau salah satu durasi berubah, total itu ikut berubah — jangan menulis ulang tabel tanpa mengubah kode.

## Selisih dengan pak Unity lama (jangan disalin balik)
| Hal | Pak lama | Kode sekarang |
|---|---|---|
| Item | 3 | 7 |
| Pekerjaan | 1 | 2 |
| Gig | 1 | 4 |
| Tas | tidak ada | 10 item |
| Mini-game | tidak ada | 5 ronde, bonus ≤ 20% |
| Tidur | 1–10 jam | 1–10 jam (sama) |
| Sewa | hari 8, tiap 7 hari | sama |

## Prolog (malam pertama)
- Mulai 18.40, kenyang 30, energi 55. Jam berjalan berhenti di 22.00.
- Menit per langkah: kenalan 10, periksa kamar 10, warteg 5, beli 5, makan 15, kasur 15, kabari rumah 10.
- Selesai: tidur sampai 07.00 hari 2.
