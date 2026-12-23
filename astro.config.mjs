import { defineConfig } from 'astro/config';
// The final address, used for shared links, canonical tags and the sitemap. Vercel fills it in by itself.
// Anywhere else, set SITE_URL, for example SITE_URL=https://example.com
const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
export default defineConfig({ site: host || undefined, trailingSlash: 'always', build: { inlineStylesheets: 'never' } });
