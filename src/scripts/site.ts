// Весь JS сайта: шапка, меню, окно заявки, форма, появление блоков, первый экран, уровни клуба, фильтр программ.
// Без библиотек: CSS-переходы, scroll-driven animations и IntersectionObserver.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Цели как на сайте «Наутилус Южный»: lead, lead_open, tel_click, messenger_click (+ map_open, lead_fail)
const GOALS: Record<string, string> = { phone_click: 'tel_click', wa_click: 'messenger_click' };
function goal(raw: string, params: Record<string, string> = {}) {
  const name = GOALS[raw] ?? raw;
  try {
    const ym = (window as any).ym;
    const id = Number(document.body.dataset.ym || 0);
    if (id && ym) ym(id, 'reachGoal', name, { page: location.pathname, ...params });
  } catch {
    /* аналитика не должна ломать страницу */
  }
}

/* ---------- UTM для заявки ---------- */
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'yclid', 'gclid'];
try {
  const q = new URLSearchParams(location.search);
  if (!sessionStorage.getItem('rc_attr') || KEYS.some((k) => q.get(k))) {
    const d: Record<string, string> = { landing: location.pathname + location.search, referrer: document.referrer };
    KEYS.forEach((k) => q.get(k) && (d[k] = q.get(k)!.slice(0, 200)));
    sessionStorage.setItem('rc_attr', JSON.stringify(d));
  }
} catch {
  /* приватный режим */
}
const attribution = () => {
  try {
    return JSON.parse(sessionStorage.getItem('rc_attr') || '{}');
  } catch {
    return {};
  }
};

/* ---------- Шапка ---------- */
const hdr = document.querySelector<HTMLElement>('[data-hdr]');
const mbar = document.querySelector<HTMLElement>('[data-mbar]');
const hero = document.querySelector<HTMLElement>('[data-hero]');
const heroFrame = document.querySelector<HTMLElement>('.hero-frame');
const cssScroll = CSS.supports('animation-timeline: scroll()');
let lastY = scrollY;
function onScroll() {
  const y = scrollY;
  const solidAt = hero ? hero.offsetHeight - innerHeight - 40 : 40;
  hdr?.classList.toggle('is-solid', y > solidAt);
  hdr?.classList.toggle('is-hidden', y > Math.max(solidAt, 300) + 200 && y > lastY + 4);
  if (y < lastY - 4 || y < solidAt) hdr?.classList.remove('is-hidden');
  mbar?.classList.toggle('is-on', y > innerHeight * 0.6);
  if (heroFrame && !cssScroll && !reduce) heroFrame.style.setProperty('--p', String(Math.min(1, Math.max(0, y / (innerHeight * 0.55)))));
  lastY = y;
}
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    onScroll();
    ticking = false;
  });
}, { passive: true });
onScroll();

/* ---------- Меню ---------- */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
function setMenu(open: boolean) {
  menu?.classList.toggle('is-open', open);
  menu?.setAttribute('aria-hidden', String(!open));
  openBtn?.setAttribute('aria-expanded', String(open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
}
openBtn?.addEventListener('click', () => setMenu(true));
document.querySelector('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

/* ---------- Окно заявки ---------- */
const dlg = document.querySelector<HTMLDialogElement>('[data-dialog]');
document.querySelectorAll<HTMLElement>('[data-lead]').forEach((b) =>
  b.addEventListener('click', () => {
    setMenu(false);
    if (!dlg) return;
    const t = dlg.querySelector<HTMLElement>('[data-form-title]');
    if (t && b.dataset.title) t.textContent = b.dataset.title;
    const block = dlg.querySelector<HTMLInputElement>('input[name=block]');
    if (block) block.value = b.dataset.lead || 'dialog';
    dlg.showModal();
    goal('lead_open', { block: b.dataset.lead || '' });
  }),
);
dlg?.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
dlg?.addEventListener('click', (e) => e.target === dlg && dlg.close());

/* ---------- Форма ---------- */
function digits(v: string) {
  let d = v.replace(/\D/g, '');
  if (d.startsWith('8')) d = '7' + d.slice(1);
  if (d && !d.startsWith('7')) d = '7' + d;
  return d.slice(0, 11);
}
function mask(v: string) {
  const p = digits(v).slice(1);
  if (!digits(v)) return '';
  let o = '+7';
  if (p.length) o += ' (' + p.slice(0, 3);
  if (p.length >= 3) o += ')';
  if (p.length > 3) o += ' ' + p.slice(3, 6);
  if (p.length > 6) o += '-' + p.slice(6, 8);
  if (p.length > 8) o += '-' + p.slice(8, 10);
  return o;
}
// Calltouch API: заявка с сайта. siteId и sessionId берём у загруженного скрипта Calltouch.
async function sendCalltouch(p: { name: string; phone: string; goal: string; block: string; page: string }) {
  const mod = document.body.dataset.ct;
  const ct = (window as any).ct;
  if (!mod || !ct) throw new Error('calltouch off');
  const params = ct('calltracking_params', mod) || {};
  if (!params.siteId) throw new Error('calltouch not ready');
  const body = new URLSearchParams({ fio: p.name, phoneNumber: digits(p.phone), subject: `Заявка с сайта: ${p.goal || p.block}`, requestUrl: location.href, sessionId: params.sessionId || '' });
  const res = await fetch(`https://api.calltouch.ru/calls-service/RestAPI/requests/${params.siteId}/register/`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body });
  if (!res.ok) throw new Error('calltouch ' + res.status);
}

document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"], a[href*="t.me"], a[href*="vk.com"]').forEach((a) => a.addEventListener('click', () => goal('messenger_click')));

document.querySelectorAll<HTMLFormElement>('[data-form]').forEach((form) => {
  const opened = Date.now();
  const phone = form.querySelector<HTMLInputElement>('input[name=phone]')!;
  const name = form.querySelector<HTMLInputElement>('input[name=name]')!;
  const consent = form.querySelector<HTMLInputElement>('input[name=consent]')!;
  const msg = form.querySelector<HTMLElement>('[data-form-msg]')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  phone.addEventListener('input', () => (phone.value = mask(phone.value)));
  phone.addEventListener('focus', () => !phone.value && (phone.value = '+7 ('));
  phone.addEventListener('blur', () => digits(phone.value).length <= 1 && (phone.value = ''));
  const set = (f: string, bad: boolean) => form.querySelector(`[data-field=${f}]`)?.classList.toggle('bad', bad);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.className = 'form-msg';
    const okName = name.value.trim().length >= 2;
    const okPhone = digits(phone.value).length === 11;
    set('name', !okName);
    set('phone', !okPhone);
    set('consent', !consent.checked);
    if (!okName) return name.focus();
    if (!okPhone) return phone.focus();
    if (!consent.checked) return consent.focus();
    const fd = new FormData(form);
    const payload = {
      name: name.value.trim(),
      phone: phone.value,
      goal: String(fd.get('goal') || ''),
      block: String(fd.get('block') || ''),
      website: String(fd.get('website') || ''),
      t: Date.now() - opened,
      page: location.pathname,
      attribution: attribution(),
    };
    btn.disabled = true;
    try {
      if (document.body.dataset.preview) {
        // Превью: заявка никуда не уходит, показываем благодарность
        form.classList.add('is-done');
        return;
      }
      // Заявка уходит в Calltouch (счётчик со старого сайта) и в цель Метрики «lead».
      await sendCalltouch(payload);
      form.classList.add('is-done');
      goal('lead', { block: payload.block });
    } catch {
      goal('lead_fail');
      msg.textContent = 'Не получилось отправить. Позвоните нам, пожалуйста.';
      msg.classList.add('is-err');
    } finally {
      btn.disabled = false;
    }
  });
});

document.querySelectorAll<HTMLElement>('[data-goal]').forEach((a) => a.addEventListener('click', () => goal(a.dataset.goal!)));

/* ---------- Появление блоков ---------- */
const io = new IntersectionObserver(
  (es) => es.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }),
  { rootMargin: '0px 0px -8% 0px' },
);
document.querySelectorAll('[data-rise]').forEach((el) => io.observe(el));

/* ---------- Карта по клику ---------- */
document.querySelectorAll<HTMLElement>('[data-map]').forEach((box) =>
  box.querySelector('button')?.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = box.dataset.map!;
    f.title = 'Карта: River Club';
    f.loading = 'lazy';
    box.append(f);
    goal('map_open');
  }),
);

/* ---------- Cookie ---------- */
const cookie = document.querySelector<HTMLElement>('[data-cookie]');
try {
  if (cookie && !localStorage.getItem('rc_cookie')) {
    // Показываем после первой прокрутки, чтобы не закрывать первый экран
    const showCookie = () => {
      if (scrollY > innerHeight * 0.8) {
        cookie.classList.add('is-on');
        removeEventListener('scroll', showCookie);
      }
    };
    addEventListener('scroll', showCookie, { passive: true });
    cookie.querySelector('[data-cookie-ok]')?.addEventListener('click', () => {
      localStorage.setItem('rc_cookie', '1');
      cookie.classList.remove('is-on');
    });
  }
} catch {
  /* без хранилища просто не показываем */
}

/* ---------- Уровни клуба: наведение на десктопе, нажатие на телефоне ---------- */
document.querySelectorAll<HTMLElement>('[data-levels]').forEach((root) => {
  const btns = [...root.querySelectorAll<HTMLButtonElement>('[data-lv]')];
  const panes = [...root.querySelectorAll<HTMLElement>('[data-pane]')];
  const show = (id: string) => {
    btns.forEach((b) => {
      const on = b.dataset.lv === id;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    panes.forEach((p) => p.classList.toggle('is-on', p.dataset.pane === id));
  };
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  btns.forEach((b) => {
    b.addEventListener('click', () => show(b.dataset.lv!));
    if (fine) b.addEventListener('mouseenter', () => show(b.dataset.lv!));
    b.addEventListener('focus', () => show(b.dataset.lv!));
  });
});

/* ---------- Предложение месяца: таймер и окончание ---------- */
document.querySelectorAll<HTMLElement>('[data-until]').forEach((box) => {
  const end = new Date(box.dataset.until!).getTime();
  const cells = box.querySelectorAll<HTMLElement>('[data-t]');
  const tick = () => {
    const left = end - Date.now();
    if (left <= 0) {
      box.classList.add('is-over');
      box.querySelectorAll<HTMLElement>('[data-live]').forEach((x) => (x.hidden = true));
      box.querySelectorAll<HTMLElement>('[data-over]').forEach((x) => (x.hidden = false));
      return;
    }
    const v = { d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60 };
    cells.forEach((c) => (c.textContent = String(v[c.dataset.t as 'd' | 'h' | 'm']).padStart(2, '0')));
    setTimeout(tick, 30000);
  };
  tick();
});

/* ---------- Детские программы: фильтр по возрасту ---------- */
document.querySelectorAll<HTMLElement>('[data-filter]').forEach((root) => {
  const btns = root.querySelectorAll<HTMLButtonElement>('[data-f]');
  const items = root.querySelectorAll<HTMLElement>('[data-groups]');
  btns.forEach((b) =>
    b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      items.forEach((it) => (it.hidden = b.dataset.f !== 'all' && !it.dataset.groups!.split('|').includes(b.dataset.f!)));
    }),
  );
  // Переход со старой карточки Тильды: /kids/#slug раскрывает программу
  if (location.hash) {
    const d = root.querySelector<HTMLDetailsElement>(`details#${CSS.escape(location.hash.slice(1))}`);
    if (d) d.open = true;
  }
});
