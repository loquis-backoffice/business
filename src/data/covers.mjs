// Copertine della home: a ogni apertura della pagina ne compare una a caso.
// Testi (titolo, sottotitolo, testo alternativo, crediti) in src/i18n/*.json, voce hero.covers.<id>.
// La prima è quella mostrata senza JavaScript; l'immagine per i social resta sempre quella di Fresi.
// - foto a tutto schermo: "image" è il nome base dei file in public/img (.avif, .webp, -1000.avif, -1000.webp)
// - "card": grafica già impaginata o piccola, mostrata intera in un riquadro largo al massimo quanto il file,
//   con "backdrop" come sfondo
// - "subTranslated": il sottotitolo è tradotto (altrimenti è il titolo italiano in tutte le lingue)
// - "audio": un file per lingua; dove manca, il pulsante di ascolto non compare
export const covers = [
  { id: 'fresi', image: 'hero-tavolara', width: 2172, height: 724, small: [1000, 724],
    audio: { it: '/audio/it/leggenda-tavolara.mp3' } },
  { id: 'mantova', card: '/img/hero-mantova.webp', width: 384, height: 215, subTranslated: true, backdrop: '/img/hero-mantova-sfondo.webp',
    audio: { it: '/audio/it/mantova-sinfonia.mp3', en: '/audio/en/mantova-sinfonia.mp3' } },
  { id: 'barriocast', card: '/img/hero-barriocast.webp', width: 720, height: 405, backdrop: '/img/hero-barriocast-sfondo.webp',
    audio: { it: '/audio/it/barriocast-ponticelli.mp3' } },
];
