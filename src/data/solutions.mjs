// Pagine delle Soluzioni: dati che non dipendono dalla lingua. I testi sono in src/i18n/solutions/.
// comp: 1 = componente compresa, 2 = a richiesta (p produzione, d distribuzione, r promozione).
// sharp: l'immagine di testata resta intera a sinistra (senza dissolvenza sul cartello).
// promoUntil: fino a quando vale il prezzo in promozione (voce "promo" dei testi). Dopo torna da solo il listino.
// L'ordine è quello delle schede; "slug" conserva gli indirizzi del sito business.loquis.com precedente.
export const SOLUTIONS = [
  { id: 'mappe-sonore', comp: { p: 1, d: 1, r: 1 }, image: 'destinazioni', projects: ['cratere', 'barocco', 'fasano', 'autogrill'],
    slug: { it: 'mappe-sonore', es: 'mapas-sonoros', en: 'sound-maps' } },
  { id: 'genius-loquis', comp: { p: 1, d: 1, r: 2 }, image: 'pmi', promoUntil: '2026-12-31T23:59:59+01:00', projects: ['pepe', 'plage', 'rosemary', 'prisco'], square: true },
  { id: 'podcast-tour', comp: { p: 1, d: 1 }, image: 'musei', projects: ['gnamc', 'mhg', 'montemartini'] },
  { id: 'segnaletica-interattiva', comp: { p: 2, d: 1, r: 1 }, image: 'segnaletica', sharp: true, projects: [], partnerUrl: 'https://www.apogeosrl.com/loquis/',
    slug: { it: 'segnaletica-interattiva', es: 'senalizacion-interactiva', en: 'interactive-signage' } },
  { id: 'local-advertising', comp: { p: 1, r: 1 }, image: 'notifica', projects: [] },
  { id: 'licensing', comp: { d: 1 }, image: 'mobilita', projects: ['italia', 'moovit'] },
];

export const STUDIO_URL = 'https://studio.loquis.com/';

// Progetti citati nelle pagine: nome, immagine, destinazione (uscita stampa, caso studio o indirizzo esterno).
export const SOLUTION_PROJECTS = {
  cratere: { name: 'Camminando nel Cratere', image: '/img/solutions/pj-cratere.webp', href: 'https://www.loquis.com/it/channel/488640/Camminando+nel+Cratere' },
  barocco: { name: 'Enjoy Barocco', image: '/img/press/enjoy-barocco.webp', press: 'enjoy-barocco' },
  fasano: { name: 'Terre di Fasano', image: '/img/press/terre-di-fasano.webp', press: 'terre-di-fasano' },
  autogrill: { name: 'Autogrill Stories', image: '/img/solutions/pj-autogrill.webp', href: 'https://www.loquis.com/it/channel/147712/Autogrill+Stories' },
  pepe: { name: 'Sorelle Pepe Winery', image: '/img/solutions/pj-pepe.webp', href: 'https://www.loquis.com/it/loquis/14745683/Sorelle+Pepe+Winery+l+Anima+dell+Aglianico+tra+Puglia+e+Basilicata' },
  plage: { name: 'La Plage Resort', image: '/img/solutions/pj-plage.webp', href: 'https://www.loquis.com/it/loquis/14856753/La+Plage+Resort+il+segreto+elegante+di+Taormina' },
  rosemary: { name: 'Rosemary Terra e Sapori', image: '/img/solutions/pj-rosemary.webp' },
  prisco: { name: 'Prisco Pizza & Spirits', image: '/img/solutions/pj-prisco.webp' },
  gnamc: { name: 'GNAMC – Guarda oltre', image: '/img/press/gnamc.webp', press: 'gnamc' },
  mhg: { name: 'Mediterranean Hospitality', image: '/img/press/mediterranean-hospitality.webp', press: 'mediterranean-hospitality' },
  montemartini: { name: 'Palazzo Montemartini', image: '/img/solutions/pj-montemartini.webp', href: 'https://www.loquis.biz/it/hotel-map-new/' },
  italia: { name: 'Italia.it Videopodcast', image: '/img/italia-it-videopodcast.jpg', case: 'italia-it-videopodcast' },
  moovit: { name: 'Moovit × Loquis', image: '/img/solutions/pj-moovit.webp', press: 'moovit-ti-porta-a-destinazione-loquis-ti-racconta-la-citta' },
};

// Crediti obbligatori delle fotografie con licenza Creative Commons.
export const IMAGE_CREDITS = { cammino: 'Zoe Olivieri / Wikimedia Commons, CC BY-SA 4.0' };
