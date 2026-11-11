// Локальный статический сервер превью (порт 8830, все интерфейсы) + заглушка приёма заявок.
// TODO(заявки): /api/lead/ сейчас только отвечает ok и пишет строку в .local/leads.log. Никуда не пересылает.
import { createServer } from 'node:http';
import { readFile, stat, mkdir, appendFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const ROOT = new URL('../dist/', import.meta.url).pathname;
const PORT = Number(process.env.PORT || 8830);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon', '.json': 'application/json' };

async function file(p) {
  try { const s = await stat(p); if (s.isFile()) return p; if (s.isDirectory()) return file(join(p, 'index.html')); } catch {}
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname.startsWith('/api/lead')) {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', async () => {
      try {
        const d = JSON.parse(body || '{}');
        if (!d.website) {
          await mkdir(new URL('../.local/', import.meta.url), { recursive: true });
          await appendFile(new URL('../.local/leads.log', import.meta.url), JSON.stringify({ at: new Date().toISOString(), ...d }) + '\n');
        }
      } catch {}
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end('{"ok":true,"stub":true}');
    });
    return;
  }
  const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  if (!rel.endsWith('/') && !extname(rel) && (await file(join(ROOT, rel, 'index.html')))) {
    res.writeHead(301, { location: rel + '/' + url.search });
    return res.end();
  }
  const p = await file(join(ROOT, rel));
  if (!p) {
    res.writeHead(404, { 'content-type': TYPES['.html'] });
    return res.end(await readFile(join(ROOT, '404.html')).catch(() => 'Not found'));
  }
  const ext = extname(p);
  res.writeHead(200, { 'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=3600' });
  res.end(await readFile(p));
}).listen(PORT, '0.0.0.0', () => console.log(`River Club preview: http://localhost:${PORT}`));
