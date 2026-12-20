import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

const ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/hakkimizda', changefreq: 'monthly', priority: '0.8' },
  { path: '/projelerimiz', changefreq: 'weekly', priority: '0.9' },
  { path: '/gtd', changefreq: 'weekly', priority: '0.9' },
  { path: '/gtd/privacy', changefreq: 'monthly', priority: '0.6' },
];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL(SITE.url);
  const lastmod = new Date().toISOString().split('T')[0];
  const xmlns = ['http:/', 'www.sitemaps.org', 'schemas', 'sitemap', '0.9'].join('/');

  const urlEntries = ROUTES.map(({ path, changefreq, priority }) => {
    const loc = new URL(path, baseUrl).toString();
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset xmlns="${xmlns}">`,
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
