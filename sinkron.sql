-- Kode sinkron Hirup. Jalankan sekali:
--   npx wrangler d1 execute hirup-sinkron --remote --file=sinkron.sql
CREATE TABLE IF NOT EXISTS simpan (
  kode_hash TEXT PRIMARY KEY,  -- SHA-256 kode, bukan kode aslinya
  isi       TEXT NOT NULL,     -- JSON save apa adanya
  rev       INTEGER NOT NULL,  -- naik tiap tulis; dipakai deteksi konflik
  dilihat   INTEGER NOT NULL   -- epoch detik; baris > 30 hari dihapus saat buat kode
);
