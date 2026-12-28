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
  consumerSite: 'https://www.loquis.com/',
  // Moduli contatti Pipedrive (Web Forms), uno per lingua. I campi si modificano in Pipedrive.
  // Se una lingua resta vuota, il sito mostra un modulo di riserva che apre una email
  // precompilata verso business@loquis.com.
  pipedriveForms: {
    it: 'https://webforms.pipedrive.com/f/5X6q2gZ8dhaWFwB9goMtct3EJ5oO3lqcjmy0SCOoCifV9sjJ0zENC74Z0MSGdXqaav',
    es: 'https://webforms.pipedrive.com/f/clR1tutjfpAeVJzvottdTMlIKSHkndDuFe1bIgHYYBPkPA5QGcd8kUmwvrs4yE0JTJ',
    en: 'https://webforms.pipedrive.com/f/6zhcGSZnlkZDyI5VW9S9cVnwmCHJPfCgKoqxVJVNVFdglmVCCMXsGMYhLwzj7zTb1N',
  },
  // Audio per lingua. Le sezioni senza file non mostrano il pulsante di ascolto.
  audio: {
    it: {
      hero: '/audio/it/leggenda-tavolara.mp3', prod: '/audio/it/prod.mp4', distr: '/audio/it/distr.mp4',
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
  cases: { it: 'casi-studio', es: 'casos-de-estudio', en: 'case-studies' },
  privacy: { it: 'privacy-policy', es: 'politica-de-privacidad', en: 'privacy-policy' },
  cookie: { it: 'cookie-policy', es: 'politica-de-cookies', en: 'cookie-policy' },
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
