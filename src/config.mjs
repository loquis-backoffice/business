// Impostazioni del sito. I valori "da fornire" si impostano qui o come variabili d'ambiente dell'hosting.

// Indirizzo pubblico completo del sito, senza barra finale (può includere un percorso).
export const SITE_URL = (process.env.SITE_URL || 'https://business.loquis.com').replace(/\/$/, '');
export const absUrl = (p) => (/^https?:/.test(p) ? p : SITE_URL + p);

// Testo ancora da fornire: "[…]". Le pagine che lo contengono restano fuori dai motori di ricerca.
export const isPlaceholder = (s) => /^\[[^\]]*\]$/.test((s || '').trim());

export const LANGS = ['it', 'es', 'en'];
export const DEFAULT_LANG = 'it';
export const LANG_NAMES = { it: 'Italiano', es: 'Español', en: 'English' };
export const HREFLANG = { it: 'it', es: 'es', en: 'en' };

export const SITE = {
  name: 'Loquis Business',
  // false = sito di prova: tutte le pagine escono con "noindex" e robots.txt chiude ai motori.
  // Impostare SITE_INDEXABLE=true solo al momento dello spostamento su business.loquis.com.
  indexable: process.env.SITE_INDEXABLE === 'true',
  email: 'business@loquis.com',
  legalName: 'Georadio S.r.l.',
  foundingDate: '2018',
  social: {
    facebook: 'https://www.facebook.com/loquisapp/',
    instagram: 'https://www.instagram.com/loquis_app/',
    linkedin: 'https://www.linkedin.com/company/loquisproject',
  },
  // Informative gestite su iubenda, le stesse per tutte le lingue.
  privacyPolicy: 'https://www.iubenda.com/privacy-policy/69857419',
  cookiePolicy: 'https://www.iubenda.com/privacy-policy/69857419/cookie-policy',
  // Google Analytics (stessa proprietà del sito attuale). Parte solo dopo "Accetta" nel banner dei cookie
  // e solo con SITE_INDEXABLE=true: le visite al sito di prova non finiscono nelle statistiche.
  gaId: 'G-HMF6E0JHLZ',
  consumerSite: 'https://www.loquis.com/',
  // Moduli contatti Pipedrive (Web Forms), uno per lingua (quelli con "New" nel nome).
  // Campi, colori e carattere si modificano in Pipedrive.
  // Se una lingua resta vuota, il sito mostra un modulo di riserva che apre una email
  // precompilata verso business@loquis.com.
  pipedriveForms: {
    it: 'https://webforms.pipedrive.com/f/6GUv4F8zfgWoBI1z2itOg5czb4z0W9dmg57HQm8xlqq70kN7KqEoGufQBuJjhp9I9J',
    es: 'https://webforms.pipedrive.com/f/6GSiGRnhWb2Q1bsSZtBxvas7xeL5T39ym8xqrM4jnhVKl26v8yRkSVZN5MGlY1JtLR',
    en: 'https://webforms.pipedrive.com/f/6FBdqu46hd4WcPb0ZkhzGtzaMp6teNCGZOFSTbkxrfO1dtSLrs3FfUXqKBkWQR5CMj',
  },
  // Audio per lingua (quello della copertina è in src/data/covers.mjs). Le sezioni senza file non mostrano il pulsante di ascolto.
  audio: {
    it: {
      prod: '/audio/it/prod.mp4', distr: '/audio/it/distr.mp4',
      prom: '/audio/it/prom.mp4', sol: '/audio/it/sol.mp4', num: '/audio/it/num.mp4',
      oss: '/audio/it/oss.mp4', cont: '/audio/it/cont.mp4', estratto: '/audio/it/estratto.mp4',
    },
    es: {},
    en: {},
  },
};

// Indirizzi delle pagine per lingua.
export const ROUTES = {
  magazine: { it: 'magazine', es: 'magazine', en: 'magazine' },
  press: { it: 'rassegna-stampa', es: 'sala-de-prensa', en: 'press' },
  solutions: { it: 'soluzioni', es: 'soluciones', en: 'solutions' },
  cases: { it: 'casi-studio', es: 'casos-de-estudio', en: 'case-studies' },
  accessibility: { it: 'accessibilita', es: 'accesibilidad', en: 'accessibility' },
};

export function url(lang, key, slug) {
  if (!key || key === 'home') return `/${lang}/`;
  return `/${lang}/${ROUTES[key][lang]}/${slug ? slug + '/' : ''}`;
}

// Temi delle notizie, nell'ordine dei filtri del Magazine. "loquis" è assegnato da solo alle uscite stampa.
export const CAT_COLORS = {
  podcast: '#7c3aed', turismo: '#0e7490', cultura: '#be185d', loquis: '#006d32',
};
