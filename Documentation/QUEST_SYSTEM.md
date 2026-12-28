# Sistem aktivitas, quest, NPC
Sumber desain: Activity & Quest Design Document v1.0. Data dan aturan ada di blok DOMAIN `main.html`
(`NEED`, `ACT`, `AKSI`, `RELASI`, `EVENT`, `QUEST`); UI di bagian "UI quest, kegiatan, relasi".

## Sudah ada
- Kebutuhan: kenyang, energi, bersih, senang, sosial, sehat.
- 20+ aktivitas, 15 side quest (Q001-Q015), 5 harian, 1 mingguan, 5 relasi, 5 karier.
- Relasi 6 level, 5 NPC, karier antar/barista 5 level, 10 event (maks 3 aktif).
- Save: field baru diisi `rapikan()`; versi tetap `v:2`.

## Beda dari dokumen desain
- Decay energi tetap angka lama (5/jam), dokumen minta 2/jam. Angka lama kenyang sudah 4/jam.
- Modul "Manager" tidak dipisah: aturan proyek satu file (W-01).
- Q002: pemain menalangi seblak, diganti saat klaim.

## Belum ada
- Bisnis/toko, mancing, sepeda, dating, pesta, distrik lain, thirst.
- Aktivitas langsung melompati waktu, belum bisa diinterupsi.
- Bengkel, Laundry, Pos RT hanya tanda, belum ada bangunan.
- Balancing belum diuji pemain.

## Wilayah luar kosan
- 8 tempat (`WILAYAH`), 8 NPC, 8 kegiatan, side quest Q016-Q025.
- 8 easter egg (`EGG`), dua hanya muncul pada jam tertentu. Rp10.000 per temuan, bonus Rp100.000.
