import type { APIRoute } from 'astro';
import { topicSlugs } from '../data/topics';

const indexPages = Object.keys(import.meta.glob('/src/pages/**/index.astro'))
  .map((file) => file.replace('/src/pages', '').replace('index.astro', ''));

export const GET: APIRoute = ({ site, url }) => {
  const paths = [...new Set([...indexPages, ...topicSlugs().map((slug) => `/${slug}/`)])].sort();
  const locations = paths.map((path) => `<url><loc>${new URL(path, site ?? url.origin).href}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${locations}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
