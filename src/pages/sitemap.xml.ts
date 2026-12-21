// Gera o sitemap.xml (lista de páginas para o Google)
import { artigos } from '../lib/artigos';
import { site, menu } from '../config/site';

export function GET() {
  const caminhos = [...menu.map((m) => m.href), ...artigos.map((a) => `/conteudos/${a.slug}/`)];
  const urls = caminhos.map((c) => `  <url><loc>${new URL(c, site.dominio).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
