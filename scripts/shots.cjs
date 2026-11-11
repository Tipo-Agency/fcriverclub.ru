// Скриншоты для проверки качества: node scripts/shots.cjs [base] — кладёт в docs/screens/.
// Нужен playwright (берём из ~/Projects/sites/nautilus-zagorodny/.shot-tool) и chromium headless shell из кэша.
const { chromium } = require(process.env.PW || process.env.HOME + '/Projects/sites/nautilus-zagorodny/.shot-tool/node_modules/playwright');
const BASE = process.argv[2] || 'http://localhost:8830';
const PAGES = (process.env.PAGES || '/,/zones/pools/,/kids/').split(',');
const OUT = __dirname + '/../docs/screens/';
const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  for (const [tag, vp, dsf] of [['desktop', { width: 1440, height: 900 }, 1], ['mobile', { width: 390, height: 844 }, 2]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dsf, hasTouch: tag === 'mobile', isMobile: tag === 'mobile' });
    for (const path of PAGES) {
      const p = await ctx.newPage();
      await p.goto(BASE + path, { waitUntil: 'networkidle' });
      await p.waitForTimeout(2600);
      const name = path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
      await p.screenshot({ path: `${OUT}${name}-${tag}-first.jpg`, type: 'jpeg', quality: 72 });
      // Прокрутка вниз, чтобы сработали появления, затем снимок целиком
      const h = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 500) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(90); }
      await p.waitForTimeout(1200);
      await p.evaluate(() => { document.querySelectorAll('[data-rise]').forEach((e) => e.classList.add('is-in')); scrollTo(0, 0); const st = document.createElement('style'); st.textContent = '.hdr,.mbar,.cookie{display:none!important}.hero{height:auto!important}.hero-sticky{position:relative!important;height:' + innerHeight + 'px!important}.hero-frame{--p:0!important;animation:none!important}'; document.head.append(st); });
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${OUT}${name}-${tag}-full.jpg`, type: 'jpeg', quality: 62, fullPage: true });
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 0) console.log(`ГОРИЗОНТАЛЬНЫЙ СКРОЛЛ ${tag} ${path}: +${over}px`);
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
})();
