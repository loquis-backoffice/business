// Dopo la build: sul sito di prova aggiunge l'intestazione "noindex" a ogni risposta
// (pagine, immagini, audio, file di testo). Sul sito definitivo non scrive nulla.
import { writeFileSync } from 'node:fs';

if (process.env.SITE_INDEXABLE !== 'true') {
  writeFileSync(new URL('../dist/_headers', import.meta.url), '/*\n  X-Robots-Tag: noindex, nofollow\n');
  console.log('Sito di prova: intestazione X-Robots-Tag noindex attiva.');
}
