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

## 5. Deploy (Cloudflare Worker `hirup-games`)
Situs hidup di **https://hirup-games.dwigunacandra7.workers.dev/** — Worker yang melayani berkas statis dari folder ini.

**Cara deploy sekarang (satu perintah):**
```
npx wrangler deploy
```
Konfigurasi ada di `wrangler.jsonc` (name, compatibility_date, `assets.directory: "."`, `html_handling: auto-trailing-slash`).

**`.assetsignore` wajib ada.** Folder ini berisi dokumen, `.3mf`, PNG sumber, `.git`, dan `.wrangler` (tempat sementara wrangler sendiri). Tanpa ignore itu, semuanya ikut terunggah dan bisa dibuka siapa pun — sudah pernah terjadi: `/.wrangler/tmp/...` sempat 200 sebelum polanya ditambahkan. Jangan hapus berkas ini.

Sesudah deploy, cek cepat:
```
for u in / /main /manifest.json /sw.js /assets/three.min.js /PLAN.md /Documentation/PROJECT_STATUS.md; do
  printf "%-40s %s\n" "$u" "$(curl -s -o /dev/null -w '%{http_code}' https://hirup-games.dwigunacandra7.workers.dev$u)"; done
```
Harapan: yang pertama 200, dua terakhir **404**.

**Naikkan `CACHE` di `sw.js`** (`hirup-v1` → `hirup-v2`) hanya kalau ada berkas yang di-cache berubah. Kalau tidak, pengunjung lama tetap memakai versi dari cache.

**Push-to-deploy (opsional, sekali setel):** Cloudflare Dashboard → Workers & Pages → `hirup-games` → Settings → Build → Connect Git (`candwig/hirup.pages.dev`, branch `main`), build command kosong, deploy command `npx wrangler deploy`. Setelah itu `git push` langsung menerbitkan situs.

Domain sendiri nanti: custom domain di Worker yang sama, tanpa perubahan kode.

## Kebiasaan aman
- Satu sesi = satu task.
- Commit setelah task lolos. Itu tombol undo.
- Cadangkan save pemain sebelum menyentuh `SAVE_DATA_SCHEMA`: DevTools → Application → Local Storage → salin `hirup_save`.
- Kalau agent bilang "sudah jalan" tanpa output perintah, anggap belum.
