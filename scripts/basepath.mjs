// Dopo la build: se il sito è pubblicato in una sottocartella (es. GitHub Pages senza dominio
// proprio: https://organizzazione.github.io/business/), antepone BASE_PATH a tutti i percorsi interni.
// Con un dominio proprio BASE_PATH resta vuoto e questo script non fa nulla.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (base) {
  const dist = fileURLToPath(new URL('../dist/', import.meta.url));
  const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
  let n = 0;
  for (const file of walk(dist)) {
    let s; let out;
    if (file.endsWith('.html')) {
      s = readFileSync(file, 'utf8');
      out = s
        .replace(/\b(href|src|data-src|poster|action)="\/(?!\/)/g, `$1="${base}/`)
        .replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.replace(/(^|,\s+)\/(?!\/)/g, `$1${base}/`)}"`)
        .replace(/(content="\d+;\s*url=)\/(?!\/)/gi, `$1${base}/`)
        .replace(/url\(\/(?!\/)/g, `url(${base}/`);
    } else if (file.endsWith('.css')) {
      s = readFileSync(file, 'utf8');
      out = s.replace(/url\(\/(?!\/)/g, `url(${base}/`);
    } else continue;
    if (out !== s) { writeFileSync(file, out); n++; }
  }
  console.log(`Percorso di base ${base}: aggiornati ${n} file.`);
}
