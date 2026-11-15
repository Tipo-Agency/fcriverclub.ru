// Скриншоты главной v6: node scripts/shots-home.cjs [out] — первый экран и кадры прокрутки 1440 и 390.
const { chromium } = require(process.env.HOME + '/Projects/sites/nautilus-zagorodny/.shot-tool/node_modules/playwright');
const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const OUT = process.argv[2] || __dirname + '/../docs/screens';
const ONLY = process.env.ONLY;
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [tag, vp, dsf] of [['1440', { width: 1440, height: 900 }, 1], ['390', { width: 390, height: 844 }, 2]]) {
    if (ONLY && ONLY !== tag) continue;
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dsf, isMobile: tag === '390', hasTouch: tag === '390' });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => console.log(tag, 'pageerror', e.message));
    p.on('console', (m) => m.type() === 'error' && console.log(tag, 'console', m.text().slice(0, 160)));
    await p.goto('http://localhost:8830/', { waitUntil: 'networkidle' });
    await p.evaluate(() => { try { localStorage.setItem('rc_cookie', '1'); } catch {} document.querySelector('[data-cookie]')?.remove(); });
    await p.waitForTimeout(1800);
    await p.screenshot({ path: `${OUT}/home-v6-${tag}-first.jpg`, type: 'jpeg', quality: 80 });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    let i = 0;
    for (let y = vp.height * 0.5; y < H; y += vp.height * (tag === '390' ? 0.9 : 0.6)) {
      await p.evaluate((v) => scrollTo(0, v), y);
      await p.waitForTimeout(900);
      await p.screenshot({ path: `${OUT}/home-v6-${tag}-s${String(++i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 62 });
    }
    console.log(tag, H, i);
    await ctx.close();
  }
  await b.close();
})();
