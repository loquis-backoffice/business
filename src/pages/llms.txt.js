import { LANGS, SITE, url, absUrl } from '../config.mjs';
import { t, getCases, getPress, getSolutions, tSol } from '../lib.mjs';

// Sintesi del sito per gli assistenti AI (formato llms.txt).
export function GET({ site }) {
  const d = t('it');
  const abs = absUrl;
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
    ...getSolutions('it').map((s) => `- [${s.name}](${abs(s.href)}): ${s.lead} Per chi: ${s.who}. Costo: ${s.cost}.`),
    ...tSol('it').index.extra.map((x) => `- ${x.name} (${x.for}): ${x.text}`),
    '',
    '## Domande frequenti',
    ...d.faq.items.flatMap(([q, a]) => [`### ${q}`, a, '']),
    '## Pagine',
    ...LANGS.map((l) => `- [Home (${l})](${abs(url(l, 'home'))})`),
    ...LANGS.map((l) => `- [${t(l).nav.solutions} (${l})](${abs(url(l, 'solutions'))})`),
    ...LANGS.map((l) => `- [Magazine (${l})](${abs(url(l, 'magazine'))})`),
    ...LANGS.map((l) => `- [${t(l).press.label} (${l})](${abs(url(l, 'press'))})`),
    ...LANGS.map((l) => `- [${t(l).cases.label} (${l})](${abs(url(l, 'cases'))})`),
    ...getCases('it').filter((c) => !c.pending).map((c) => `- [${c.title}](${abs(c.href)}): ${c.summary}`),
    '',
    '## Progetti e notizie Loquis',
    ...getPress('it').map((p) => `- [${p.title}](${abs(url('it', 'press', p.slug))}): ${p.summary}`),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
