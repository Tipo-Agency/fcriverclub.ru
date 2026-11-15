// Копия сборки dist/ под префиксом (по умолчанию /river/) для витрины nautilus.uchetgram.ru.
// node scripts/prefix-build.mjs [out] [prefix]   — out по умолчанию ~/Projects/sites/nautilus-showcase/river
// Переписывает корневые пути в html/css/js/xml: href/src/action, srcset, url(), meta refresh, /_astro и /vendor в JS.
import { readdir, readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';

const SRC = new URL('../dist/', import.meta.url).pathname;
const OUT = process.argv[2] || join(homedir(), 'Projects/sites/nautilus-showcase/river');
const P = (process.argv[3] || '/river/').replace(/\/?$/, '/');
const pre = P.slice(0, -1); // «/river»

const fix = (s, ext) => {
  if (ext === '.html' || ext === '.xml' || ext === '.svg') {
    s = s.replace(/\b(href|src|action|poster|data-src)=(["'])\/(?!\/)/g, `$1=$2${P}`);
    s = s.replace(/\bsrcset=(["'])([^"']*)\1/g, (_, q, v) => `srcset=${q}${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${P}`)}${q}`);
    s = s.replace(/(content=["']\d+;\s*url=)\/(?!\/)/gi, `$1${P}`);
  }
  if (ext === '.html' || ext === '.css') s = s.replace(/url\((["']?)\/(?!\/)/g, `url($1${P}`);
  if (ext === '.js' || ext === '.html') s = s.replace(/(["'`])\/(_astro|vendor|media|fonts)\//g, `$1${pre}/$2/`);
  return s;
};

async function walk(dir, rel = '') {
  for (const e of await readdir(join(dir, rel), { withFileTypes: true })) {
    const r = join(rel, e.name);
    if (e.isDirectory()) { await mkdir(join(OUT, r), { recursive: true }); await walk(dir, r); continue; }
    const ext = extname(e.name).toLowerCase();
    if (['.html', '.css', '.js', '.xml'].includes(ext)) await writeFile(join(OUT, r), fix(await readFile(join(dir, r), 'utf8'), ext));
    else await copyFile(join(dir, r), join(OUT, r));
  }
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await walk(SRC);
// превью: всегда закрыто от индексации
await writeFile(join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log('готово:', OUT, 'префикс', P);
