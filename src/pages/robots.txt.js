import { SITE } from '../config.mjs';

// Sito di prova: chiuso a tutti. Sito definitivo: aperto, inclusi i crawler degli assistenti AI.
export function GET({ site }) {
  const body = SITE.indexable
    ? ['User-agent: *', 'Allow: /', '', '# Crawler AI ammessi esplicitamente', ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'].flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']), `Sitemap: ${new URL('/sitemap-index.xml', site).href}`].join('\n')
    : ['User-agent: *', 'Disallow: /'].join('\n');
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
