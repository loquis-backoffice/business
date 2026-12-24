import { LANGS, SITE, url } from '../config.mjs';
import { t, getCases } from '../lib.mjs';

// Sintesi del sito per gli assistenti AI (formato llms.txt).
export function GET({ site }) {
  const d = t('it');
  const abs = (p) => new URL(p, site).href;
  const lines = [
    '# Loquis',
    '',
    `> ${d.meta.orgDescription}`,
    '',
    `Loquis è un marchio di ${SITE.legalName}, attivo dal ${SITE.foundingDate}. Contatti: ${SITE.email}.`,
    '',
    '## In numeri',
    ...d.num.items.map(([v, l, desc]) => `- ${v} ${l}: ${desc}`),
    '',
    '## Cosa fa',
    `- ${d.prod.label}: ${d.prod.p.replace(/<[^>]+>/g, '')}`,
    `- ${d.distr.label}: ${d.distr.p}`,
    `- ${d.prom.label}: ${d.prom.p}`,
    '',
    '## Soluzioni',
    ...d.sol.cards.map((c) => `- ${c.name} (${c.aud}): ${c.body.replace(/<[^>]+>/g, '')}`),
    '',
    '## Domande frequenti',
    ...d.faq.items.flatMap(([q, a]) => [`### ${q}`, a, '']),
    '## Pagine',
    ...LANGS.map((l) => `- [Home (${l})](${abs(url(l, 'home'))})`),
    `- [Magazine](${abs(url('it', 'magazine'))})`,
    `- [Rassegna stampa](${abs(url('it', 'press'))})`,
    ...getCases('it').map((c) => `- [${c.title}](${abs(c.href)}): ${c.summary}`),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
