# Economy design

## 1. Prinsip
Ekonomi harus terasa seperti hidup di kota Indonesia: upah kecil, kebutuhan harian mendesak, sewa mengejar. Semua angka ada di `GAME_BALANCE.md`; dokumen ini aturannya.

## 2. Mata uang
- Rupiah, disimpan sebagai integer (`Number` yang selalu bilangan bulat).
- Tidak ada float untuk uang. Pembagian hanya muncul di bonus mini-game, dan hasilnya dibulatkan ke bawah ke kelipatan 500 sebelum masuk dompet.
- Tampilan: `toLocaleString('id-ID')` dengan awalan `Rp`.

## 3. Satu pintu
`tx(s, masuk, kategori, jumlah, keterangan)` adalah **satu-satunya** fungsi yang mengubah `s.uang`.

Yang ditolak `tx()`:
- jumlah bukan integer, atau ≤ 0
- pengeluaran melebihi saldo
- (implisit) saldo akhir negatif

Kalau berhasil: saldo berubah **dan** tepat satu entri masuk `s.buku` (paling baru di depan, maksimal 100 entri). Kalau gagal: tidak ada yang berubah, dan pemanggil yang menampilkan pesan.

Tidak ada UI yang menulis `S.uang` langsung. `bayarHutang()` juga lewat `tx()`.

## 4. Kategori yang dipakai kode
| Arah | Kategori | Dipakai di |
|---|---|---|
| masuk | `Salary` | gaji shift |
| masuk | `GigIncome` | gig + bonus mini-game |
| keluar | `Food` | beli makanan/minuman |
| keluar | `Rent` | sewa mingguan, pelunasan hutang |

Rencana (belum dipakai, jangan dibuat): `BusinessRevenue`, `ItemSale`, `Refund`, `Transport`, `Fuel`, `Utilities`, `Maintenance`, `Healthcare`, `Purchase`, `Tax`, `BusinessCost`.

## 5. Ledger
- Maksimal 100 entri; entri tertua dibuang.
- UI hanya menampilkan 10 terbaru ("Riwayat uang" di HP).
- Setiap entri: `id`, `day`, `min`, `masuk` (boolean), `kat`, `n`, `ket`.
- `id` naik monoton per save (`nid`).

## 6. Alur uang yang ada
1. Gaji shift: 60.000 / 65.000, sekali per hari, harus selesai mini-game.
2. Gig: 10.000–30.000, jatah harian, biaya energi 10–25.
3. Bonus mini-game: ≤ 20% upah.
4. Keluar: makanan 4.000–25.000, sewa 140.000 tiap 7 hari.
5. Hutang sewa: tidak berbunga, tidak memblokir apa pun selain pelunasan di kontrakan.

## 7. Kesulitan dan pemulihan
Tidak ada jalan buntu:
- gig selalu tersedia selama energi > 0 (dan jatah harian belum habis);
- tidur memulihkan energi tanpa biaya;
- makanan termurah Rp4.000;
- sewa yang tidak terbayar menjadi hutang, bukan pengusiran.

Kalau saldo 0, energi 0, dan kenyang 0: pemain masih bisa tidur (tidur tidak butuh uang), lalu bangun dengan energi dan mengerjakan gig. Ini rantai pemulihan minimum yang harus selalu tetap benar — uji kalau `maju()` atau syarat gig diubah.

## 8. Model harga
Harga tetap per item di tabel `ITEM`. Tidak ada diskon, tidak ada harga dinamis, tidak ada inflasi.
Kalau nanti perlu modifikator (lokasi, jam, cuaca): hitung di integer, bulatkan ke 500, dan jangan pernah menyimpan hasil pecahan.

## 9. Usaha dan bank (rencana, jangan dibangun)
Urutan yang masuk akal: bank/hutang berbunga → gerobak (usaha pertama) → properti → inflasi. Masing-masing butuh desain sendiri, angka di `GAME_BALANCE.md`, task kecil, dan naik versi save.

## 10. Monetisasi
Tidak ada di MVP. Kalau nanti ada: premium membuka konten, bukan kebutuhan hidup; tidak ada iklan yang memberi uang gratis yang merusak ekonomi.
