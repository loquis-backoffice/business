// Copertine della home: a ogni apertura della pagina ne compare una a caso.
// Testi (titolo, sottotitolo, testo alternativo, crediti) in src/i18n/*.json, voce hero.covers.<id>.
// La prima è quella mostrata senza JavaScript; l'immagine per i social resta sempre quella di Fresi.
// - foto a tutto schermo: "image" è il nome base dei file in public/img (.avif, .webp, -1000.avif, -1000.webp)
// - "panel": immagine 16:9 con titolo o logo già dentro. Su telefono e tablet sta in alto a tutta larghezza, sfumata
//   in basso per la quota "fade"; "phone" è un ritaglio facoltativo per i telefoni.
//   "full" decide dove vanno i testi su computer: "person" = ritratto a destra, titolo in alto a sinistra, payoff sotto
//   il titolo; "group" = più persone, payoff su una riga in basso per non coprire i volti
// - "subTranslated": il sottotitolo è tradotto (altrimenti è il titolo italiano in tutte le lingue)
// - "audio": un file per lingua; dove manca, il pulsante di ascolto non compare
export const covers = [
  { id: 'fresi', image: 'hero-tavolara', width: 2172, height: 724, small: [1000, 724],
    audio: { it: '/audio/it/leggenda-tavolara.mp3' } },
  { id: 'mantova', panel: '/img/hero-mantova.webp', phone: '/img/hero-mantova-telefono.webp', width: 2400, height: 1350, full: 'person', fade: '30%', subTranslated: true,
    audio: { it: '/audio/it/mantova-sinfonia.mp3', en: '/audio/en/mantova-sinfonia.mp3' } },
  { id: 'barriocast', panel: '/img/hero-barriocast.webp', width: 1600, height: 900, full: 'group', fade: '30%',
    audio: { it: '/audio/it/barriocast-ponticelli.mp3' } },
];
