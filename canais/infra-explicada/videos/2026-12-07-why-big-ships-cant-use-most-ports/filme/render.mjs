// Render do filme em frames -> mp4 sem áudio. Uso: node render.mjs <saida.mp4> [t0] [t1] [fps]
import { createRequire } from 'node:module';
const { chromium } = createRequire((process.env.NODE_PATH || '/usr/lib/node_modules') + '/_')('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
const [out, a, b, f] = process.argv.slice(2); const FPS = +(f || 24);
const root = path.dirname(new URL(import.meta.url).pathname);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p.endsWith('/') ? p + 'index.html' : p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
await new Promise(r => srv.on('listening', r));
const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--no-sandbox'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('pageerror', e => console.error('PAGEERR', e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html${process.env.Q || ''}`);
await pg.waitForFunction('window.READY === true', null, { timeout: 60000 });
const dur = await pg.evaluate('window.DUR'); const t0 = +(a ?? 0), t1 = +(b ?? dur);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const n0 = Math.round(t0 * FPS), n1 = Math.round(t1 * FPS);
for (let n = n0; n < n1; n++) {
  const url = await pg.evaluate(async t => { await window.render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, n / FPS);
  if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  if (n % 240 === 0) console.error('frame', n, '/', n1);
}
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await br.close(); srv.close();
