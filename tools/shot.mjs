// Potret layar game lewat Chrome DevTools Protocol.
// Butuh browser yang jalan dengan --remote-debugging-port=9222 dan server lokal di :8099.
// Pakai: node tools/shot.mjs <url> <keluar.png> [tunggu_ms] [js_sebelum_potret]
const [, , url, out, waitMs = '7000', js = '', afterMs = '2500'] = process.argv;
if (!url || !out) {
  console.error('pakai: node tools/shot.mjs <url> <keluar.png> [tunggu_ms] [js]');
  process.exit(1);
}
const { writeFileSync } = await import('node:fs');

const t = await (await fetch('http://127.0.0.1:9222/json/new?' + encodeURIComponent(url), { method: 'PUT' })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
let id = 0;
const tunggu = new Map();
const pesan = [];
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && tunggu.has(m.id)) { tunggu.get(m.id)(m.result ?? m.error); tunggu.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') pesan.push('EXCEPTION ' + JSON.stringify(m.params.exceptionDetails.text ?? '') + ' ' + (m.params.exceptionDetails.exception?.description || ''));
  if (m.method === 'Runtime.consoleAPICalled') pesan.push('console.' + m.params.type + ': ' + m.params.args.map(a => a.value ?? a.description ?? a.type).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') pesan.push('LOG ' + m.params.entry.text);
});
const kirim = (method, params = {}) => new Promise(r => { const i = ++id; tunggu.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await new Promise(r => ws.addEventListener('open', r, { once: true }));

await kirim('Runtime.enable');
await kirim('Log.enable');
await kirim('Network.enable');
// service worker akan menyajikan main.html dari cache lama; lewati supaya yang dipotret kode terbaru
await kirim('Network.setBypassServiceWorker', { bypass: true });
await kirim('Network.setCacheDisabled', { cacheDisabled: true });
await kirim('Network.clearBrowserCache');
await kirim('Page.enable');
await kirim('Page.reload', { ignoreCache: true });
await kirim('Emulation.setDeviceMetricsOverride', { width: 414, height: 896, deviceScaleFactor: 1, mobile: true });
await new Promise(r => setTimeout(r, Number(waitMs)));
if (js) { await kirim('Runtime.evaluate', { expression: js, awaitPromise: false }); await new Promise(r => setTimeout(r, Number(afterMs))); }
const shot = await kirim('Page.captureScreenshot', { format: 'png' });
if (!shot || !shot.data) { console.error('GAGAL potret:', JSON.stringify(shot)); process.exit(1); }
writeFileSync(out, Buffer.from(shot.data, 'base64'));
const info = await kirim('Runtime.evaluate', { expression: 'JSON.stringify({w:innerWidth,h:innerHeight,dpr:devicePixelRatio,fpsChip:document.querySelector("#hud")?.textContent||""})', returnByValue: true });
console.log('tersimpan', out);
console.log('halaman:', info?.result?.value);
const ttl = await kirim('Runtime.evaluate', { expression: 'document.title', returnByValue: true });
console.log('judul:', ttl?.result?.value);
console.log(pesan.length ? 'pesan:\n' + pesan.slice(0, 12).join('\n') : 'pesan: (bersih)');
ws.close();
await fetch('http://127.0.0.1:9222/json/close/' + t.id);
