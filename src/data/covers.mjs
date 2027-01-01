// Copertine della home: a ogni apertura della pagina ne compare una a caso.
// Testi (titolo, sottotitolo, testo alternativo, crediti) in src/i18n/*.json, voce hero.covers.<id>.
// La prima è quella mostrata senza JavaScript; l'immagine per i social resta sempre quella di Fresi.
// - foto a tutto schermo: "image" è il nome base dei file in public/img (.avif, .webp, -1000.avif, -1000.webp)
// - "panel": immagine più piccola o con scritte dentro, accostata al bordo destro e sfumata nel fondo;
//   "share" è la larghezza su computer, "max" il limite oltre il quale sgranerebbe, "fade" l'altezza della sfumatura in basso
// - "full": su computer il pannello 16:9 va a tutto schermo, con il payoff su una riga in basso per non coprire i volti
// - "subTranslated": il sottotitolo è tradotto (altrimenti è il titolo italiano in tutte le lingue)
// - "audio": un file per lingua; dove manca, il pulsante di ascolto non compare
export const covers = [
  { id: 'fresi', image: 'hero-tavolara', width: 2172, height: 724, small: [1000, 724],
    audio: { it: '/audio/it/leggenda-tavolara.mp3' } },
  { id: 'mantova', panel: '/img/hero-mantova.webp', width: 640, height: 588, share: '45%', max: '760px', fade: '50%', subTranslated: true,
    audio: { it: '/audio/it/mantova-sinfonia.mp3', en: '/audio/en/mantova-sinfonia.mp3' } },
  { id: 'barriocast', panel: '/img/hero-barriocast.webp', width: 1600, height: 900, full: true, fade: '30%',
    audio: { it: '/audio/it/barriocast-ponticelli.mp3' } },
];
