import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

const PAGES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/gtd', changefreq: 'weekly', priority: '0.9' },
  { path: '/projelerimiz', changefreq: 'weekly', priority: '0.8' },
  { path: '/hakkimizda', changefreq: 'monthly', priority: '0.7' },
  { path: '/gtd/privacy', changefreq: 'monthly', priority: '0.6' },
];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() ?? SITE.url).replace(/\/$/, '');
  const lastmod = '2026-12-20';
  const xmlns = ['http:/', 'www.sitemaps.org', 'schemas', 'sitemap', '0.9'].join('/');

  const urls = PAGES.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="${xmlns}">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
