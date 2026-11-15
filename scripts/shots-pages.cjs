// node scripts/shots-pages.cjs <out> <path,...> [widths] — первый экран и кадры прокрутки страниц
const { chromium } = require(process.env.HOME + '/Projects/sites/nautilus-zagorodny/.shot-tool/node_modules/playwright');
const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const [OUT, paths, ws = '1440,390'] = process.argv.slice(2);
const FULL = !!process.env.FULL;
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const w of ws.split(',').map(Number)) {
    const mob = w < 700;
    const ctx = await b.newContext({ viewport: { width: w, height: mob ? 844 : 900 }, deviceScaleFactor: mob ? 2 : 1, isMobile: mob, hasTouch: mob });
    await ctx.addInitScript(() => { try { localStorage.setItem('rc_cookie', '1'); } catch {} });
    for (const path of paths.split(',')) {
      const p = await ctx.newPage();
      p.on('pageerror', (e) => console.log(w, path, 'pageerror', e.message));
      p.on('console', (m) => m.type() === 'error' && console.log(w, path, 'console', m.text().slice(0, 140)));
      const r = await p.goto('http://localhost:8830' + path, { waitUntil: 'networkidle' });
      if (r.status() >= 400) console.log(w, path, 'HTTP', r.status());
      await p.evaluate(() => document.querySelector('[data-cookie]')?.remove());
      await p.waitForTimeout(1200);
      const name = (path.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home') + '-' + w;
      await p.screenshot({ path: `${OUT}/${name}-0.jpg`, type: 'jpeg', quality: 62 });
      const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (ov > 1) console.log(w, path, 'HORIZONTAL OVERFLOW', ov);
      if (FULL) {
        const H = await p.evaluate(() => document.documentElement.scrollHeight);
        let i = 0;
        for (let y = 700; y < H - 200; y += mob ? 760 : 820) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(650); await p.screenshot({ path: `${OUT}/${name}-${++i}.jpg`, type: 'jpeg', quality: 55 }); }
      }
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
})();
