import { SITE_URL, PREVIEW } from '../data/site';

// Пока PREVIEW: закрыто целиком. На запуске PREVIEW = false в src/data/site.ts
export function GET() {
  const rules = PREVIEW ? 'Disallow: /' : 'Allow: /\nDisallow: /api/';
  return new Response(`User-agent: *\n${rules}\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
