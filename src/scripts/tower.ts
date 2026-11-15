// 3D-модель «От парка до крыши»: пять уровней клуба шестигранными плитами, как знак River Club.
// three.js грузится только на главной и только если блок дошёл до экрана (/vendor/three.module.min.js).
// Мышью клуб вращается, наведённый уровень поднимается. Без WebGL остаётся статичная картинка-заглушка.
/* eslint-disable @typescript-eslint/no-explicit-any */
export interface TowerLevel { id: string; n: string; name: string }
export interface TowerOpts {
  levels: TowerLevel[]; // снизу вверх
  tops: string[]; sides: string[]; edge: string; ink: string; pattern: string; trees: string;
  onHover?: (i: number) => void;
}

const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

function top(THREE: any, L: TowerLevel, i: number, o: TowerOpts) {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d')!;
  x.fillStyle = o.tops[i]; x.fillRect(0, 0, S, S);
  x.save(); x.translate(S / 2, S / 2);
  x.strokeStyle = o.pattern; x.fillStyle = o.pattern; x.lineWidth = 9;
  if (L.id === 'water') for (let k = -6; k <= 6; k++) { x.beginPath(); for (let t = -540; t <= 540; t += 18) x.lineTo(t, k * 76 + Math.sin(t / 55) * 16); x.stroke(); }
  if (L.id === 'fit') for (let k = -9; k <= 9; k++) { x.beginPath(); x.moveTo(k * 80 - 600, -600); x.lineTo(k * 80 + 600, 600); x.stroke(); }
  if (L.id === 'kids') for (let r = 64; r < 540; r += 64) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
  if (L.id === 'park') for (let k = 0; k < 110; k++) { const a = k * 2.399, r = 28 * Math.sqrt(k) + 30; x.beginPath(); x.arc(Math.cos(a) * r, Math.sin(a) * r, 13, 0, 7); x.fill(); }
  if (L.id === 'roof') for (let k = -7; k <= 7; k++) x.fillRect(k * 72 - 10, -540, 20, 1080);
  x.restore();
  x.save(); x.translate(S / 2, S / 2); x.rotate(-Math.PI / 4);
  x.fillStyle = o.ink; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `600 ${L.name.length > 9 ? 108 : 136}px Oswald, 'Arial Narrow', sans-serif`;
  x.fillText(L.name.toUpperCase(), 0, 26);
  x.font = `500 64px Oswald, sans-serif`; x.fillText(L.n, 0, -104);
  x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export async function mountTower(host: HTMLElement, o: TowerOpts) {
  if (!hasGL()) return null;
  const url = '/vendor/three.module.min.js';
  const THREE: any = await import(/* @vite-ignore */ url);
  try { await document.fonts.load('600 100px Oswald'); } catch { /* шрифт не обязателен */ }
  const small = innerWidth < 760, live = !REDUCE && !small;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv: HTMLCanvasElement = renderer.domElement;
  cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';
  host.appendChild(cv);

  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  cam.position.set(12, 10, 12); cam.lookAt(0, 2.1, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 1.7));
  const sun = new THREE.DirectionalLight(0xffffff, 2.0); sun.position.set(6, 12, 3); scene.add(sun);

  const tower = new THREE.Group(); scene.add(tower);
  const R = [3.7, 2.95, 2.75, 2.55, 2.3], H = [0.32, 0.72, 0.72, 0.72, 0.5], GAP = 0.18;
  const slabs: { grp: any; mesh: any }[] = []; let y = 0;
  o.levels.forEach((L, i) => {
    const g = new THREE.CylinderGeometry(R[i], R[i], H[i], 6, 1);
    const side = new THREE.MeshLambertMaterial({ color: o.sides[i], flatShading: true });
    const m = new THREE.Mesh(g, [side, new THREE.MeshBasicMaterial({ map: top(THREE, L, i, o) }), side]);
    const grp = new THREE.Group(); grp.add(m);
    grp.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: o.edge })));
    grp.position.y = y + H[i] / 2; grp.userData = { base: grp.position.y, lift: 0, target: 0 };
    m.userData.i = i; slabs.push({ grp, mesh: m }); tower.add(grp);
    if (L.id === 'park') {
      const tg = new THREE.ConeGeometry(0.26, 0.75, 6), tm = new THREE.MeshLambertMaterial({ color: o.trees, flatShading: true });
      for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + 0.2, t = new THREE.Mesh(tg, tm); t.position.set(Math.cos(a) * (R[0] - 0.42), H[0] / 2 + 0.37, Math.sin(a) * (R[0] - 0.42)); grp.add(t); }
    }
    y += H[i] + GAP;
  });
  tower.rotation.y = 0.5;

  let dirty = true;
  const size = () => {
    const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false);
    const a = w / h, f = 6.2; cam.left = -f * a; cam.right = f * a; cam.top = f; cam.bottom = -f; cam.updateProjectionMatrix(); dirty = true; loop();
  };
  new ResizeObserver(size).observe(host);

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let hover = -1, base = -1, dragging = false, px = 0, rotT = tower.rotation.y, idle = 0;
  const lifts = () => { slabs.forEach((s, i) => { s.grp.userData.target = hover < 0 ? 0 : i > hover ? 1.6 : i === hover ? 0.5 : 0; }); dirty = true; loop(); };
  const pick = (e: PointerEvent) => {
    const r = cv.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, cam); const hit = ray.intersectObjects(slabs.map((s) => s.mesh))[0];
    return hit ? hit.object.userData.i as number : -1;
  };
  const setHover = (i: number) => { if (i === hover) return; hover = i; lifts(); o.onHover?.(i); };
  cv.addEventListener('pointerdown', (e) => { dragging = true; px = e.clientX; idle = 0; cv.style.cursor = 'grabbing'; if (e.pointerType !== 'mouse') setHover(pick(e)); });
  addEventListener('pointerup', () => { dragging = false; cv.style.cursor = 'grab'; });
  cv.addEventListener('pointermove', (e) => {
    if (dragging) { rotT += (e.clientX - px) * 0.008; px = e.clientX; loop(); return; }
    if (e.pointerType === 'mouse') { const i = pick(e); setHover(i < 0 ? base : i); }
  });
  cv.addEventListener('pointerleave', () => setHover(base));

  let visible = true, running = false;
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) loop(); }).observe(host);
  function loop() { if (running) return; running = true; requestAnimationFrame(frame); }
  function frame() {
    running = false;
    if (!visible) return;
    let moving = false;
    if (live && !dragging && ++idle > 60) rotT += 0.0018;
    const dr = rotT - tower.rotation.y; if (Math.abs(dr) > 1e-4) { tower.rotation.y += dr * 0.12; moving = true; }
    slabs.forEach((s) => { const u = s.grp.userData, d = u.target - u.lift; if (Math.abs(d) > 1e-3) { u.lift += d * 0.14; s.grp.position.y = u.base + u.lift; moving = true; } });
    if (moving || dirty) { renderer.render(scene, cam); dirty = false; }
    if (moving || live) loop();
  }
  size();
  return { hover: setHover, select(i: number) { base = i; setHover(i); }, spin(d: number) { rotT += d; loop(); } };
}
