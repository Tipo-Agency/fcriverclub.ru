import { SITE_URL } from '../data/site';
import { zones } from '../data/zones';

const BUILD = new Date().toISOString().slice(0, 10);
const pages = ['/', '/zones/', ...zones.filter((z) => !z.href).map((z) => `/zones/${z.slug}/`), '/price/', '/kids/', '/trainers/', '/schedule/', '/contacts/', '/policy/'];

export function GET() {
  const body = pages.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${BUILD}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
