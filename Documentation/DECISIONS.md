# Decisions

| ID | Keputusan | Status |
|---|---|---|
| W-01 | Satu file `main.html`, tanpa build, tanpa framework, tanpa dependency npm | Decided |
| W-02 | three.js tetap r128 (2021). Tidak di-upgrade selama dokumentasi dan MVP; upgrade = task sendiri dengan uji ulang seluruh shader | Decided |
| W-03 | Aturan domain tinggal di blok `/*DOMAIN*/` dalam `main.html`; tes memotong blok itu, tidak menyalin kode | Decided |
| W-04 | Save di `localStorage`. Tanpa backend, tanpa cloud save, tanpa akun | Diubah 2026-12-31: sinkron **opsional** lewat kode 8 huruf (`/api/simpan`, D1 `hirup-sinkron`); tanpa akun, tanpa login |
| W-19 | Sinkron: kode 8 huruf = kunci (disimpan sebagai SHA-256 di D1), `rev` naik tiap tulis, konflik 409 → pemain pilih save server atau timpa. TTL 30 hari tanpa akses. Tanpa merge. Batas body 32 KB | Decided 2026-12-31 |
| W-05 | Distribusi: Cloudflare Worker `hirup-games` → `https://hirup-games.dwigunacandra7.workers.dev/`. Deploy dengan `npx wrangler deploy` memakai `wrangler.jsonc`. Domain sendiri nanti = custom domain di Worker yang sama | Decided |
| W-06 | Tanpa IAP dan tanpa iklan di MVP | Decided |
| W-07 | Halaman depan + devlog + kredit = HTML statis + `assets/site.css`, tanpa generator | Decided |
| W-08 | Game di `main.html`; halaman depan di `index.html` dan tidak memuat canvas game | Decided |
| W-18 | URL kanonik game: **`/main`**, bukan `/main.html`. Worker memakai `html_handling: auto-trailing-slash`, jadi `/main.html` selalu 307 → `/main`. Akibatnya `manifest.start_url` yang menunjuk `/main.html` membuat peluncuran PWA lewat redirect, dan `sw.js` yang mem-precache `/main.html` gagal diam-diam (`cache.add` menolak respons hasil redirect; ditelan `Promise.allSettled`). Jangan ubah `html_handling` jadi `none`: sudah dicoba, `/` dan `/devlog/` jadi 404. | Diputuskan |
| W-17 | `.assetsignore` wajib: hanya halaman situs + `assets/` yang diunggah. Dokumen, `.3mf`, PNG sumber, `.git`, `.wrangler` tidak boleh tersaji publik | Decided |
| W-09 | Data peta (`PAGARSIH`) tetap inline. Pindah ke `assets/*.js` hanya kalau editor mulai lambat | Decided |
| W-10 | Data peta dari OpenStreetMap wajib mencantumkan "© OpenStreetMap contributors (ODbL), Map2Model" di layar judul dan halaman kredit | Decided |
| W-11 | Tidak ada death, tidak ada game over. Kesalahan finansial selalu punya jalan pulih (gig, hutang sewa) | Decided |
| W-12 | Audio: belum ada, menunggu keputusan pemilik (T2.4) | PENDING |
| W-13 | Ikon PWA, logo, dan font final | PENDING |
| W-14 | Model bisnis (premium/iklan) | PENDING |
| W-15 | Nama domain sendiri | PENDING |
| W-16 | Distrik kedua: Pasar Baru, Dipati Ukur, Braga, atau Gedebage | PENDING |

Agent: item PENDING bukan milikmu untuk diputuskan. Item Decided hanya berubah kalau pemilik memintanya, dan perubahannya dicatat di sini.
