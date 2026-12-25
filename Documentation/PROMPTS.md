# Prompt siap tempel (Hermes)

## Cek awal (sekali, sesi pertama)
```
Baca AGENTS.md dan Documentation/PROJECT_STATUS.md. Jangan ubah file apa pun.
Laporkan: (1) 5 aturan terpenting, (2) ukuran main.html dan jumlah barisnya,
(3) daftar kunci localStorage yang dipakai kode, (4) task pertama yang belum selesai.
Kalau ada file yang tidak bisa dibaca, katakan.
```

## Kerjakan task
```
Kerjakan task T_._ dari Documentation/TASKS.md. Hanya task itu.
Sebelum menulis kode: tampilkan rencana singkat dan daftar file. Tunggu "lanjut".
Setelah selesai: jalankan node tools/check.mjs dan laporkan sesuai format AGENTS.md.
```

## Ada bug
```
Gejala: <apa yang terjadi>. Cara mengulang: <langkah>.
Cari penyebabnya dengan membaca bagian file yang terkait, bukan menebak.
Jelaskan penyebab dulu, baru perbaiki. Perbaikan sekecil mungkin. Jangan refactor.
Jalankan node tools/check.mjs lagi.
```

## Audit (sesi BARU, setelah tiap sprint)
```
Jangan ubah file. Periksa semua task Sprint _ terhadap acceptance di TASKS.md.
Untuk tiap poin: LOLOS / GAGAL / TIDAK BISA DICEK, dengan bukti file:baris atau output.
Cari juga API three.js yang tidak ada di r128 dan angka di GAME_BALANCE.md yang
tidak sama dengan konstanta di main.html.
```

## Audit di browser (kalau bisa buka browser)
```
Buka main.html lewat http://localhost:8080. Jangan ubah file.
Laporkan: error di console, FPS kasar, apakah HUD, joystick, tombol aksi, dan modal
bekerja; ukuran canvas; jumlah draw call kalau bisa dibaca.
```

## Kalau agent mulai ngawur
Tutup sesi. `git status`, `git diff`. Buang hanya perubahan yang kamu pahami. Mulai sesi baru.
