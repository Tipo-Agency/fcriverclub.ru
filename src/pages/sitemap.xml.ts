// sitemap.xml: страницы сайта, рубрики и статьи блога
import { SITE_URL } from '../data/site';
import { zones } from '../data/zones';
import { posts, rubrics } from '../data/blog';

const BUILD = new Date().toISOString().slice(0, 10);

export async function GET() {
  const all = await posts();
  const urls: [string, string, string][] = [
    ['/', BUILD, '1.0'], ['/zones/', BUILD, '0.9'],
    ...zones.filter((z) => !z.href).map((z) => [`/zones/${z.slug}/`, BUILD, '0.9'] as [string, string, string]),
    ['/kids/', BUILD, '0.9'], ['/price/', BUILD, '0.8'], ['/trainers/', BUILD, '0.7'], ['/schedule/', BUILD, '0.7'], ['/contacts/', BUILD, '0.8'], ['/policy/', BUILD, '0.2'],
    ['/blog/', BUILD, '0.8'],
    ...Object.keys(rubrics).filter((r) => all.some((p) => p.data.rubric === r)).map((r) => [`/blog/${r}/`, BUILD, '0.6'] as [string, string, string]),
    ...all.map((p) => [`/blog/${p.id}/`, p.data.date.toISOString().slice(0, 10), '0.5'] as [string, string, string]),
  ];
  const body = urls.map(([p, d, pr]) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
