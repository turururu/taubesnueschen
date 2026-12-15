#!/usr/bin/env node
/* Lokaler Dev-Server ohne Abhängigkeiten (nur Node >= 18):
   statischer Server fürs Repo-Root, kein Cache, Live-Reload per SSE.
   Das Reload-Snippet wird nur hier injiziert – die committete index.html
   und GitHub Pages bleiben unverändert.
   Aufruf:  node tools/serve.mjs [--port 8000] [--host 127.0.0.1] */
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, normalize, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : dflt;
};
const PORT = Number(opt('--port', process.env.PORT || 8000));
const HOST = opt('--host', '127.0.0.1');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.json': 'application/json',
  '.md': 'text/markdown; charset=utf-8',
};
const RELOAD_SNIPPET = `<script>new EventSource('/__livereload').onmessage=()=>location.reload()</script>`;
const clients = new Set();
function broadcast() {
  for (const res of clients) res.write('data: changed\n\n');
}

// Änderungen per Polling erkennen (kleines Repo, plattformunabhängig)
const snapshot = new Map();
async function scan(dir, prefix = '') {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const rel = prefix ? prefix + '/' + e.name : e.name;
    const full = join(dir, e.name);
    if (e.isDirectory()) await scan(full, rel);
    else {
      try { const s = await stat(full); snapshot.set(rel, s.mtimeMs + ':' + s.size); } catch {}
    }
  }
}
await scan(ROOT);
setInterval(async () => {
  const before = new Map(snapshot);
  await scan(ROOT);
  let changed = before.size !== snapshot.size;
  if (!changed) for (const [k, v] of snapshot) if (before.get(k) !== v) { changed = true; break; }
  if (changed && clients.size) broadcast();
}, 400);

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/__livereload') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write('data: connected\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  let rel = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
  const file = normalize(join(ROOT, rel));
  if (file !== ROOT && !file.startsWith(ROOT + sep)) { res.writeHead(403); return res.end('Forbidden'); }
  try {
    const st = await stat(file);
    if (!st.isFile()) throw new Error('not a file');
    let body = await readFile(file);
    const type = MIME[extname(file).toLowerCase()] || 'application/octet-stream';
    if (type.startsWith('text/html')) {
      body = Buffer.from(body.toString('utf8').replace('</body>', RELOAD_SNIPPET + '</body>'), 'utf8');
    }
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Nicht gefunden: ' + rel);
  }
});
server.listen(PORT, HOST, () => {
  console.log(`TaubesNüsschen dev server: http://${HOST}:${PORT}/ (Ctrl+C beendet)`);
});
process.on('SIGINT', () => server.close(() => process.exit(0)));
