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

Con `SITE_INDEXABLE=false` ogni pagina esce con `noindex`, sia nell'HTML sia nell'intestazione
`X-Robots-Tag` (file `_headers`, letto da Netlify e Cloudflare Pages). La scansione non è bloccata in
`robots.txt` apposta: così i motori vedono il `noindex`.

## Cosa va fornito

| Cosa | Dove si mette |
| --- | --- |
| Moduli contatti Pipedrive | già collegati, uno per lingua: `pipedriveForms` in `src/config.mjs`; si caricano quando il visitatore si avvicina alla sezione |
| Altri pixel di statistiche | `src/snippets/analytics.html`. Attenzione: parte senza attendere il consenso; per i servizi che lo richiedono va collegato al banner |
| Copertine della home (una a caso a ogni apertura) | foto, audio e id in `src/data/covers.mjs`; testi e crediti in `src/i18n/*.json`, voce `hero.covers`. `?copertina=<id>` ne mostra una precisa |
| Audio delle sezioni | `public/audio/<lingua>/` e percorsi in `src/config.mjs` |
| Uscite stampa | un file per uscita in `src/press/` (modello: `_modello.md`) |
| Casi studio | `src/data/cases.json` (`"draft": false` per pubblicare, `"featured": true` per mostrarlo anche in home) |

## Dove sono i contenuti

- Testi della home e dell'interfaccia: `src/i18n/it.json`, `es.json`, `en.json`
- Pagine delle Soluzioni: testi in `src/i18n/solutions/it.json`, `es.json`, `en.json`; componenti comprese, immagini e progetti
  collegati in `src/data/solutions.mjs`
- Notizie del Magazine: `src/data/news.json` (le aggiorna l'agente: vedi `agent/magazine-agent.md`)
- Clienti, mappe sonore, loghi istituzionali: `src/data/home.mjs`
- Indirizzi delle pagine per lingua: `src/config.mjs`
- Link verso altri siti: si aprono da soli in una nuova scheda, ci pensa la build (`src/external-links.mjs`)

## Parte legale e cookie

- Privacy e Cookie Policy: link a iubenda, `privacyPolicy` e `cookiePolicy` in `src/config.mjs`.
- Dichiarazione di accessibilità e dati della società: voce `legal` in `src/i18n/*.json`.
- Banner dei cookie: `src/components/ConsentBanner.astro`, testi alla voce `consent` in `src/i18n/*.json`. È lo stesso
  meccanismo del sito precedente (stessa chiave di memoria, scelta valida 180 giorni). Google Analytics (`gaId` in
  `src/config.mjs`) si carica solo dopo "Accetta" e solo con `SITE_INDEXABLE=true`, quindi non sul sito di prova.

## Passaggio su business.loquis.com

1. Impostare `SITE_URL=https://business.loquis.com` e `SITE_INDEXABLE=true`.
2. Copiare `redirects-golive.txt` in `public/_redirects` (copre gli indirizzi del sito attuale al 27 dicembre 2026).
3. Puntare il dominio al nuovo hosting.
4. Inviare `https://business.loquis.com/sitemap-index.xml` a Google Search Console e Bing Webmaster Tools.
5. Verificare `robots.txt`, `llms.txt` e i dati strutturati (Rich Results Test).

## Motori di ricerca

- Titolo e descrizione per Google: voci `title` e `description` in `src/i18n/*.json` (home, Magazine, rassegna stampa);
  `seoTitle` e `seoDescription` nei file di `src/press/`. Titolo entro 65 caratteri circa, descrizione entro 160.
- Le pagine con un testo segnaposto (`[…]`) restano `noindex` e fuori dalla mappa del sito finché non sono complete.
- Le immagini per le anteprime sui social (1200 x 630) si creano da sole durante la build (`src/pages/img/og/`).
