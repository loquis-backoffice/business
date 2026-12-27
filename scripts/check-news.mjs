// Controlla che src/data/news.json sia valido prima della pubblicazione.
import { readFileSync } from 'node:fs';

const news = JSON.parse(readFileSync(new URL('../src/data/news.json', import.meta.url), 'utf8'));
// "loquis" non è ammesso qui: è il tema delle uscite stampa, che stanno in src/press/.
const cats = ['podcast', 'turismo', 'cultura'];
const errors = [];
const ids = new Set();
const urls = new Set();
news.forEach((n, i) => {
  const where = `voce ${i + 1} (${n.id || 'senza id'})`;
  if (!n.id || ids.has(n.id)) errors.push(`${where}: id mancante o duplicato`);
  ids.add(n.id);
  if (n.date !== null && !/^\d{4}-\d{2}-\d{2}$/.test(n.date || '')) errors.push(`${where}: data non valida (AAAA-MM-GG oppure null)`);
  const topics = Array.isArray(n.categories) ? n.categories : [];
  if (!topics.length || new Set(topics).size !== topics.length || !topics.every((c) => cats.includes(c))) errors.push(`${where}: categories deve elencare uno o più temi, senza ripetizioni, tra ${cats.join(', ')}`);
  if (!/^https:\/\//.test(n.url || '')) errors.push(`${where}: url non valido`);
  if (urls.has(n.url)) errors.push(`${where}: url già presente`);
  urls.add(n.url);
  if (!n.source) errors.push(`${where}: testata mancante`);
  for (const f of ['title', 'summary']) for (const l of ['it', 'es', 'en']) if (!n[f] || !n[f][l]) errors.push(`${where}: ${f}.${l} mancante`);
});
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`news.json valido: ${news.length} notizie.`);
