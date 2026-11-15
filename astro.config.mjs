import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';

// Старые адреса Тильды сохраняем: /police → /policy/, карточки детских программ → якорь на /kids/.
const kids = JSON.parse(readFileSync(new URL('./src/data/kids-programs.json', import.meta.url), 'utf8'));
// Старые адреса сайта на Тильде → новые страницы (301 при выкладке через nginx, здесь страницы-редиректы)
const redirects = { '/police': '/policy/', '/kids': '/kids/', '/fitness': '/zones/', '/spa': '/zones/thermal/', '/pool': '/zones/pools/', '/basseyn': '/zones/pools/', '/news': '/blog/', '/contacts': '/contacts/' };
for (const p of kids) redirects[p.old] = `/kids/#${p.slug}`;

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://fcriverclub.ru',
  trailingSlash: 'always',
  output: 'static',
  redirects,
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
  server: { port: 8831 },
});
