// Соты зон: появление и подсветка вместе со списком рядом (главная, страница зон, страницы зон).
document.querySelectorAll<HTMLElement>('[data-combs]').forEach((combs) => {
  const zio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { combs.classList.add('is-in'); zio.disconnect(); } }, { threshold: 0.12 });
  zio.observe(combs);
  const scope = combs.closest('section') ?? document;
  const tiles = [...combs.querySelectorAll<HTMLElement>('[data-comb]')];
  const links = [...scope.querySelectorAll<HTMLElement>('[data-comb-link]')];
  const hot = (i: number) => {
    tiles.forEach((t, k) => t.classList.toggle('is-hot', k === i));
    links.forEach((l, k) => l.classList.toggle('is-hot', k === i));
  };
  [...tiles, ...links].forEach((el) => {
    const i = Number(el.dataset.comb ?? el.dataset.combLink);
    el.addEventListener('mouseenter', () => hot(i));
    el.addEventListener('mouseleave', () => hot(-1));
    el.addEventListener('focus', () => hot(i));
  });
});
