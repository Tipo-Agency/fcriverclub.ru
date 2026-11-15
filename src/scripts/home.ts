// Главная: раскрытие шестигранника первого экрана, уровни «от парка до крыши» по прокрутке,
// 3D-модель клуба, счётчики цифр, соты зон, лёгкий параллакс фото. Всё уважает prefers-reduced-motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desk = matchMedia('(min-width: 1000px)');
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- первый экран: --p 0…1 ---------- */
const hero = document.querySelector<HTMLElement>('[data-hm-hero]');
/* ---------- уровни ---------- */
const lv = document.querySelector<HTMLElement>('[data-hm-levels]');
const lvTexts = [...document.querySelectorAll<HTMLElement>('[data-lv-text]')];
const lvPhotos = [...document.querySelectorAll<HTMLElement>('[data-lv-ph]')];
const lvBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-lv-go]')];
let tower: { select(i: number): void } | null = null;
let cur = -1;
function showLevel(i: number) {
  if (i === cur) return;
  cur = i;
  lvTexts.forEach((el, k) => el.classList.toggle('is-on', k === i));
  lvPhotos.forEach((el, k) => el.classList.toggle('is-on', k === i));
  lvBtns.forEach((el, k) => el.classList.toggle('is-on', k === i));
  tower?.select(i);
}
lvBtns.forEach((b, i) => b.addEventListener('click', () => {
  if (!lv) return;
  const span = lv.offsetHeight - innerHeight;
  scrollTo({ top: lv.offsetTop + (span * (i + 0.5)) / lvBtns.length, behavior: reduce ? 'auto' : 'smooth' });
}));

/* ---------- параллакс фото ---------- */
const par = [...document.querySelectorAll<HTMLElement>('[data-par]')];

function frame() {
  const vh = innerHeight;
  if (hero && !reduce) {
    const r = hero.getBoundingClientRect();
    const span = hero.offsetHeight - vh;
    hero.style.setProperty('--p', clamp(-r.top / (span * 0.82)).toFixed(4));
  }
  if (lv && desk.matches && !reduce) {
    const r = lv.getBoundingClientRect();
    const span = lv.offsetHeight - vh;
    const p = clamp(-r.top / span);
    showLevel(Math.min(lvTexts.length - 1, Math.floor(p * lvTexts.length)));
  }
  if (!reduce) par.forEach((el) => {
    const r = el.getBoundingClientRect();
    const k = (r.top + r.height / 2 - vh / 2) / vh;
    el.style.translate = `0 ${(k * Number(el.dataset.par || 0)).toFixed(2)}%`;
  });
}
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
addEventListener('resize', frame);
frame();
showLevel(0);

/* ---------- 3D-модель: только на компьютере, когда блок рядом ---------- */
const towerHost = document.querySelector<HTMLElement>('[data-tower]');
if (towerHost && desk.matches && !reduce) {
  const io = new IntersectionObserver(async (es) => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    try {
      const { mountTower } = await import('./tower');
      const api = await mountTower(towerHost, {
        levels: JSON.parse(towerHost.dataset.levels || '[]'),
        tops: ['#2E7B57', '#F7F2E7', '#81E2E1', '#499D9C', '#EFE6D2'],
        sides: ['#1F5A3F', '#C9BB9C', '#4FA9A8', '#2F6F6E', '#BFAF8E'],
        edge: '#072D2E', ink: '#072D2E', pattern: 'rgba(7,45,46,.16)', trees: '#0D4D4C',
      });
      if (api) { tower = api; towerHost.classList.add('is-3d'); api.select(cur < 0 ? 0 : cur); }
    } catch (e) { console.warn('3D off', e); }
  }, { rootMargin: '600px 0px' });
  io.observe(towerHost);
}

/* ---------- цифры: счёт от нуля ---------- */
const nf = new Intl.NumberFormat('ru-RU');
const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')];
const cio = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  cio.unobserve(e.target);
  const el = e.target as HTMLElement, to = Number(el.dataset.count);
  if (reduce || !to) return;
  const t0 = performance.now(), dur = to > 100 ? 1600 : 900;
  const step = (t: number) => {
    const k = clamp((t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
    el.textContent = nf.format(v).replace(/ | /g, ' ');
    if (k < 1) requestAnimationFrame(step);
  };
  el.textContent = '0';
  requestAnimationFrame(step);
}), { threshold: 0.6 });
counters.forEach((c) => cio.observe(c));

/* ---------- соты: появление и связь со списком ---------- */
const combs = document.querySelector<HTMLElement>('[data-combs]');
if (combs) {
  const zio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { combs.classList.add('is-in'); zio.disconnect(); } }, { threshold: 0.15 });
  zio.observe(combs);
  const tiles = [...combs.querySelectorAll<HTMLElement>('[data-comb]')];
  const links = [...document.querySelectorAll<HTMLElement>('[data-comb-link]')];
  const hot = (i: number) => { tiles.forEach((t, k) => t.classList.toggle('is-hot', k === i)); links.forEach((l, k) => l.classList.toggle('is-hot', k === i)); };
  [...tiles, ...links].forEach((el) => {
    const i = Number(el.dataset.comb ?? el.dataset.combLink);
    el.addEventListener('mouseenter', () => hot(i));
    el.addEventListener('mouseleave', () => hot(-1));
    el.addEventListener('focus', () => hot(i));
  });
}
