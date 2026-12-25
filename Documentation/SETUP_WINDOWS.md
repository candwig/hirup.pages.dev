# Setup Windows (dari nol)

Tidak ada Unity, tidak ada Android SDK, tidak ada build. Yang dibutuhkan sedikit.

## 1. Pasang
1. **Node.js LTS** (nodejs.org). Hanya untuk `tools/check.mjs`. Cek: `node -v`.
2. **Python** (python.org) atau Node — untuk server lokal. Cek: `python --version`.
3. **Git for Windows**.
4. **VS Code** (disarankan). Ekstensi: tidak wajib satu pun.
5. **Hermes Desktop** (lihat bagian 3).
6. Browser uji: Chrome/Edge di PC, Chrome di HP. Safari iOS kalau ada.

Tidak perlu `npm install`. Folder ini tanpa dependency.

## 2. Jalan di lokal
```
cd "C:\Users\Candra Dwiguna\Documents\WEBSITE\Hirup Game"
python -m http.server 8080
```
Buka `http://localhost:8080/main.html`.

Kenapa lewat server, bukan dobel-klik file: service worker dan PWA hanya jalan di `http://localhost` atau https. Untuk sekadar mencoba game, dobel-klik `main.html` juga bisa.

## 3. Hermes
1. Provider DeepSeek, API key dari platform.deepseek.com. Jangan simpan key di folder proyek.
2. Model: `deepseek-flash` (ID resmi V4.1-Flash). `deepseek-v4.1-flash` ditolak API resmi DeepSeek.
3. Buka **folder proyek** sebagai working directory.
4. Jangan buat `.hermes.md` atau `AGENTS.override.md`: Hermes memuat satu jenis file konteks, dan itu akan menggantikan `AGENTS.md`.
5. Setelah mengubah `AGENTS.md`, mulai sesi baru.
6. Tes: kirim prompt "Cek awal" dari `PROMPTS.md`.

## 4. Uji di HP
1. HP dan PC di Wi-Fi yang sama.
2. Jalankan server dengan alamat terbuka: `python -m http.server 8080 --bind 0.0.0.0`, lalu buka `http://<IP-PC>:8080/main.html` di HP.
3. Chrome HP: `chrome://inspect` di PC untuk lihat console (perlu USB debugging) — atau `chrome://inspect/#devices` lewat USB.
4. Catat model, RAM, versi Android/iOS, hasil FPS di `PROJECT_STATUS.md`.

## 5. Deploy (Cloudflare Worker, bukan Pages)
Situs hidup di **https://hirup-games.dwigunacandra7.workers.dev/** — Worker `hirup-games` yang melayani berkas statis dari folder ini.

Yang terukur:
- Deploy dilakukan manual dari dashboard. **Tidak** ada integrasi Git: GitHub tidak punya deployment/check untuk repo ini, jadi `git push` tidak mengubah situs. Setiap rilis = unggah ulang dari dashboard.
- Worker memakai `html_handling: auto-trailing-slash` (default), jadi `/main.html` dibalas `307` ke `/main`, dan `/devlog/index.html` ke `/devlog/`. Itu normal di sini; tautan `.html` sengaja dipertahankan supaya juga jalan saat dibuka lokal.
- Kalau suatu saat pindah ke `wrangler`, setel: `[assets] directory = "."`, `html_handling = "none"` hanya kalau kamu juga memastikan `/` tetap menyajikan `index.html` (dengan `none`, folder index tidak lagi otomatis — jangan asal ganti).
- Setelah setiap deploy: naikkan `CACHE` di `sw.js` (`hirup-v1` → `hirup-v2`), kalau tidak pengunjung lama tetap memakai berkas dari cache.

Domain sendiri nanti: tambahkan custom domain di Worker, tanpa perubahan kode.

## Kebiasaan aman
- Satu sesi = satu task.
- Commit setelah task lolos. Itu tombol undo.
- Cadangkan save pemain sebelum menyentuh `SAVE_DATA_SCHEMA`: DevTools → Application → Local Storage → salin `hirup_save`.
- Kalau agent bilang "sudah jalan" tanpa output perintah, anggap belum.
