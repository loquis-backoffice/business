import it from './i18n/it.json';
import es from './i18n/es.json';
import en from './i18n/en.json';
import newsData from './data/news.json';
import casesData from './data/cases.json';
import solIt from './i18n/solutions/it.json';
import solEs from './i18n/solutions/es.json';
import solEn from './i18n/solutions/en.json';
import { SOLUTIONS, SOLUTION_PROJECTS } from './data/solutions.mjs';
import { url, CAT_COLORS, isPlaceholder } from './config.mjs';

const DICT = { it, es, en };
export const t = (lang) => DICT[lang] || it;

// Uscite stampa: file Markdown in src/press (quelli che iniziano con "_" sono ignorati).
const pressFiles = import.meta.glob('./press/*.md', { eager: true });
// Titolo, sintesi e testo tradotti stanno nelle voci facoltative "es:" e "en:" del file.
export function getPress(lang = 'it') {
  return Object.entries(pressFiles)
    .map(([file, mod]) => ({ slug: file.split('/').pop().replace(/\.md$/, ''), ...mod.frontmatter, Content: mod.Content }))
    .filter((p) => !p.slug.startsWith('_') && !p.draft)
    .map((p) => ({ ...p, date: p.date ? new Date(p.date).toISOString().slice(0, 10) : null, ...(lang !== 'it' && p[lang]?.summary ? { seoTitle: null, seoDescription: null, ...p[lang], lang } : { lang: 'it' }) }))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

// Descrizione per i motori di ricerca: circa 160 caratteri, tagliata a fine parola.
export function metaDescription(text, max = 160) {
  if (!text || text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:.]+$/, '') + '…';
}

export function formatDate(iso, lang) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${t(lang).months[m - 1]} ${y}`;
}

const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

// Notizie del Magazine: esterne (news.json) + interne (rassegna stampa), dalla più recente.
export function getNews(lang) {
  const d = t(lang);
  const external = newsData.map((n) => ({
    id: n.id, date: n.date, source: n.source, categories: n.categories, internal: false,
    href: n.url, title: n.title[lang] || n.title.it, summary: n.summary[lang] || n.summary.it,
    cta: `${d.obs.readOn} ${n.source.split(' · ')[0]} ↗`,
  }));
  const internal = getPress(lang).map((p) => ({
    id: 'press-' + p.slug, date: p.date, source: p.source, categories: ['loquis', ...(p.categories || [])], internal: true,
    href: url(lang, 'press', p.slug), title: p.title, summary: p.summary, cta: `${d.obs.readPress} →`,
  }));
  return [...external, ...internal]
    .map((n) => ({ ...n, color: CAT_COLORS[n.categories[0]] || '#006d32', topics: n.categories.map((c) => ({ id: c, label: d.obs.cat[c] || c, color: CAT_COLORS[c] || '#006d32' })), dateLabel: n.date ? formatDate(n.date, lang) : d.obs.featured, host: host(n.href) }))
    .sort((a, b) => (a.date === b.date ? 0 : (b.date || '') > (a.date || '') ? 1 : -1));
}

export function getCases(lang) {
  return casesData.filter((c) => !c.draft).map((c) => ({
    slug: c.slug, image: c.image, imageSize: c.imageSize || [1280, 720], featured: !!c.featured, video: c.video, solution: c.solution,
    channelUrl: c.channelUrl?.[lang] || c.channelUrl, storyUrl: c.storyUrl?.[lang] || c.storyUrl, client: c.client[lang] || c.client.it, title: c.title[lang] || c.title.it,
    imageAlt: c.imageAlt[lang] || c.imageAlt.it, summary: c.summary[lang] || c.summary.it, body: c.body[lang] || c.body.it,
    href: url(lang, 'cases', c.slug), pending: (c.body[lang] || c.body.it).some(isPlaceholder),
  }));
}

// Soluzioni: dati comuni (data/solutions.mjs) più i testi della lingua (i18n/solutions).
const SOL = { it: solIt, es: solEs, en: solEn };
export const tSol = (lang) => SOL[lang] || solIt;
export const solutionSlug = (id, lang) => SOLUTIONS.find((s) => s.id === id)?.slug?.[lang] || id;
export function getSolutions(lang) {
  const texts = tSol(lang);
  return SOLUTIONS.map((s) => ({
    ...s, ...texts.items[s.id], href: url(lang, 'solutions', solutionSlug(s.id, lang)),
    promo: s.promoUntil && Date.now() <= Date.parse(s.promoUntil) ? texts.items[s.id].promo : null,
    projects: s.projects.map((k) => getSolutionProject(k, lang)),
  }));
}
export function getSolutionProject(key, lang) {
  const { press, case: cs, href, ...p } = SOLUTION_PROJECTS[key];
  return { ...p, text: tSol(lang).projects[key], alt: tSol(lang).projectAlts[key] || '', external: !!href, href: href || (press && url(lang, 'press', press)) || (cs && url(lang, 'cases', cs)) };
}
// Destinazione di una scheda della home: la pagina della soluzione o, per i servizi aggiuntivi, la loro voce nella panoramica.
export const solutionCardHref = (id, lang) => (SOLUTIONS.some((s) => s.id === id) ? url(lang, 'solutions', solutionSlug(id, lang)) : `${url(lang, 'solutions')}#${id}`);
