import { SITE } from '../config.mjs';

// Sito di prova: la scansione resta permessa, così i motori leggono il "noindex" presente su ogni
// pagina e nelle intestazioni (se la scansione fosse bloccata non lo vedrebbero). Nessuna sitemap.
// Sito definitivo: aperto, inclusi i crawler degli assistenti AI.
export function GET({ site }) {
  const body = SITE.indexable
    ? ['User-agent: *', 'Allow: /', '', '# Crawler AI ammessi esplicitamente', ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'].flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']), `Sitemap: ${new URL('/sitemap-index.xml', site).href}`].join('\n')
    : ['User-agent: *', 'Allow: /'].join('\n');
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
