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

## 5. Deploy (Cloudflare Pages)
1. Push folder ini ke repo GitHub.
2. Cloudflare Dashboard → Pages → Connect to Git → repo → framework "None", build command kosong, output directory `/`.
3. Hasil: `hirup.pages.dev`. Domain sendiri nanti: cukup tambah custom domain di Pages, tidak ada perubahan kode kecuali tautan absolut.

## Kebiasaan aman
- Satu sesi = satu task.
- Commit setelah task lolos. Itu tombol undo.
- Cadangkan save pemain sebelum menyentuh `SAVE_DATA_SCHEMA`: DevTools → Application → Local Storage → salin `hirup_save`.
- Kalau agent bilang "sudah jalan" tanpa output perintah, anggap belum.
