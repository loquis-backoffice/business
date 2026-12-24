import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL: indirizzo pubblico del sito (prova o definitivo), senza barra finale.
const site = process.env.SITE_URL || 'https://business.loquis.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: { '/': '/it/' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'it', locales: { it: 'it-IT', es: 'es-ES', en: 'en' } },
    }),
  ],
});
