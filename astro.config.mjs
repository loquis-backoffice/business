import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { LANGS, url, isPlaceholder } from './src/config.mjs';

// SITE_URL: indirizzo pubblico del sito (prova o definitivo), senza barra finale.
const site = process.env.SITE_URL || 'https://business.loquis.com';

// Pagine con testi ancora da fornire ("[…]"): fuori dalla mappa del sito finché non sono complete.
const json = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const cases = json('./src/data/cases.json').filter((c) => !c.draft);
const pending = LANGS.flatMap((l) => [
  ...(isPlaceholder(json(`./src/i18n/${l}.json`).legal.pending) ? ['privacy', 'cookie', 'accessibility'].map((k) => url(l, k)) : []),
  ...cases.filter((c) => (c.body[l] || c.body.it).some(isPlaceholder)).map((c) => url(l, 'cases', c.slug)),
]);

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: { '/': '/it/' },
  // Le versioni nelle altre lingue sono dichiarate (hreflang) in ogni pagina.
  integrations: [sitemap({ filter: (page) => !pending.includes(new URL(page).pathname) })],
});
