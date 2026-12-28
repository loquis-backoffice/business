// Pagine delle Soluzioni: dati che non dipendono dalla lingua. I testi sono in src/i18n/solutions/.
// comp: 1 = componente compresa, 2 = a richiesta (p produzione, d distribuzione, r promozione).
// image: testata della pagina (1440x1200, più la versione -720); la scheda della panoramica usa card-<id>.webp. og: immagine per la condivisione, se diversa dalla testata.
// promoUntil: fino a quando vale il prezzo in promozione (voce "promo" dei testi). Dopo torna da solo il listino.
// buyUrl: pagina di acquisto; se c'è, sostituisce "Parliamone" nei pulsanti della soluzione.
// wide: progetti su due colonne, con immagini grandi. caseImage/caseUrl: progetto con i risultati (testi e dati in "case").
// L'ordine è quello delle schede; "slug" conserva gli indirizzi del sito business.loquis.com precedente.
export const SOLUTIONS = [
  { id: 'mappe-sonore', comp: { p: 1, d: 1, r: 1 }, image: 'hero-mappe-sonore', projects: ['cratere', 'barocco', 'fasano', 'autogrill'],
    slug: { it: 'mappe-sonore', es: 'mapas-sonoros', en: 'sound-maps' } },
  { id: 'genius-loquis', comp: { p: 1, d: 1, r: 2 }, image: 'hero-genius-loquis', og: 'og-genius-loquis', promoUntil: '2026-12-31T23:59:59+01:00', buyUrl: 'https://genius.loquis.com/payments/',
    projects: ['pepe', 'plage', 'rosemary', 'prisco', 'mola', 'gnamc-genius'], square: true },
  { id: 'podcast-tour', comp: { p: 1, d: 1 }, image: 'hero-podcast-tour', og: 'pj-gnamc-tour', projects: ['gnamc', 'pomini', 'ostia', 'navi', 'changes'] },
  { id: 'segnaletica-interattiva', comp: { p: 2, d: 1, r: 1 }, image: 'hero-segnaletica-interattiva', wide: true, projects: ['reggio', 'villasimius', 'sardara', 'castellanza', 'barocco-qr', 'gnamc-totem'], partnerUrl: 'https://www.apogeosrl.com/loquis/',
    slug: { it: 'segnaletica-interattiva', es: 'senalizacion-interactiva', en: 'interactive-signage' } },
  { id: 'local-advertising', comp: { p: 1, r: 1 }, image: 'hero-local-advertising', projects: [],
    caseImage: '/img/solutions/pj-trenino-verde.webp', caseUrl: 'https://www.loquis.com/it/channel/121174/Il+Trenino+Verde+delle+Alpi' },
  { id: 'licensing', comp: { d: 1 }, image: 'hero-licensing', projects: ['portale', 'sardegna', 'frecciarossa', 'mhg', 'montemartini', 'moovit'] },
];

export const STUDIO_URL = 'https://studio.loquis.com/';

// Progetti citati nelle pagine: nome, immagine, destinazione (uscita stampa, caso studio o indirizzo esterno).
export const SOLUTION_PROJECTS = {
  cratere: { name: 'Camminando nel Cratere', image: '/img/solutions/pj-cratere.webp', href: 'https://www.loquis.com/it/channel/488640/Camminando+nel+Cratere' },
  barocco: { name: 'Enjoy Barocco', image: '/img/press/enjoy-barocco.webp', href: 'https://www.loquis.com/it/channel/410805/Enjoy+Barocco+esplorando+il+sud+est+della+Sicilia' },
  fasano: { name: 'Terre di Fasano', image: '/img/press/terre-di-fasano.webp', href: 'https://www.loquis.com/it/channel/534182/Terre+di+Fasano' },
  autogrill: { name: 'Autogrill Stories', image: '/img/solutions/pj-autogrill.webp', href: 'https://www.loquis.com/it/channel/147712/Autogrill+Stories' },
  pepe: { name: 'Sorelle Pepe Winery', image: '/img/solutions/pj-pepe.webp', href: 'https://www.loquis.com/it/loquis/14745683/Sorelle+Pepe+Winery+l+Anima+dell+Aglianico+tra+Puglia+e+Basilicata' },
  plage: { name: 'La Plage Resort', image: '/img/solutions/pj-plage.webp', href: 'https://www.loquis.com/it/loquis/14856753/La+Plage+Resort+il+segreto+elegante+di+Taormina' },
  rosemary: { name: 'Rosemary Terra e Sapori', image: '/img/solutions/pj-rosemary.webp', href: 'https://www.loquis.com/it/loquis/14501403/Rosemary+Terra+e+Sapori+Il+gusto+sostenibile+e+l+anima+romana' },
  prisco: { name: 'Prisco Pizza & Spirits', image: '/img/solutions/pj-prisco.webp', href: 'https://www.loquis.com/it/loquis/14882910/Prisco+Pizza+Spirits+dove+la+pizza+incontra+la+mixology' },
  mola: { name: 'Porto di Mola', image: '/img/solutions/pj-mola.webp', href: 'https://www.loquis.com/it/loquis/15021293/Porto+Di+Mola' },
  'gnamc-genius': { name: 'GNAMC, 200 anni di bellezza', image: '/img/solutions/pj-gnamc-genius.webp', href: 'https://www.loquis.com/it/loquis/15061778/Galleria+d+Arte+Moderna+e+contemporanea+200+Anni+di+Bellezza' },
  gnamc: { name: 'GNAMC – Guarda oltre', image: '/img/solutions/pj-gnamc-tour.webp', href: 'https://www.loquis.com/it/channel/619650/GNAMC+Guarda+oltre' },
  pomini: { name: 'Villa Pomini, Castellanza', image: '/img/solutions/pj-castellanza.webp', href: 'https://www.loquis.com/it/channel/638229/Villa+Pomini+e+la+donazione+di+Ottorino+Luciano' },
  ostia: { name: 'Mosaico di voci, Ostia antica', image: '/img/solutions/pj-ostia.webp', href: 'https://www.loquis.com/it/channel/436302/Mosaico+di+voci+Storie+di+Ostia+antica+e+Porto' },
  navi: { name: 'Voci dal lago, Museo delle Navi Romane', image: '/img/solutions/pj-navi.webp', href: 'https://www.loquis.com/it/channel/528043/Voci+dal+lago+Le+navi+romane+e+il+Museo+di+Nemi' },
  changes: { name: 'Fondazione CHANGES', image: '/img/solutions/pj-changes.webp', href: 'https://www.loquis.com/it/channel/420726/Fondazione+CHANGES' },
  mhg: { name: 'Mediterranean Hospitality', image: '/img/press/mediterranean-hospitality.webp', press: 'mediterranean-hospitality' },
  montemartini: { name: 'Palazzo Montemartini', image: '/img/solutions/pj-montemartini.webp', href: 'https://www.loquis.biz/it/hotel-map-new/' },
  italia: { name: 'Italia.it Videopodcast', image: '/img/italia-it-videopodcast.jpg', case: 'italia-it-videopodcast' },
  portale: { name: 'Portale Italia.it', image: '/img/solutions/pj-portale.webp', href: 'https://www.italia.it/it/italia/archivio-podcast' },
  sardegna: { name: 'Regione Sardegna', image: '/img/solutions/pj-sardegna.webp', href: 'https://www.loquis.com/it/channel/387727/La+rete+dei+Borghi+caratteristici+della+Sardegna' },
  reggio: { name: 'Comune di Reggio Emilia', image: '/img/solutions/pj-reggio.webp', ratio: '4 / 3', href: 'https://www.loquis.com/it/channel/142410/Reggio+Emilia+Storia+Arte+e+Cultura' },
  'barocco-qr': { name: 'GAL Terra Barocca', image: '/img/press/enjoy-barocco.webp', href: 'https://www.loquis.com/it/channel/410805/Enjoy+Barocco+esplorando+il+sud+est+della+Sicilia' },
  villasimius: { name: 'Comune di Villasimius', image: '/img/solutions/pj-villasimius.webp', ratio: '4 / 3', href: 'https://www.loquis.com/it/channel/137490/Villasimius+tra+terra+e+mare' },
  sardara: { name: 'Comune di Sardara', image: '/img/solutions/pj-sardara.webp', ratio: '4 / 3', href: 'https://www.loquis.com/it/channel/385680/Sardara+storie+di+acqua+e+di+pietra' },
  castellanza: { name: 'Comune di Castellanza', image: '/img/solutions/pj-castellanza.webp', ratio: '4 / 3', href: 'https://www.loquis.com/it/channel/638229/Villa+Pomini+e+la+donazione+di+Ottorino+Luciano' },
  'gnamc-totem': { name: 'GNAMC – Guarda oltre', image: '/img/solutions/pj-totem-gnamc.webp', href: 'https://www.loquis.com/it/channel/619650/GNAMC+Guarda+oltre' },
  frecciarossa: { name: 'Frecciarossa', image: '/img/solutions/pj-frecciarossa.webp', href: 'https://www.trenitalia.com/it/frecciarossa/servizi-frecciarossa/podcast-turistici-loquis.html' },
  moovit: { name: 'Moovit × Loquis', image: '/img/solutions/pj-moovit.webp', press: 'moovit-ti-porta-a-destinazione-loquis-ti-racconta-la-citta' },
};

// Crediti obbligatori delle fotografie con licenza Creative Commons.
export const IMAGE_CREDITS = { cammino: 'Zoe Olivieri / Wikimedia Commons, CC BY-SA 4.0' };
