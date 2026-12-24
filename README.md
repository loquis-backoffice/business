# Loquis Business – sito

Sito statico in tre lingue (italiano, spagnolo, inglese) costruito con Astro. Tutti i testi sono già
nell'HTML: le pagine si leggono anche senza JavaScript.

## Comandi

    npm install
    npm run dev          # anteprima in locale
    npm run build        # genera il sito nella cartella dist/
    npm run check:news   # controlla il file delle notizie

## Pubblicazione

Collegare il repository a Netlify, Vercel o Cloudflare Pages con:

- comando di build: `npm run build`
- cartella da pubblicare: `dist`
- variabili d'ambiente:
  - `SITE_URL`: indirizzo del sito, senza barra finale (es. `https://nuovo.loquis.com`)
  - `SITE_INDEXABLE`: `false` sul sito di prova, `true` solo su business.loquis.com
  - `PIPEDRIVE_FORM_URL`: indirizzo del Web Form Pipedrive

Con `SITE_INDEXABLE=false` ogni pagina esce con `noindex`, sia nell'HTML sia nell'intestazione
`X-Robots-Tag` (file `_headers`, letto da Netlify e Cloudflare Pages). La scansione non è bloccata in
`robots.txt` apposta: così i motori vedono il `noindex`.

## Cosa va fornito

| Cosa | Dove si mette |
| --- | --- |
| Modulo contatti Pipedrive | variabile `PIPEDRIVE_FORM_URL` (oppure `src/config.mjs`) |
| Pixel di statistiche | `src/snippets/analytics.html` |
| iubenda (banner e blocco preventivo) | `src/snippets/iubenda.html` |
| Audio dell'hero e delle sezioni | `public/audio/<lingua>/` e percorsi in `src/config.mjs` |
| Testi legali | `src/i18n/*.json` (voce `legal`) o incorporati da iubenda |
| Uscite stampa | un file per uscita in `src/press/` (modello: `_modello.md`) |
| Casi studio | `src/data/cases.json` (`"draft": false` per pubblicare) |

## Dove sono i contenuti

- Testi della home e dell'interfaccia: `src/i18n/it.json`, `es.json`, `en.json`
- Notizie del Magazine: `src/data/news.json` (le aggiorna l'agente: vedi `agent/magazine-agent.md`)
- Clienti, mappe sonore, loghi istituzionali: `src/data/home.mjs`
- Indirizzi delle pagine per lingua: `src/config.mjs`

## Passaggio su business.loquis.com

1. Impostare `SITE_URL=https://business.loquis.com` e `SITE_INDEXABLE=true`.
2. Copiare `redirects-golive.txt` in `public/_redirects` e completarlo con tutti gli indirizzi del sito attuale.
3. Puntare il dominio al nuovo hosting.
4. Inviare `https://business.loquis.com/sitemap-index.xml` a Google Search Console e Bing Webmaster Tools.
5. Verificare `robots.txt`, `llms.txt` e i dati strutturati (Rich Results Test).
