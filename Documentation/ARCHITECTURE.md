# Architecture

Tidak ada assembly, tidak ada folder `Assets/`. Semua ada di `main.html`, dipisah per bagian. Urutan bagian itulah arsitekturnya.

## 1. Peta bagian `main.html`
Baris bisa bergeser; nama fungsi penanda lebih stabil daripada nomor.

| Bagian | Penanda | Isi |
|---|---|---|
| Kepala | `<meta name="claude:search">`, `<title>` | judul, viewport, `viewport-fit=cover` |
| CSS | `<style>` pertama | layout HUD, joystick, modal, tombol, toast |
| **DOMAIN** | `/*DOMAIN*/` … `/*END*/` (baris 43–74) | `B`, `ITEM`, `TAS_MAKS`, `SHIFT`, `GIG`, `fresh`, `tx`, `maju`, `laju`, `alasanShift`, `sisaGig`, `selesaiGig`, `beliItem`, `pakai`, `sah`, `migrasi`, `bonusMini` |
| State & simpan | `let S=fresh()` (baris 75), `save`, `load` (80–81) | `S`, `paused`, `sibuk`, `rusak`, `rp()`, `jamTeks()`, `ambil/taruh/urai` |
| Renderer & lampu | `const R=new THREE.WebGLRenderer` (84), `scene`, `cam` | DPR, fog, hemi/ambient/sun |
| Geometri dasar | `tumpul`, `silinder`, `bola`, `box`, `cone`, `label` | penghasil mesh dengan cache ukuran |
| Data peta | `const PETA={"b":…}` (~114) | bangunan + ruas jalan dari `.3mf` |
| Bangunan | `bangunan`, `toko`, `ringkas`, `pilihToko` | rumah, ruko, bentuk ringkas |
| Props & jalan | `ruas`, `motor`, `padat`, `garis`, `HALTE`, `PM` | aspal, garis, tiang, kabel, pohon, halte, pasar malam |
| Material & shader | `petaNormal`, `ubin`, `AO`, `KABUT`, `siluet`, `pasangSSS`, `pasangRim`, `pakaiNoise` | normal map, roughness, AO dipanggang, kabut, SSS, rim |
| Penggabungan | `lebur`, `gabung`/petak 28 unit | hemat draw call |
| NPC | `const NPC=[…]` (408), `lahir`, `pejalan`, `warga` | 4 NPC berjadwal + pejalan ambien |
| Aksi UI | `toast` (416), `menu` (417), `makan`, `beli`, `jual` | satu modal untuk semua menu |
| Mini-game | `const MINI={…}` (430), `mini` (438) | 5 ronde, 6 jenis |
| Ekonomi UI | `shift` (448), `gig` (450), `bayarHutang`, `tidur`, `hp` | jembatan domain → UI |
| Spot & distrik | `DISTRIK` (460), `halte`, `SPOT` (462) | titik interaksi |
| Lalu lintas & air | `lalu` (516), `rodaEmpat`, `rodaDua`, `renderPantul`, `matAir`, `GENANG` | kendaraan, lampu simpang, genangan |
| Interaksi | `cari` (530) | spot terdekat dalam jangkauan |
| HUD | `hud` (578) | chip hari/jam/uang/kenyang/energi/hutang/sewa |
| Input | `keys`, `joy`, `joy2`, `stop`, `bebasPandang` | keyboard + dua joystick |
| Kamera & tabrakan | `kamera` (596), `resize` (605), `bebas` (607) | orbit orang ketiga, FOV potret/lanskap, tabrakan kotak miring |
| Loop | `loop` (609) | waktu, gerak, NPC, kamera, render |
| Judul | `intro` (624) | menu awal, kredit peta, lanjut/mulai |

## 2. Aturan
- DOMAIN tidak boleh menyentuh DOM, `THREE`, atau `localStorage`. Itu syarat tes bisa jalan.
- `tx()` satu-satunya pintu perubahan uang; `maju()` satu-satunya pintu perubahan waktu dan decay.
- UI memanggil fungsi, lalu `hud()`; fungsi tidak memanggil `hud()` kecuali di jembatan UI (`shift`, `gig`, `beli`).
- Satu state runtime (`S`). Jangan menambah objek global baru untuk state pemain.
- Konstanta angka tinggal di DOMAIN atau tabel data; jangan disebar di fungsi tampilan.
- Tidak ada alokasi baru per frame (`new THREE.*`, objek literal besar) di dalam `loop()`.
- Setiap kali bagian baru ditambahkan: taruh di antara penanda bagian yang sesuai, dan perbarui tabel di atas.

## 3. Halaman situs
| Berkas | Peran |
|---|---|
| `index.html` | halaman depan: judul, tombol Main, kredit, tautan devlog/kredit |
| `main.html` | game |
| `devlog/index.html` + `devlog/<tanggal>-<slug>.html` | catatan pembuatan |
| `kredit.html` | lisensi, kredit peta, privasi |
| `assets/site.css` | satu CSS untuk halaman di luar game |
| `assets/*.js` | hanya untuk pustaka pihak ketiga (three r128) dan, kalau perlu, data peta |
| `tools/check.mjs` | tes domain |
| `worker.js` | Worker script: rute `/api/simpan` untuk kode sinkron (dipanggil sebelum aset lewat `run_worker_first`) |
| `sinkron.sql` | skema tabel D1 `simpan` (jalankan sekali lewat `wrangler d1 execute`) |

Game tidak memuat `site.css`; halaman situs tidak memuat three atau canvas.

## 4. Event / pesan
Tidak ada sistem event. Komunikasi lewat pemanggilan fungsi langsung dan `toast()` untuk pesan singkat. Alasan: satu pemain, satu file, tanpa backend. Jangan menambah event bus.
