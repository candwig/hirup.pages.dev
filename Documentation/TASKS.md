# Tasks

Aturan: urut dari atas, satu task per sesi. `[H]` = dikerjakan pemilik sendiri.
Centang hanya kalau semua baris acceptance terpenuhi.
"Tes" = `node tools/check.mjs` exit 0.

## Sprint 0 — pondasi
- [ ] **T0.1 [H]** `git init`, `.gitignore` (abaikan `node_modules`, `.DS_Store`, `Thumbs.db`), commit awal.
  Accept: `git log --oneline` ada 1 commit; `git status` bersih.
- [x] **T0.2** Tulis pak dokumen (21 file) sesuai `PLAN.md`.
  Accept: semua file di peta dokumen ada; `README.md` menyebut cara jalan dan cara tes.
- [x] **T0.3** `Hirup.html` → `main.html` (menyiapkan `index.html` untuk halaman depan).
  Accept: `main.html` ada, 630 baris, judul layar tetap "Hirup".
- [x] **T0.4** `tools/check.mjs`: potong blok `/*DOMAIN*/ … /*END*/` dari `main.html`, uji tanpa menyalin kode.
  Accept: tes untuk — `tx()` tolak 0/negatif/bukan-integer/saldo kurang; beli gagal tidak mengubah apa pun; `pakai()` clamp 100; sewa hari 8 dipotong sekali; saldo kurang jadi hutang; `selesaiGig()` hormati jatah harian; `sah()` tolak data rusak; `migrasi()` v1 → v2. Exit 0.

## Sprint 1 — bisa dibuka orang
**Status 25 Des 2026:** T1.1–T1.4 dan T1.6 selesai dan dikonfirmasi pemilik tampil di browser. T1.5 (PWA) sudah ditulis, acceptance `[H]` masih terbuka. T1.7 deploy: repo GitHub `candwig/hirup.pages.dev` masih kosong — `hirup.pages.dev` membalas 404.
- [x] **T1.1** Vendor three r128: unduh `three.min.js` ke `assets/`, ganti `<script src=cdnjs…>`.
  Accept: `grep -c cdnjs main.html` = 0; game tetap tampil [H].
- [x] **T1.2** `index.html` halaman depan: judul, tagline, satu tombol "Main" ke `main.html`, kredit peta, tautan devlog + kredit.
  Accept: [H] terbuka di HP, tombol bekerja, ukuran teks terbaca tanpa zoom.
- [x] **T1.3** Devlog: `devlog/index.html` (daftar) + satu tulisan pembuka `devlog/2026-12-kenapa-cuma-satu-file.html`.
  Accept: [H] dua halaman saling tertaut; tanpa JavaScript.
- [x] **T1.4** Halaman `kredit.html`: lisensi ODbL peta, three.js MIT, sumber `gerobak.glb`, pernyataan privasi (tanpa analytics, tanpa cookie, save hanya di perangkat).
  Accept: [H] semua klaim di halaman itu benar dibanding kode.
- [x] **T1.5** PWA: `manifest.json` (`start_url: /main.html`), ikon 192/512, service worker cache `main.html`, `assets/three.min.js`, ikon.
  Accept: [H] "Add to Home Screen" di Chrome HP; setelah mode pesawat, game tetap terbuka. **Dikonfirmasi pemilik 25 Des: jalan saat mode pesawat.**
- [x] **T1.6** Kredit peta tetap di layar judul game (`main.html`, fungsi `intro()`), dan ada di `kredit.html`.
  Accept: kredit terbaca sebelum pemain mulai; [H] terlihat di HP.
- [x] **T1.7 [H]** Deploy → **https://hirup-games.dwigunacandra7.workers.dev/** (Worker `hirup-games`, static assets).
  Accept: URL tercatat di `PROJECT_STATUS.md`; game jalan di URL itu. Terverifikasi 25 Des: `/` 200, `/main` 200 (193.505 byte), `manifest.json`/`sw.js`/`assets/*` 200 dengan MIME benar. Deploy sekarang: `npx wrangler deploy`.

- [x] **T1.8** Workers Builds terhubung: repo `candwig/hirup.pages.dev`, branch `main`, build command kosong.
  Accept: commit baru ke `main` langsung tampil di situs. Terverifikasi 25 Des: push `0158fe1` → check-run "Workers Builds: hirup-games" `in_progress` → `success` dalam 15 detik, `rel="canonical"` muncul di situs 45 detik setelah push.

## Sprint 2 — kualitas web
- [x] **T2.1** Profil kualitas: `rendah` [1.0, tanpa bayangan, tanpa genangan], `sedang` [1.5, PCF, genangan], `tinggi` [2.0, PCF, genangan]. Tombol di layar judul + tersimpan di `hirup_kualitas`; profil pertama dipilih otomatis (`profilAwal`) untuk HP layar kecil ber-DPR ≥ 2.
  Accept: tes fungsi pemilihan profil + `profilAwal` ✓ (37 tes). [H] ✓ diukur pemilik di iPhone 11: rendah 60–61, sedang 41, tinggi 31–35; tidak ada laporan tampilan rusak.
- [ ] **T2.2 [H]** Ukur FPS di iPhone 11 (Safari) + 1 laptop.
  Cara: buka `https://hirup-games.dwigunacandra7.workers.dev/main?fps=1`, main 2–3 menit (jalan, warung, satu mini-game), baca angka yang paling sering muncul.
  Accept: baris tabel di `PROJECT_STATUS.md` berisi model, RAM, browser, profil, FPS rata-rata, catatan.
- [x] **T2.3** iOS Safari: `100dvh` (bukan `100vh`), safe-area sudah dipakai — cek joystick tidak ketutup home bar; cegah zoom/gesture saat menyentuh joystick (`touch-action`).
  Accept: [H] di iPhone/iPad: joystick dan tombol aksi bisa dipakai, halaman tidak ikut scroll. **Dikonfirmasi pemilik 25 Des.**
- [ ] **T2.4** Audio minimal (ambience + klik tombol), dibuat dengan WebAudio, di-unlock saat sentuhan pertama.
  Accept: [H] suara muncul setelah tap pertama di iOS; tombol mute tersimpan.
- [ ] **T2.5** `gerobak.glb` masuk dunia lewat `GLTFLoader` r128, **atau** asetnya dihapus dari folder.
  Accept: salah satu — [H] gerobak terlihat di dekat warung; atau berkas tidak ada lagi dan `ASSET_LICENSES.md` diperbarui.

## Sprint 2b — aktivitas jalanan (25 Des 2026)
- [x] **T2.6** Kurir: antar paket ke spot terjauh, upah ikut jarak, telat dibayar separuh. Tes: 3 (upah, satu paket aktif, denda).
- [x] **T2.7** Botol: 15 titik pungut, sekali per hari, tukar Rp1.500 di halte, maks 20.
- [x] **T2.8** Titipan NPC: satu aktif, serah butuh barang di tas, dibayar di tempat.
- [x] **T2.9** Lapak dadakan: 4 titik bergilir per hari, harga 80%.
  Accept: `node tools/check.mjs` 43 tes lolos; terverifikasi di render: 12 botol dibuat, 1 lapak tampil, tombol aksi menampilkan "Botol" saat berdiri di dekatnya.
- [x] **T2.10** Ambience: balon percakapan warga (15 kalimat, 3,5 detik), pedagang bakso keliling (1,05 m/s di Pagarsih, teriak tiap 16 detik), 4 pengunjung pasar malam yang hanya muncul 17.00–22.00.
  Accept: terverifikasi di render — 4 pengunjung tampil pukul 18.01, balon "Harga cabai naik lagi." terbaca jelas, kereta keliling bergerak; 43 tes tetap lolos.
- [x] **T2.11** Props dari lembar props masuk peta: **tong pilah** (3 bin + palang), **pos ronda** (pondok kayu + lampu + papan "POS RONDA · RW 05"), **bak sampah beton** (2 karung + papan larangan), **spanduk kos**. Ditempatkan `diTrotoar()` di depan spot-nya; `taruhProp()` menolak tempat <4,5 m dari prop lain atau <2,2 m dari titik interaksi.
  Accept: VERIFIED di render — papan "POS RONDA / RW 05" terbaca, tong pilah berdiri di tanah, jarak terdekat antar-prop 10,6 m.
- [x] **T2.12** Dua perbaikan: botol tidak hilang setelah dipungut (penanda `q.ambil`; `q.r=0` ternyata dibaca `cari()` sebagai nilai bawaan 3, jadi spot tetap bisa diambil berulang) dan balon percakapan diperbesar 1,75 → 2,9 unit dengan font 46 px.
  Accept: VERIFIED — `q.f()` dua kali → `ambil=true`, mesh hilang, botol dihitung 1; balon "Harga cabai naik lagi." terbaca jelas.
- [x] **T2.13** **Editor peta**: mode dari layar judul atau tombol "Peta" saat bermain; 9 jenis dekorasi; tap untuk menaruh, mode Hapus, pan WASD, Ekspor JSON, simpan otomatis ke `hirup_peta`. Divalidasi `uraiPeta()` (jenis dikenal, koordinat wajar, maks 200).
  Accept: VERIFIED di render — editor terbuka dari tombol, 12 tombol panel tampil, tap menaruh prop (4→5), `hirup_peta` tersimpan, pan kamera bergerak, 45 tes lolos. Panduan: `Documentation/MAP_EDITOR.md`.
- [x] **T2.14** URL produksi: `manifest.start_url` → `/main`, `sw.js` mem-precache `/main` (bukan `/main.html` yang 307), tautan halaman depan → `main`. Tes baru mengunci ketiganya (46 tes).
  Accept: VERIFIED — `/`200, `/main`200, `/main.html`307→`/main`, sw live `hirup-v17`; halaman live dimuat di peramban: `landing=/main`, `THREE` termuat, 3 tombol judul, tanpa error.
- [x] **T2.15** Editor bisa menghapus **semua** prop dunia, bukan hanya yang ditaruh sendiri. Registri `PROP` mencatat tiap prop yang dibangun (`grupProp` membelokkan `scene.add` selama pembuatan), id stabil `jenis@x,z`, daftar hapus disimpan di `hirup_peta_hapus`, tombol **Pulihkan** mengembalikan semuanya, hapus memakai raycast ke objek.
  Accept: VERIFIED — 44 prop → 43 setelah hapus, id `gerobak@-58.5,2.5` tersimpan, dan setelah halaman dimuat ulang prop itu **tetap hilang** (`masih ada: false`). 47 tes lolos.
- [x] **T2.16** Editor: **pilih, seret, putar**. Tap prop = pilih, seret = pindah, tombol Putar ⟲/⟳ = 15°/tekan. Prop dipusatkan saat dibangun supaya rotasi berputar di tempatnya. Ubahan prop dunia disimpan sebagai patch `hirup_peta_ubah` (id → `{x,z,r}`), prop editor disimpan dengan `r` di `hirup_peta`.
  Accept: VERIFIED — seret 60 px → prop bergeser 1,9 m; putar → 15°; prop dunia `gerobak@20.5,6.9` dipindah ke z 10,1 + 30°, dan setelah halaman dimuat ulang posisi serta sudutnya **tetap**. 48 tes lolos.
- [x] **T2.17** Palet editor dari 9 → **35 jenis**: 24 prop baru diporting dari `assets/hirup-props.html` ke primitif r128 (polisi tidur, drum, ban, bata, tembok, pagar, got, lampu, rambu, kerucut, pohon, pohon pisang, meja, etalase, galon, ember, jemuran, kompor, tumpukan sampah, gerobak sampah, sampah serakan, kantong sampah, mobil, angkot, motor). Tombol memakai nama Indonesia, panel bisa digulir.
  Accept: VERIFIED — 35/35 jenis terbangun tanpa error dan tanpa mesh kosong; ukuran semua prop wajar (tinggi 0,15–6 m, tapak ≤7 m, alas di tanah |y|≤0,35); live `hirup-v20` menampilkan 41 tombol / 35 jenis.
  Catatan: tabrakan prop dicabut otomatis saat prop dihapus (T2.18).
- [x] **T2.18** Prop **memblokir lagi**: tiap prop mencatat kotak tabrakannya (`e.sol`), dan `buangProp()` mematikan kotak itu (`q[2]=q[3]=-9`) sehingga menghapus prop tidak meninggalkan penghalang tak terlihat.
  Accept: VERIFIED — `kamarKos` membuat `bebas()` = false di titiknya; setelah dihapus `bebas()` = true.
- [x] **T2.19** 15 barang kecil masuk ke **adegan berkonteks**: dagangan gorengan (gerobak+nampan+5 gorengan), meja warteg (piring nasi, mi instan, es teh, nampan, etalase), ojol ngetem (motor+helm+tas ojol), kamar kos (kasur, lemari, kipas, rice cooker), meja tagihan (laptop, HP retak, amplop, celengan). Perabot jalan yang dulu acak diganti penempatan menurut konteks (`sebar()` dengan jarak minimum 2,6 m).
  Accept: VERIFIED — 54 jenis terbangun tanpa error; 21 prop dunia, jarak terdekat 2,3 m; kamar kos 2,34 m × 3,2 m berdiri di tanah dan memblokir.

## Sprint 3 — isi
- [ ] **T3.1** Distrik kedua dari `.3mf` baru (Pasar Baru): data peta, builder, spot, transisi lewat halte.
  Accept: tes untuk validasi distrik tujuan; [H] bisa pergi-pulang tanpa kehilangan save.
- [ ] **T3.2** Tombol reset save di menu (konfirmasi 2 langkah).
  Accept: [H] setelah reset, "Lanjut" hilang dan mulai dari hari 1.

## Sesudah MVP (jangan disiapkan kodenya)
- Bank/hutang berbunga, usaha (gerobak pertama), properti, inflasi.
- Distrik 3–4, transportasi umum, cuaca hujan.
- Iklan/premium.

## Kerangka task baru
ID, tujuan, Read, file, yang tidak termasuk, acceptance terukur, cek manual.
