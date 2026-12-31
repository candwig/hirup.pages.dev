/* Kode sinkron Hirup: save dicerminkan ke D1, kunci = kode 8 huruf. Tanpa akun.
   Tabel: simpan(kode_hash PK, isi, rev, dilihat) — lihat sinkron.sql. */
const HURUF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', PANJANG = 8, MAKS = 32768, TTL = 30 * 24 * 3600;
const balas = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
/* kode disimpan sebagai hash: isi DB bocor tidak langsung membuka save */
async function hashKode(k) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function kodeBaru() {
  return [...crypto.getRandomValues(new Uint8Array(PANJANG))].map(x => HURUF[x % HURUF.length]).join('');
}
/* isi = JSON save apa adanya; hanya diperiksa bentuk kasarnya (versi skema angka) */
function sahIsi(t) {
  if (typeof t !== 'string' || t.length > MAKS) return false;
  try { const o = JSON.parse(t); return !!o && typeof o === 'object' && Number.isInteger(o.v); } catch (e) { return false; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), jalur = url.pathname;
    if (jalur !== '/api/simpan' && !/^\/api\/simpan\/[A-Z0-9]{8}$/.test(jalur)) return new Response('Not found', { status: 404 });
    const DB = env.DB, kini = Math.floor(Date.now() / 1000);

    if (jalur === '/api/simpan' && req.method === 'POST') {
      let b; try { b = await req.json(); } catch (e) { return balas({ galat: 'bad json' }, 400); }
      if (!sahIsi(b && b.isi)) return balas({ galat: 'isi tidak sah' }, 400);
      /* TTL dibersihkan di sini karena buat-kode jarang dipanggil */
      await DB.prepare('DELETE FROM simpan WHERE dilihat < ?').bind(kini - TTL).run();
      for (let i = 0; i < 5; i++) {
        const kode = kodeBaru();
        const r = await DB.prepare('INSERT OR IGNORE INTO simpan (kode_hash, isi, rev, dilihat) VALUES (?, ?, 1, ?)')
          .bind(await hashKode(kode), b.isi, kini).run();
        if (r.meta && r.meta.changes) return balas({ kode, rev: 1 });
      }
      return balas({ galat: 'gagal membuat kode' }, 500);
    }

    const h = await hashKode(jalur.slice('/api/simpan/'.length));

    if (req.method === 'GET') {
      const r = await DB.prepare('SELECT isi, rev, dilihat FROM simpan WHERE kode_hash = ?').bind(h).first();
      if (!r) return balas({ galat: 'kode tidak ditemukan' }, 404);
      if (r.dilihat < kini - 3600) await DB.prepare('UPDATE simpan SET dilihat = ? WHERE kode_hash = ?').bind(kini, h).run();
      return balas({ isi: r.isi, rev: r.rev });
    }

    if (req.method === 'PUT') {
      let b; try { b = await req.json(); } catch (e) { return balas({ galat: 'bad json' }, 400); }
      if (!sahIsi(b && b.isi) || !Number.isInteger(b.rev)) return balas({ galat: 'isi tidak sah' }, 400);
      const r = await DB.prepare('UPDATE simpan SET isi = ?, rev = ?, dilihat = ? WHERE kode_hash = ? AND rev = ?')
        .bind(b.isi, b.rev + 1, kini, h, b.rev).run();
      if (r.meta && r.meta.changes) return balas({ rev: b.rev + 1 });
      const ada = await DB.prepare('SELECT isi, rev FROM simpan WHERE kode_hash = ?').bind(h).first();
      if (!ada) return balas({ galat: 'kode tidak ditemukan' }, 404);
      return balas({ isi: ada.isi, rev: ada.rev }, 409);
    }

    return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, PUT' } });
  }
};
