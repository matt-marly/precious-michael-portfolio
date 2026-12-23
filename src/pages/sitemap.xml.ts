import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { nav } from '../data/site';
export const GET: APIRoute = ({ site }) => {
  const paths = [...nav.map((n) => n.href), ...projects.map((p) => `/work/${p.slug}/`)];
  const urls = site ? paths.map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join('') : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'content-type': 'application/xml' } });
};
