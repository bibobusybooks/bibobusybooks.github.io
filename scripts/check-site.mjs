// Checks the built site (dist/) the way GitHub Pages serves it, under the /bibo-busy-books/ base path.
//   node scripts/check-site.mjs            -> link check + screenshots (website/screenshots/*.png)
//   node scripts/check-site.mjs --links    -> link check only
// Plain Node (22+), no extra packages. Screenshots use headless Chrome with its own profile in %TEMP%.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, existsSync, statSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, '..', 'dist');
const SHOTS = join(HERE, '..', '..', 'screenshots');
const BASE = '/bibo-busy-books';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };

// resolve a URL path to a file in dist like GitHub Pages does (dir -> index.html), or null
function resolvePath(p) {
  if (!p.startsWith(BASE + '/') && p !== BASE) return null;
  let rel = decodeURIComponent(p.slice(BASE.length)) || '/';
  let f = join(DIST, rel);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  else if (!existsSync(f) && existsSync(f + '.html')) f = f + '.html';
  return existsSync(f) && statSync(f).isFile() ? f : null;
}

// ---- 1. link check ----
const htmlFiles = [];
const walk = (d) => readdirSync(d).forEach((n) => { const f = join(d, n); statSync(f).isDirectory() ? walk(f) : n.endsWith('.html') && htmlFiles.push(f); });
walk(DIST);
let bad = 0, checked = 0;
const placeholders = new Set();
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const urls = [...html.matchAll(/\s(?:href|src|action|data-src|srcset|data-srcset)="([^"]+)"/g)].flatMap((m) =>
    m[0].includes('srcset=') ? m[1].split(',').map((s) => s.trim().split(/\s+/)[0]) : [m[1]]
  );
  for (const u of urls) {
    if (/^(https?:|mailto:|data:|tel:)/.test(u)) continue;
    if (u.startsWith('#')) { if (/^#[A-Z]/.test(u)) placeholders.add(u); continue; }
    checked++;
    const path = u.split('#')[0].split('?')[0];
    if (!path.startsWith('/')) { console.log(`RELATIVE  ${relative(DIST, f)} -> ${u}`); bad++; continue; }
    if (!resolvePath(path)) { console.log(`BROKEN    ${relative(DIST, f)} -> ${u}`); bad++; }
  }
}
console.log(`Links: ${checked} internal checked in ${htmlFiles.length} pages, ${bad} broken.`);
if (placeholders.size) console.log(`Placeholders still in the site: ${[...placeholders].join(', ')}`);
if (process.argv.includes('--links')) process.exit(bad ? 1 : 0);

// ---- 2. static server on a free port ----
const server = createServer((req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  if (p === BASE) { res.writeHead(301, { Location: BASE + '/' }); return res.end(); }
  const f = resolvePath(p);
  if (!f) { res.writeHead(404, { 'Content-Type': TYPES['.html'] }); return res.end(readFileSync(join(DIST, '404.html'))); }
  res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const origin = `http://127.0.0.1:${PORT}`;
console.log(`Serving dist at ${origin}${BASE}/`);

// ---- 3. screenshots with headless Chrome (CDP) ----
mkdirSync(SHOTS, { recursive: true });
const PAGES = [['home', '/'], ['book', '/books/kinder-ready/'], ['free-sampler', '/free-sampler/'], ['free-sampler-thanks', '/free-sampler/#thanks'], ['about', '/about/'], ['contact', '/contact/'], ['privacy', '/privacy/'], ['404', '/nope/']];
const SIZES = [{ name: 'desktop', width: 1440, scale: 1, mobile: false }, { name: 'mobile', width: 390, scale: 2, mobile: true }];
const CDP = 9334;
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${CDP}`, `--user-data-dir=${join(tmpdir(), 'bb-chrome-site')}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${CDP}/json`)).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const wait = new Map(); const errors = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text); if (m.method === 'Network.loadingFailed') errors.push('load failed ' + m.params.errorText); if (m.method === 'Network.responseReceived' && m.params.response.status >= 400 && !m.params.response.url.includes('/nope/')) errors.push(`${m.params.response.status} ${m.params.response.url}`); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Runtime.enable'); await send('Network.enable');

for (const [name, path] of PAGES) for (const s of SIZES) {
  errors.length = 0;
  await send('Emulation.setDeviceMetricsOverride', { width: s.width, height: 900, deviceScaleFactor: s.scale, mobile: s.mobile });
  await send('Page.navigate', { url: 'about:blank' });
  await send('Page.navigate', { url: origin + BASE + path });
  await sleep(900);
  await evalJs(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } scrollTo(0, 0); })()`);
  await evalJs('document.fonts.ready.then(() => Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))))');
  const info = await evalJs(`({ h: document.documentElement.scrollHeight, font: document.fonts.check("700 16px Poppins"),
    overflowX: document.documentElement.scrollWidth > innerWidth,
    wide: [...document.querySelectorAll('body *')].filter(e => { if (e.closest('.hp')) return false; const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1) && getComputedStyle(e).position !== 'absolute'; }).slice(0, 5).map(e => e.tagName + '.' + e.className),
    brokenImgs: [...document.images].filter(i => !i.naturalWidth).map(i => i.src) })`);
  await send('Emulation.setDeviceMetricsOverride', { width: s.width, height: info.h, deviceScaleFactor: s.scale, mobile: s.mobile });
  await sleep(400);
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  const out = join(SHOTS, `${name}-${s.name}.png`);
  writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
  console.log(`${name}-${s.name}.png h=${info.h} poppins=${info.font} overflowX=${info.overflowX}${info.wide.length ? ' wide=' + info.wide.join(',') : ''}${info.brokenImgs.length ? ' BROKEN IMG ' + info.brokenImgs.join(',') : ''}${errors.length ? ' ERRORS ' + errors.join(' | ') : ''}`);
}
// form test: with the placeholder URL the forms must say "Form not connected yet"
for (const [path, fill] of [['/free-sampler/', "document.querySelector('#page-sampler input[type=email]').value='test@example.com'; document.querySelector('#page-sampler input[name=consent]').checked=true; document.querySelector('#page-sampler button[type=submit]').click();"], ['/contact/', "const f=document.querySelector('form[data-forms-url]'); f.name.value='Test'; f.email.value='test@example.com'; f.message.value='Hello'; f.querySelector('button[type=submit]').click();"]]) {
  await send('Page.navigate', { url: origin + BASE + path }); await sleep(800);
  await evalJs(fill); await sleep(300);
  console.log('Form test ' + path + ': ' + await evalJs("document.querySelector('.form-status:not([hidden])')?.textContent || '(no message)'"));
}
ws.close(); chrome.kill(); server.close();
