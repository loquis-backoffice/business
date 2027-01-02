import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { LANGS, url, isPlaceholder } from './src/config.mjs';
import { externalLinks } from './src/external-links.mjs';

// SITE_URL: indirizzo pubblico del sito (prova o definitivo), senza barra finale.
const site = process.env.SITE_URL || 'https://business.loquis.com';

// Pagine con testi ancora da fornire ("[…]"): fuori dalla mappa del sito finché non sono complete.
const json = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const cases = json('./src/data/cases.json').filter((c) => !c.draft);
const pending = LANGS.flatMap((l) => [
  ...cases.filter((c) => (c.body[l] || c.body.it).some(isPlaceholder)).map((c) => url(l, 'cases', c.slug)),
]);

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Le versioni nelle altre lingue sono dichiarate (hreflang) in ogni pagina.
  integrations: [sitemap({ filter: (page) => new URL(page).pathname !== '/' && !pending.includes(new URL(page).pathname) }), externalLinks(site)],
});
