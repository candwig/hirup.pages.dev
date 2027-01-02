// Tes domain Hirup. Memotong blok /*DOMAIN*/ dari main.html, tidak menyalin kode.
// Jalankan: node tools/check.mjs
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = new URL('../main.html', import.meta.url);
const src = readFileSync(FILE, 'utf8');
const a = src.indexOf('/*DOMAIN*/');
const b = src.indexOf('/*END*/', a);
if (a < 0 || b < 0) {
  console.error('GAGAL: penanda /*DOMAIN*/ atau /*END*/ tidak ditemukan di main.html');
  process.exit(1);
}

const NAMES = ['B', 'ITEM', 'TAS_MAKS', 'SHIFT', 'GIG', 'fresh', 'tx', 'maju', 'laju',
  'alasanShift', 'sisaGig', 'selesaiGig', 'beliItem', 'pakai', 'isiTas', 'sah', 'migrasi', 'bonusMini',
  'kalender', 'LOD_SHADER', 'SKALA_MIN', 'skalaBaru', 'RAMBUT', 'rapiNama', 'rapiProfil', 'sebut', 'PERABOT', 'beliPerabot', 'Q_PILIH', 'kualitas', 'profilAwal', 'upahKirim', 'mulaiKirim', 'serahKirim', 'ambilBotol', 'jualBotol', 'HARGA_BOTOL', 'BOTOL_MAKS', 'mintaTitip', 'serahTitip', 'TITIP', 'hargaLapak', 'beliLapak', 'rapikan', 'uraiPeta', 'petaTeks', 'JENIS_EDIT', 'uraiHapus', 'uraiUbah', 'pilihPeta', 'berkasPeta', 'rapiKode', 'HURUF_KODE', 'bedaRev', 'upahAntar', 'mulaiAntar', 'sisaAntar', 'temuJajan', 'catatFoto', 'pungutDompet', 'kembalikanDompet', 'PEDAGANG', 'bukaPedagang', 'QUEST', 'ACT', 'EVENT', 'statusQuest', 'terimaQuest', 'klaimQuest', 'jalankanLangkah', 'lakukan', 'interaksi', 'mulaiEvent', 'gagalQuest', 'levelRelasi', 'hargaKini', 'lapor', 'questAktif', 'EGG', 'temuEgg', 'PROLOG', 'prologKini', 'mulaiProlog', 'majuProlog', 'tidurProlog'];

let D;
try {
  D = new Function(src.slice(a, b) + '\nreturn {' + NAMES.join(',') + '};')();
} catch (e) {
  console.error('GAGAL: blok DOMAIN tidak bisa dieksekusi:', e.message);
  process.exit(1);
}
const missing = NAMES.filter(n => D[n] === undefined);
if (missing.length) {
  console.error('GAGAL: simbol hilang di DOMAIN:', missing.join(', '));
  process.exit(1);
}

const { B, ITEM, TAS_MAKS, GIG, fresh, tx, maju, laju, alasanShift, sisaGig, selesaiGig, beliItem, pakai, isiTas, sah, migrasi, bonusMini, Q_PILIH, kualitas, profilAwal, upahKirim, mulaiKirim, serahKirim, ambilBotol, jualBotol, HARGA_BOTOL, BOTOL_MAKS, mintaTitip, serahTitip, TITIP, hargaLapak, beliLapak, rapikan, uraiPeta, petaTeks, JENIS_EDIT, uraiHapus, uraiUbah, pilihPeta, berkasPeta } = D;
const { PERABOT, beliPerabot, kalender, RAMBUT, rapiNama, rapiProfil, sebut } = D;

let pass = 0;
const fails = [];
const t = (name, fn) => {
  try { fn(); pass++; } catch (e) { fails.push(name + ' → ' + e.message); }
};
const ok = (cond, msg) => { if (!cond) throw new Error(msg); };
const eq = (got, want, msg) => { if (got !== want) throw new Error(msg + ' (dapat ' + JSON.stringify(got) + ', harus ' + JSON.stringify(want) + ')'); };

// --- uang: satu pintu, menolak yang tidak sah
t('tx menolak 0, negatif, pecahan, string', () => {
  const s = fresh();
  for (const n of [0, -1, -500, 1.5, NaN, '1000']) {
    ok(tx(s, true, 'GigIncome', n, 'x') === false, 'menerima ' + JSON.stringify(n));
    ok(tx(s, false, 'Food', n, 'x') === false, 'pengeluaran menerima ' + JSON.stringify(n));
  }
  eq(s.uang, B.awal, 'saldo berubah saat ditolak');
  eq(s.buku.length, 0, 'ledger terisi saat ditolak');
});

t('tx menolak pengeluaran melebihi saldo', () => {
  const s = fresh();
  ok(tx(s, false, 'Food', B.awal + 1, 'x') === false, 'overdraft lolos');
  eq(s.uang, B.awal, 'saldo berubah');
  eq(s.buku.length, 0, 'ledger terisi');
});

t('tx berhasil: saldo dan tepat satu entri', () => {
  const s = fresh();
  ok(tx(s, true, 'Salary', 60000, 'Gaji'), 'transaksi ditolak');
  eq(s.uang, B.awal + 60000, 'saldo salah');
  eq(s.buku.length, 1, 'entri ledger bukan 1');
  eq(s.buku[0].n, 60000, 'jumlah entri salah');
  eq(s.buku[0].masuk, true, 'arah entri salah');
  ok(tx(s, false, 'Food', 15000, 'Nasi'), 'transaksi ditolak');
  eq(s.uang, B.awal + 45000, 'saldo setelah keluar salah');
  eq(s.buku.length, 2, 'entri ledger bukan 2');
  eq(s.buku[0].id, 2, 'id entri tidak naik');
});

t('ledger dibatasi 100 entri', () => {
  const s = fresh();
  for (let i = 0; i < 150; i++) ok(tx(s, true, 'GigIncome', 1000, 'x'), 'transaksi ke-' + i + ' ditolak');
  eq(s.buku.length, 100, 'panjang ledger');
});

// --- tas dan makan
t('beli gagal tidak mengubah apa pun', () => {
  const s = fresh();
  s.uang = 5000;
  const before = JSON.stringify(s);
  eq(beliItem(s, 'food_nasi_warteg'), 'Uang kurang.', 'pesan salah');
  eq(JSON.stringify(s), before, 'state berubah saat beli gagal');
});

t('tas penuh ditolak sebelum uang keluar', () => {
  const s = fresh();
  s.tas = { snack_cimol: TAS_MAKS };
  eq(isiTas(s), TAS_MAKS, 'isi tas awal');
  const before = s.uang;
  eq(beliItem(s, 'food_nasi_warteg'), 'Tas penuh.', 'pesan salah');
  eq(s.uang, before, 'uang keluar padahal tas penuh');
});

t('beli lalu makan: kenyang naik, tas berkurang', () => {
  const s = fresh();
  s.kenyang = 10;
  eq(beliItem(s, 'food_nasi_warteg'), '', 'beli ditolak');
  eq(s.uang, B.awal - ITEM.food_nasi_warteg[1], 'harga salah');
  ok(pakai(s, 'food_nasi_warteg'), 'pakai ditolak');
  eq(s.kenyang, 50, 'kenyang salah');
  ok(!s.tas.food_nasi_warteg, 'item tidak hilang dari tas');
});

t('makan tidak melewati 100', () => {
  const s = fresh();
  s.kenyang = 90; s.energi = 98;
  s.tas = { snack_martabak: 1, drink_boba: 1 };
  pakai(s, 'snack_martabak');
  eq(s.kenyang, 100, 'kenyang melewati 100');
  pakai(s, 'drink_boba');
  eq(s.energi, 100, 'energi melewati 100');
});

// --- waktu dan decay
t('maju: 1 jam = energi −5, kenyang −4', () => {
  const s = fresh();
  maju(s, 60);
  eq(s.min, 480, 'menit salah');
  eq(s.kenyang, B.lapar - 4, 'kenyang setelah 60 menit');
  eq(s.energi, 95, 'energi setelah 60 menit');
});

t('maju: tidur memulihkan energi, kenyang turun lebih lambat', () => {
  const s = fresh();
  s.energi = 10;
  maju(s, 480, true);
  eq(s.energi, 100, 'energi setelah tidur 8 jam');
  eq(s.kenyang, B.lapar - 16, 'kenyang setelah tidur 8 jam');
});

t('maju: rollover hari dan nilai tetap integer', () => {
  const s = fresh();
  maju(s, 1440 - 420);
  eq(s.day, 2, 'hari tidak naik');
  eq(s.min, 0, 'menit tidak kembali 0');
  ok(Number.isInteger(s.kenyang) && Number.isInteger(s.energi), 'nilai need bukan integer');
});

t('maju: kenyang tidak pernah negatif', () => {
  const s = fresh();
  maju(s, 1440 * 10);
  ok(s.kenyang >= 0, 'kenyang negatif: ' + s.kenyang);
});

const near = (got, want, msg) => { if (Math.abs(got - want) > 1e-9) throw new Error(msg + ' (dapat ' + got + ', harus ' + want + ')'); };

t('laju sesuai ambang', () => {
  const s = fresh();
  eq(laju(s), B.jalan, 'kecepatan normal');
  s.kenyang = 20; near(laju(s), 2.4, 'kenyang 20');
  s.kenyang = 0; near(laju(s), 1.8, 'kenyang 0');
  s.kenyang = 80; s.energi = 0; near(laju(s), 1.8, 'energi 0');
});

// --- sewa
const toDay = (s, day) => maju(s, (day - 1) * 1440 - (s.min + (s.day - 1) * 1440) + (s.day - 1) * 1440 * 0);

t('sewa dipotong sekali pada hari 8', () => {
  const s = fresh();
  s.uang = 500000;
  const kabar = maju(s, 7 * 1440 - 420);
  eq(s.day, 8, 'belum hari 8');
  eq(s.uang, 500000 - B.sewa, 'sewa tidak dipotong tepat sekali');
  eq(s.hutang, 0, 'hutang muncul padahal saldo cukup');
  ok(kabar.includes('Sewa dibayar.'), 'tidak ada kabar sewa');
});

t('sewa berikutnya hari 15 dan 22', () => {
  const s = fresh();
  s.uang = 500000;
  maju(s, 7 * 1440 - 420);
  maju(s, 7 * 1440);
  eq(s.day, 15, 'belum hari 15');
  eq(s.uang, 500000 - B.sewa * 2, 'potongan sewa hari 15 salah');
  maju(s, 7 * 1440);
  eq(s.day, 22, 'belum hari 22');
  eq(s.uang, 500000 - B.sewa * 3, 'potongan sewa hari 22 salah');
});

t('saldo kurang: tidak dipotong, jadi hutang', () => {
  const s = fresh();
  s.uang = 100000;
  const kabar = maju(s, 7 * 1440 - 420);
  eq(s.uang, 100000, 'saldo terpotong padahal kurang');
  eq(s.hutang, B.sewa, 'hutang tidak naik');
  ok(kabar.includes('Saldo kurang. Sewa jadi hutang.'), 'tidak ada kabar hutang');
});

t('pemulihan dari nol: tidur lalu gig masih mungkin', () => {
  const s = fresh();
  s.uang = 0; s.kenyang = 0; s.energi = 0;
  maju(s, 480, true);
  ok(s.energi > 0, 'tidur tidak memulihkan energi');
  ok(sisaGig(s, 'galon') > 0, 'gig tidak tersedia');
  ok(selesaiGig(s, 'galon') !== false, 'gig ditolak saat bangun dari nol');
  ok(s.uang > 0, 'gig tidak menghasilkan uang');
});

// --- pekerjaan dan gig
t('alasanShift: jam, energi, kenyang, sekali sehari', () => {
  const s = fresh();
  eq(alasanShift(s), 'Mulai antara 08.00 sampai 16.00.', 'di luar jam');
  s.min = 480;
  eq(alasanShift(s), '', 'jam 08.00 seharusnya boleh');
  s.min = 960; eq(alasanShift(s), '', 'jam 16.00 seharusnya boleh');
  s.min = 961; ok(alasanShift(s) !== '', 'jam 16.01 seharusnya ditolak');
  s.min = 600; s.energi = 19; ok(alasanShift(s).includes('Energi'), 'energi 19 seharusnya ditolak');
  s.energi = 100; s.kenyang = 0; ok(alasanShift(s).includes('Lapar'), 'kenyang 0 seharusnya ditolak');
  s.kenyang = 50; s.shift = s.day; ok(alasanShift(s).includes('Shift hari ini beres'), 'shift kedua seharusnya ditolak');
});

t('gig: jatah harian dan biaya energi', () => {
  const s = fresh();
  eq(sisaGig(s, 'galon'), GIG.galon[4], 'jatah awal salah');
  const uang = s.uang, energi = s.energi;
  ok(selesaiGig(s, 'galon') !== false, 'gig pertama ditolak');
  eq(s.uang, uang + GIG.galon[1], 'upah gig salah');
  // biaya eksplisit gig + decay 60 menit bangun (60/12 = 5)
  eq(s.energi, energi - GIG.galon[3] - GIG.galon[2] / 12, 'biaya energi gig salah');
  eq(sisaGig(s, 'galon'), GIG.galon[4] - 1, 'jatah tidak berkurang');
  ok(selesaiGig(s, 'galon') !== false, 'gig kedua ditolak');
  ok(selesaiGig(s, 'galon') !== false, 'gig ketiga ditolak');
  eq(selesaiGig(s, 'galon'), false, 'gig keempat seharusnya ditolak');
});

t('shift tidak bisa dibayar dua kali dalam sehari', () => {
  const s = fresh();
  s.min = 480;
  ok(alasanShift(s) === '', 'shift pertama seharusnya boleh');
  s.shift = s.day;
  ok(alasanShift(s) !== '', 'shift kedua seharusnya ditolak');
});

// --- bonus mini-game
t('bonus maksimal 20% dan kelipatan 500', () => {
  eq(bonusMini(60000, 5, 5), 12000, 'bonus sempurna');
  eq(bonusMini(60000, 3, 5), 7000, 'pembulatan 500');
  eq(bonusMini(60000, 0, 5), 0, 'bonus nol');
  ok(bonusMini(65000, 5, 5) <= 13000, 'bonus melebihi 20%');
});

// --- save
t('sah: menerima v2, menolak yang rusak', () => {
  ok(sah(fresh()), 'fresh() ditolak');
  ok(!sah({ ...fresh(), v: 1 }), 'v1 diterima');
  ok(!sah({ ...fresh(), uang: -1 }), 'uang negatif diterima');
  ok(!sah({ ...fresh(), min: 1.5 }), 'min pecahan diterima');
  ok(!sah({ ...fresh(), buku: 'x' }), 'buku bukan array diterima');
  ok(!sah(null), 'null diterima');
});

t('migrasi v1 → v2 tanpa kehilangan uang dan hari', () => {
  const v1 = { day: 3, min: 2000, uang: 1234567, kenyang: 150, energi: -5, kerja: true, x: 5, z: 7 };
  const m = migrasi(v1);
  ok(m && m.v === 2, 'hasil migrasi bukan v2');
  eq(m.uang, 1234567, 'uang berubah');
  eq(m.day, 3, 'hari berubah');
  eq(m.min, 2000 % 1440, 'menit tidak dinormalkan');
  eq(m.kenyang, 100, 'kenyang tidak dipotong ke 100');
  eq(m.energi, 0, 'energi tidak dinaikkan ke 0');
  eq(m.kerja, true, 'kerja hilang');
  eq(m.barista, true, 'barista tidak mewarisi kerja');
  ok(sah(m), 'hasil migrasi tidak lolos sah()');
  eq(migrasi({}), null, 'objek kosong seharusnya null');
  eq(migrasi({ uang: NaN, day: 1 }), null, 'uang NaN seharusnya null');
});

// --- situs: berkas yang dirujuk harus ada, game tidak boleh lagi memakai CDN
const PAGES = ['index.html', 'kredit.html', 'main.html', 'devlog/index.html', 'devlog/2026-12-kenapa-cuma-satu-file.html'];
const ROOT = new URL('../', import.meta.url);
/* Workers menyajikan /main dari main.html; tes harus tahu padanannya */
const berkasDari = p => p === '/' ? 'index.html' : (p.endsWith('/') ? p.slice(1) + 'index.html'
  : existsSync(fileURLToPath(new URL(p.slice(1), ROOT))) ? p.slice(1) : p.slice(1) + '.html');

t('semua href/src lokal menunjuk berkas yang ada', () => {
  const bad = [];
  for (const page of PAGES) {
    let html;
    try { html = readFileSync(new URL(page, ROOT), 'utf8'); }
    catch { bad.push(page + ' (halaman tidak ada)'); continue; }
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const v = m[1];
      if (/^(https?:|mailto:|data:|#)/.test(v)) continue;
      const target = new URL(v.endsWith('/') ? v + 'index.html' : v, new URL(page, ROOT));
      if (!existsSync(fileURLToPath(target)) && !existsSync(fileURLToPath(new URL(berkasDari(new URL(v, 'https://x/').pathname), ROOT)))) bad.push(page + ' → ' + v);
    }
  }
  ok(bad.length === 0, bad.join(' | '));
});

t('main.html tidak memuat CDN dan memakai three lokal', () => {
  const html = readFileSync(new URL('main.html', ROOT), 'utf8');
  ok(!/cdnjs|unpkg|jsdelivr/.test(html), 'masih ada URL CDN');
  ok(html.includes('src="assets/three.min.js"'), 'script three lokal tidak ditemukan');
});

t('halaman situs tidak memuat three atau canvas', () => {
  for (const page of ['index.html', 'kredit.html', 'devlog/index.html']) {
    const html = readFileSync(new URL(page, ROOT), 'utf8');
    ok(!html.includes('three.min.js') && !html.includes('<canvas'), page + ' memuat three/canvas');
  }
});

// --- PWA
const pngSize = rel => {
  const b = readFileSync(new URL(rel, ROOT));
  ok(b.subarray(1, 4).toString() === 'PNG', rel + ' bukan PNG');
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
};

t('manifest.json sah dan ukuran ikonnya benar', () => {
  const m = JSON.parse(readFileSync(new URL('manifest.json', ROOT), 'utf8'));
  eq(m.start_url, '/main', 'start_url (tanpa .html supaya tidak lewat redirect 307)');
  ok(m.name && m.short_name, 'name/short_name kosong');
  ok(Array.isArray(m.icons) && m.icons.length >= 2, 'ikon kurang dari 2');
  for (const ic of m.icons) {
    const [w, h] = ic.sizes.split('x').map(Number);
    const real = pngSize('.' + ic.src);
    eq(real.w, w, ic.src + ' lebar');
    eq(real.h, h, ic.src + ' tinggi');
  }
});

t('semua berkas yang di-cache service worker ada', () => {
  const sw = readFileSync(new URL('sw.js', ROOT), 'utf8');
  const list = [...sw.matchAll(/'(\/[^']*)'/g)].map(m => m[1]);
  ok(list.length >= 8, 'daftar cache terlalu pendek: ' + list.length);
  const bad = list.filter(p => !existsSync(fileURLToPath(new URL(berkasDari(p), ROOT))));
  ok(bad.length === 0, 'hilang: ' + bad.join(', '));
});

t('main.html mendaftarkan service worker dan manifest', () => {
  const html = readFileSync(new URL('main.html', ROOT), 'utf8');
  ok(html.includes('rel="manifest"'), 'tanpa manifest');
  ok(html.includes('serviceWorker.register'), 'tanpa registrasi service worker');
});

t('setiap halaman punya favicon', () => {
  for (const page of PAGES) {
    const html = readFileSync(new URL(page, ROOT), 'utf8');
    ok(/rel="icon"/.test(html), page + ' tanpa favicon');
  }
});

// --- deploy: konfigurasi Worker tidak boleh mengunggah dokumen atau sumber
t('wrangler.jsonc menunjuk Worker dan folder yang benar', () => {
  const c = JSON.parse(readFileSync(new URL('wrangler.jsonc', ROOT), 'utf8'));
  eq(c.name, 'hirup-games', 'nama worker');
  eq(c.assets && c.assets.directory, '.', 'assets.directory');
  ok(c.compatibility_date, 'compatibility_date kosong');
});

t('.assetsignore menutup dokumen, .git, dan .wrangler', () => {
  const ig = readFileSync(new URL('.assetsignore', ROOT), 'utf8');
  for (const p of ['.git', '.wrangler', '**/*.md', '**/Documentation', 'wrangler.jsonc', '*.3mf', 'gerobak.zip']) {
    ok(ig.includes(p), '.assetsignore tidak memuat ' + p);
  }
});

t('main.html punya pengukur fps untuk uji HP', () => {
  const html = readFileSync(new URL('main.html', ROOT), 'utf8');
  ok(/fps=1/.test(html), 'penanda ?fps=1 hilang');
  ok(html.includes("fpsV+' fps"), 'chip fps tidak ada di hud()');
});

t('sw.js punya versi cache', () => {
  const sw = readFileSync(new URL('sw.js', ROOT), 'utf8');
  ok(/hirup-v\d+/.test(sw), 'const CACHE tanpa versi');
});

t('semua <script> inline di main.html bisa diparse', () => {
  const html = readFileSync(new URL('main.html', ROOT), 'utf8');
  const blocks = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  ok(blocks.length >= 2, 'blok script inline tidak ditemukan: ' + blocks.length);
  blocks.forEach((code, i) => {
    try { new Function(code); } catch (e) { throw new Error('blok #' + (i + 1) + ': ' + e.message); }
  });
});

// --- kualitas
t('profil kualitas: nama dikenal, fallback sedang', () => {
  eq(kualitas('rendah'), 'rendah', 'rendah ditolak');
  eq(kualitas('tinggi'), 'tinggi', 'tinggi ditolak');
  eq(kualitas('ngawur'), 'sedang', 'nama tak dikenal tidak jatuh ke sedang');
  eq(kualitas(undefined), 'sedang', 'undefined tidak jatuh ke sedang');
  for (const [n, q] of Object.entries(Q_PILIH)) {
    eq(q.length, 3, n + ': jumlah knob');
    ok(q[0] > 0.5 && q[0] <= 2, n + ': dpr di luar 0.5–2');
    ok(q[1] === 0 || q[1] === 1, n + ': bayangan bukan 0/1');
    ok(q[2] === 0 || q[2] === 1, n + ': genangan bukan 0/1');
  }
  ok(Q_PILIH.rendah[0] < Q_PILIH.sedang[0] && Q_PILIH.sedang[0] <= Q_PILIH.tinggi[0], 'dpr tidak naik dari rendah ke tinggi');
});

t('profil awal: HP kecil -> rendah, lainnya sedang', () => {
  eq(profilAwal(3, 390, true), 'rendah', 'iPhone 11');
  eq(profilAwal(2.75, 412, true), 'rendah', 'Android kecil');
  eq(profilAwal(2, 810, true), 'sedang', 'tablet');
  eq(profilAwal(2, 1440, false), 'sedang', 'laptop DPR 2');
  eq(profilAwal(1, 390, true), 'sedang', 'HP DPR 1: tidak perlu turun');
});

// --- aktivitas: kurir, botol, titipan, lapak
t('upah kurir naik dengan jarak, kelipatan 500, minimal 3000', () => {
  ok(upahKirim(2) === 3000, 'jarak sangat dekat harus 3000, dapat ' + upahKirim(2));
  ok(upahKirim(5) === 3500, 'jarak 5 harus 3500, dapat ' + upahKirim(5));
  for (const j of [10, 25, 40, 80]) ok(upahKirim(j) % 500 === 0, 'bukan kelipatan 500: ' + upahKirim(j));
  ok(upahKirim(80) > upahKirim(40) && upahKirim(40) > upahKirim(20), 'tidak naik monoton');
});

t('kurir: satu paket aktif, telat dibayar separuh', () => {
  const s = fresh();
  ok(mulaiKirim(s, 3, 40) === true, 'paket pertama ditolak');
  ok(s.kirim && s.kirim.ke === 3, 'tujuan salah');
  ok(mulaiKirim(s, 5, 10) === false, 'paket kedua seharusnya ditolak');
  const uang = s.uang, bayar = s.kirim.bayar;
  const upah = serahKirim(s);
  eq(upah, bayar, 'upah tepat waktu salah');
  eq(s.uang, uang + bayar, 'uang tidak bertambah');
  eq(s.kirim, null, 'paket tidak dilepas');
  eq(serahKirim(s), 0, 'serah tanpa paket harus 0');
  // telat: majukan waktu melewati batas
  ok(mulaiKirim(s, 3, 40), 'paket kedua ditolak');
  maju(s, s.kirim.batas - (s.day * 1440 + s.min) + 30);
  eq(serahKirim(s), Math.round(bayar * .5 / 500) * 500, 'denda telat salah');
});

t('botol: batas 20, tukar 1500 per botol', () => {
  const s = fresh();
  eq(s.botol, 0, 'awal botol');
  for (let i = 0; i < BOTOL_MAKS; i++) eq(ambilBotol(s), '', 'botol ke-' + i + ' ditolak');
  eq(s.botol, BOTOL_MAKS, 'jumlah botol');
  ok(ambilBotol(s) !== '', 'melewati batas seharusnya ditolak');
  const uang = s.uang;
  eq(jualBotol(s), BOTOL_MAKS * HARGA_BOTOL, 'hasil tukar salah');
  eq(s.uang, uang + BOTOL_MAKS * HARGA_BOTOL, 'uang tidak bertambah');
  eq(s.botol, 0, 'botol tidak dikosongkan');
  eq(jualBotol(s), 0, 'menukar tanpa botol harus 0');
});

t('titipan: hanya satu, serah butuh barang di tas', () => {
  const s = fresh();
  eq(mintaTitip(s, 1), '', 'titipan pertama ditolak');
  ok(s.titip && s.titip.i === 1, 'indeks titipan salah');
  ok(mintaTitip(s, 2) !== '', 'titipan kedua seharusnya ditolak');
  eq(serahTitip(s), 0, 'serah tanpa barang harus 0');
  ok(s.titip, 'titipan hilang padahal gagal');
  const item = s.titip.item, upah = s.titip.upah, uang = s.uang;
  s.tas[item] = 1;
  eq(serahTitip(s), upah, 'upah titipan salah');
  eq(s.uang, uang + upah, 'uang tidak bertambah');
  ok(!s.tas[item], 'barang tidak diambil dari tas');
  eq(s.titip, null, 'titipan tidak selesai');
});

t('lapak dadakan: harga 80%, beli lewat tx', () => {
  eq(hargaLapak('snack_cimol'), 6500, 'harga cimol salah');
  eq(hargaLapak('drink_es_teh'), 3000, 'harga es teh salah');
  const s = fresh();
  const uang = s.uang;
  eq(beliLapak(s, 'snack_cimol'), '', 'beli ditolak');
  eq(s.uang, uang - 6500, 'potongan harga salah');
  eq(s.tas.snack_cimol, 1, 'barang tidak masuk tas');
  s.tas = { snack_cimol: TAS_MAKS };
  eq(beliLapak(s, 'drink_es_teh'), 'Tas penuh.', 'tas penuh tidak ditolak');
});

t('rapikan: save lama tetap sah setelah field baru', () => {
  const lama = { v: 2, day: 4, min: 600, uang: 500000, hutang: 0, kenyang: 50, energi: 60, nid: 9, buku: [] };
  ok(sah(lama), 'save v2 lama seharusnya sah');
  rapikan(lama);
  eq(lama.botol, 0, 'botol tidak diisi');
  eq(lama.kirim, null, 'kirim tidak diisi');
  eq(lama.titip, null, 'titip tidak diisi');
  ok(sah(lama), 'setelah rapikan harus tetap sah');
  ok(sah(fresh()), 'fresh() harus sah');
});

// --- URL produksi: jangan bergantung pada redirect 307
t('start_url dan precache memakai /main, bukan /main.html yang di-redirect', () => {
  const m = JSON.parse(readFileSync(new URL('manifest.json', ROOT), 'utf8'));
  eq(m.start_url, '/main', 'start_url harus /main');
  eq(m.scope, '/', 'scope harus /');
  const sw = readFileSync(new URL('sw.js', ROOT), 'utf8');
  ok(!sw.includes("'/main.html'"), "sw.js masih mem-precache '/main.html' (respons redirect, gagal di-cache)");
  ok(sw.includes("'/main'"), "sw.js harus mem-precache '/main'");
  const idx = readFileSync(new URL('index.html', ROOT), 'utf8');
  ok(!idx.includes('href="main.html"'), 'tautan halaman depan masih ke main.html');
});

t('uraiHapus hanya menerima id prop yang wajar', () => {
  eq(uraiHapus(null).length, 0, 'null harus kosong');
  eq(uraiHapus('bukan json').length, 0, 'json rusak harus kosong');
  eq(uraiHapus('{"a":1}').length, 0, 'bukan array harus kosong');
  eq(uraiHapus('[1,"gerobak@1,2",null,"x","bangku@-3.5,4"]').length, 2, 'penyaringan salah');
  eq(uraiHapus(JSON.stringify(Array(5000).fill('kursi@1,1'))).length, 4000, 'harus dipotong 4000');
});

t('uraiUbah: ubahan prop dunia divalidasi', () => {
  eq(Object.keys(uraiUbah(null)).length, 0, 'null harus kosong');
  eq(Object.keys(uraiUbah('[]')).length, 0, 'array harus ditolak');
  eq(Object.keys(uraiUbah('{"bukan-id":{"x":1}}')).length, 0, 'id liar harus ditolak');
  const u = uraiUbah('{"gerobak@1,2":{"x":"a","z":3,"r":0.5},"tong@0,0":{"r":1}}');
  eq(Object.keys(u).length, 2, 'jumlah entri salah');
  eq(u['gerobak@1,2'].x, undefined, 'x bukan angka harus dibuang');
  eq(u['gerobak@1,2'].z, 3, 'z hilang');
  eq(u['gerobak@1,2'].r, 0.5, 'r hilang');
});

// --- editor peta
t('peta: draf menang hanya selama rev sama', () => {
  const draf = JSON.stringify({ rev: 0, hapus: ['rumah@1.0,2.0'], ubah: {}, tambah: [] });
  eq(pilihPeta({ rev: 0 }, draf).hapus.length, 1, 'rev sama pakai draf');
  eq(pilihPeta({ rev: 5 }, draf).hapus.length, 0, 'berkas baru mengalahkan draf');
  eq(pilihPeta(undefined, null).tambah, null, 'kosong pakai susunan bawaan');
});

t('peta: simpanan lama terbawa, berkas bolak-balik', () => {
  const k = pilihPeta({ rev: 0 }, null, { hapus: '["gerobak@1.0,2.0"]', ubah: null, tambah: null });
  eq(k.hapus[0], 'gerobak@1.0,2.0', 'hapus lama terbawa');
  const window = {};
  new Function('window', berkasPeta(k, 7))(window);
  eq(pilihPeta(window.PETA_EDIT, null).hapus[0], 'gerobak@1.0,2.0', 'berkas dibaca kembali');
});

t('uraiPeta menolak data rusak', () => {
  eq(uraiPeta(null), null, 'null harus null');
  eq(uraiPeta(''), null, 'kosong harus null');
  eq(uraiPeta('{bukan json'), null, 'json rusak harus null');
  eq(uraiPeta('{"j":"tong"}'), null, 'bukan array harus null');
  eq(uraiPeta('[]'), null, 'array kosong harus null');
  eq(uraiPeta('[{"j":"naga","x":1,"z":2}]'), null, 'jenis tak dikenal harus null');
  ok(['ronda','spanduk','bakso','nasgor','pecel','sate','bubur','cuanki'].every(j => JENIS_EDIT.includes(j)), 'jenis wajib ada');
});

t('uraiPeta menyaring dan membatasi, petaTeks bolak-balik', () => {
  const b = uraiPeta('[{"j":"tong","x":5,"z":6},{"j":"xxx","x":1,"z":1},{"j":"bak","x":"a","z":2},{"j":"bak","x":300,"z":0}]');
  eq(b.length, 1, 'harus tersisa 1 entri sah');
  eq(b[0].j, 'tong', 'jenis salah');
  eq(b[0].x, 5, 'x salah');
  const banyak = Array.from({ length: 300 }, () => ({ j: 'kursi', x: 1, z: 1 }));
  eq(uraiPeta(JSON.stringify(banyak)).length, 300, 'di bawah batas 400 harus utuh');
  eq(uraiPeta(JSON.stringify(Array.from({length:500},()=>({j:'kursi',x:1,z:1})))).length, 400, 'harus dipotong 400');
  const teks = petaTeks([{ j: 'gerobak', x: 12.3456, z: -7.89, g: {} }, { j: 'sampah', x: 1, z: 2 }]);
  const balik = uraiPeta(teks);
  eq(balik.length, 2, 'bolak-balik kehilangan entri');
  eq(balik[0].x, 12.3, 'pembulatan x salah');
  ok(!('g' in balik[0]), 'mesh tidak boleh ikut disimpan');
});

// --- alasan jalan-jalan
t('antar ke alamat: jatah 5, dibayar sekali', () => {
  const s = fresh();
  for (let i = 0; i < 5; i++) { ok(D.mulaiAntar(s, 'A', 1, 2, 40), 'ditolak'); ok(serahKirim(s) === D.upahAntar(40), 'upah'); }
  ok(!D.mulaiAntar(s, 'A', 1, 2, 40), 'jatah bocor');
  eq(serahKirim(s), 0, 'dobel bayar');
});
t('jajanan, foto, dompet tidak bisa diklaim dua kali', () => {
  const s = fresh();
  ok(D.temuJajan(s, 'jajan_cuanki') && !D.temuJajan(s, 'jajan_cuanki'), 'jajan');
  for (let i = 0; i < 8; i++) D.catatFoto(s, i);
  eq(D.catatFoto(s, 0), 0, 'foto ulang');
  eq(s.uang, B.awal + 8 * 5000 + 50000, 'total foto');
  s.dompet = { bawa: false };
  ok(D.pungutDompet(s, 'kembali'), 'pungut');
  eq(D.kembalikanDompet(s), 15000, 'imbalan');
  eq(D.kembalikanDompet(s), 0, 'dobel');
});
t('save lama diisi field aktivitas', () => {
  const s = fresh(); delete s.jajan; delete s.foto; delete s.antarN; delete s.dompet;
  rapikan(s);
  ok(Array.isArray(s.jajan) && Array.isArray(s.foto) && s.antarN === 0 && s.dompet === null, 'kurang');
});

t('jadwal pedagang, pagi-sore dan sore-malam', () => {
  const { PEDAGANG, bukaPedagang } = D;
  ok(bukaPedagang('bubur', 300) && !bukaPedagang('bubur', 900), 'bubur');
  ok(bukaPedagang('nasgor', 1020) && bukaPedagang('nasgor', 1409) && !bukaPedagang('nasgor', 1410) && !bukaPedagang('nasgor', 0), 'nasgor');
  for (const [j, p] of Object.entries(PEDAGANG)) {
    ok(JENIS_EDIT.includes(j), j + ' tidak ada di editor');
    ok(p[3].every(i => ITEM[i]), j + ' barang tidak dikenal');
  }
});

t('quest: terima, langkah, klaim sekali saja', () => {
  const s = fresh();
  eq(D.terimaQuest(s, 'Q001'), '', 'terima');
  eq(D.jalankanLangkah(s, 'Q001'), '', 'bengkel');
  eq(D.jalankanLangkah(s, 'Q001'), '', 'dorong');
  eq(D.statusQuest(s, 'Q001'), 'siap', 'status');
  const u = s.uang;
  ok(D.klaimQuest(s, 'Q001') && !D.klaimQuest(s, 'Q001'), 'klaim dobel');
  eq(s.uang, u + 50000, 'hadiah');
  eq(D.statusQuest(s, 'Q001'), 'selesai', 'selesai');
});
t('quest kedaluwarsa, progres bertahan setelah save/load', () => {
  const s = fresh();
  D.terimaQuest(s, 'Q001'); D.jalankanLangkah(s, 'Q001');
  const r = rapikan(JSON.parse(JSON.stringify(s)));
  eq(r.q.Q001.i, 1, 'progres hilang');
  maju(r, 25 * 60);
  eq(D.statusQuest(r, 'Q001') === 'aktif', false, 'tidak kedaluwarsa');
});
t('quest harian reset, pilihan berbayar ditolak bila uang kurang', () => {
  const s = fresh();
  D.terimaQuest(s, 'D001'); eq(D.lakukan(s, 'mandi'), '', 'mandi');
  ok(D.klaimQuest(s, 'D001'), 'klaim'); s.day++;
  eq(D.statusQuest(s, 'D001'), 'tersedia', 'tidak reset');
  D.terimaQuest(s, 'Q008'); s.uang = 0;
  eq(D.jalankanLangkah(s, 'Q008', 0), 'Uang kurang.', 'bayar');
  eq(D.statusQuest(s, 'Q008'), 'aktif', 'maju tanpa bayar');
});
t('relasi sekali per hari, aktivitas berjatah, event maksimal 3', () => {
  const s = fresh();
  eq(D.interaksi(s, 'Dinda', 'sapa'), '', 'sapa'); eq(D.interaksi(s, 'Dinda', 'sapa'), 'Sudah hari ini.', 'dobel');
  eq(s.rel.Dinda, 1, 'poin');
  D.lakukan(s, 'bersih'); ok(D.lakukan(s, 'bersih') !== '', 'jatah');
  s.ev = {}; s.cd = {};
  eq(['macet', 'diskon', 'ultah', 'kumpul'].map(e => D.mulaiEvent(s, e)).filter(Boolean).length, 3, 'maks');
  eq(D.hargaKini(s, 'food_bakso'), 12000, 'diskon');
});
t('data quest sah', () => {
  for (const [id, q] of Object.entries(D.QUEST)) for (const l of q.langkah) {
    ok(l[0] !== 'act' || D.ACT[l[1]] || ['makan', 'sapa'].includes(l[1]), id + ' aktivitas');
    ok(l[0] !== 'beli' || ITEM[l[1]], id + ' barang');
  }
  for (let i = 0; i < 40; i++) { const s = fresh(); maju(s, 1440 * 3); ok(Object.keys(D.EVENT).filter(e => (s.ev[e] || 0) > s.day * 1440 + s.min).length <= 3, 'event'); }
});

t('easter egg sekali saja, jam terbatas, bonus lengkap', () => {
  const s = fresh();
  ok(D.temuEgg(s, 0) === 10000 && D.temuEgg(s, 0) === 0, 'dobel');
  s.min = 720; eq(D.temuEgg(s, 6), 0, 'di luar jam');
  for (let i = 1; i < D.EGG.length; i++) { s.min = i === 6 ? 0 : 360; D.temuEgg(s, i); }
  eq(s.uang, B.awal + D.EGG.length * 10000 + 100000, 'total');
});

// --- prolog
t('prolog: urutan penuh berakhir di hari 2 jam 07.00', () => {
  const s = fresh();
  eq(s.prolog, -1, 'save baru tanpa prolog');
  D.mulaiProlog(s);
  ok(!D.majuProlog(s, 'kamar'), 'langkah boleh diloncati');
  for (const id of ['kos', 'euis', 'kamar', 'warung']) ok(D.majuProlog(s, id, 5), id);
  eq(D.prologKini(s)[1], 'beli', 'harus beli');
  eq(beliItem(s, 'food_mie_instan'), '', 'beli gagal');
  ok(pakai(s, 'food_mie_instan'), 'makan gagal');
  for (const id of ['kasur', 'rumah']) ok(D.majuProlog(s, id, 10), id);
  ok(D.tidurProlog(s), 'tidur');
  eq(s.prolog, -1, 'prolog belum selesai'); eq(s.day, 2, 'hari'); eq(s.min, 420, 'jam');
});

t('prolog: sudah punya makanan, langkah beli dilewati', () => {
  const s = fresh(); D.mulaiProlog(s); s.tas.food_mie_instan = 1;
  for (const id of ['kos', 'euis', 'kamar', 'warung']) D.majuProlog(s, id);
  eq(D.prologKini(s)[1], 'makan', 'harus langsung makan');
});

t('prolog: save lama diisi -1', () => {
  const s = fresh(); delete s.prolog;
  eq(rapikan(s).prolog, -1, 'prolog');
});

// --- sinkron: kode & rev
t('rapiKode: normalisasi, tolak yang tidak sah', () => {
  eq(D.rapiKode(' abcd-2345 '), 'ABCD2345', 'huruf kecil, spasi, strip');
  eq(D.rapiKode('abcd2345'), 'ABCD2345', 'huruf kecil');
  eq(D.rapiKode('ABCD234'), '', 'kependekan');
  eq(D.rapiKode('ABCD23456'), '', 'kepanjangan');
  eq(D.rapiKode('ABCD234I'), '', 'I tidak ada di alfabet');
  eq(D.rapiKode('ABCD234O'), '', 'O tidak ada di alfabet');
  eq(D.rapiKode('ABCD2340'), '', '0 tidak ada di alfabet');
  eq(D.rapiKode(null), '', 'null');
});

t('bedaRev: rev server lebih tinggi = server menang', () => {
  eq(D.bedaRev(2, 3), 'server', 'naik');
  eq(D.bedaRev(3, 2), 'lokal', 'turun');
  eq(D.bedaRev(2, 2), 'sama', 'sama');
});

// --- hasil
if (fails.length) {
  console.error('GAGAL ' + fails.length + '/' + (pass + fails.length));
  for (const f of fails) console.error(' - ' + f);
  process.exit(1);
}
t('perabot: bayar sekali, tidak bisa dobel atau utang', () => {
  const s = fresh();
  eq(beliPerabot(s, 'tv'), 'Uang kurang.', 'TV terbeli tanpa uang');
  eq(beliPerabot(s, 'poster'), '', 'poster gagal');
  eq(s.uang, B.awal - PERABOT.poster[1], 'harga salah');
  eq(beliPerabot(s, 'poster'), 'Sudah punya.', 'dobel');
  eq(s.barang.length, 1, 'daftar barang');
});

t('kalender: 28 hari per bulan, 6 bulan per tahun', () => {
  const k = d => { const x = kalender(d); return [x.hari, x.tanggal, x.minggu, x.bulan, x.tahun].join(' '); };
  eq(k(1), 'Senin 1 1 Janbruari 1', 'hari pertama');
  eq(k(8), 'Senin 8 2 Janbruari 1', 'minggu kedua');
  eq(k(28), 'Minggu 28 4 Janbruari 1', 'akhir bulan');
  eq(k(29), 'Senin 1 1 Maril 1', 'ganti bulan');
  eq(k(169), 'Senin 1 1 Janbruari 2', 'ganti tahun');
});

t('profil: nama dibersihkan, rambut sesuai gender', () => {
  eq(rapiNama('  <img src=x>  Budi  '), 'img srcx Bud', 'tag tidak dibuang');
  eq(rapiNama("Siti  Nur'aini"), "Siti Nur'aini", 'nama wajar berubah');
  eq(rapiNama('   '), '', 'spasi saja');
  const s = rapiProfil({ gender: 'P', rambut: 'cepak', warnaRambut: 99 });
  eq(s.rambut, RAMBUT.P[0][0], 'rambut tidak cocok gender');
  eq(s.warnaRambut, 1, 'warna');
  eq(s.nama, '', 'nama kosong');
});

t('sapaan mengikuti nama dan gender', () => {
  eq(sebut({ nama: 'Budi', gender: 'L' }, '{kang} {nama}, {akang}'), 'Kang Budi, Akang', 'laki-laki');
  eq(sebut({ nama: 'Sari', gender: 'P' }, '{kang} {nama}, {akang}'), 'Teh Sari, Teteh', 'perempuan');
  eq(sebut({ nama: '$&', gender: 'L' }, '{nama}'), '$&', 'pola ganti ikut dieksekusi');
});

t('resolusi dinamis turun saat lambat, naik saat longgar, ada batas', () => {
  const { skalaBaru, SKALA_MIN } = D;
  eq(skalaBaru(1, 40, SKALA_MIN.rendah, true), .85, 'lambat');
  eq(skalaBaru(.72, 40, SKALA_MIN.rendah, true), .7, 'batas bawah');
  eq(skalaBaru(.85, 22, SKALA_MIN.rendah, true), .85, 'cukup, diam');
  eq(skalaBaru(.85, 16, SKALA_MIN.rendah, true), .95, 'longgar');
  eq(skalaBaru(.95, 16, SKALA_MIN.rendah, true), 1, 'batas atas');
  eq(skalaBaru(.85, 16, SKALA_MIN.rendah, false), .85, 'tidak boleh naik');
});

console.log('LOLOS ' + pass + ' tes domain');
