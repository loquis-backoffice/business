import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Alla fine della build ogni link verso un altro sito si apre in una nuova scheda,
// da qualunque parte arrivi (componenti, testi JSON, Markdown).
// Restano nella stessa scheda le pagine del sito stesso e di business.loquis.com.
export const externalLinks = (site) => {
  const own = new Set([new URL(site).host, 'business.loquis.com']);

  const fix = (html) => html.replace(/<a\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi, (tag) => {
    const href = tag.match(/\shref=(?:"([^"]*)"|'([^']*)')/i);
    const value = href?.[1] ?? href?.[2] ?? '';
    if (!/^(https?:)?\/\//i.test(value) || own.has(new URL(value, site).host)) return tag;
    let out = tag;
    if (!/\starget=/i.test(out)) out = out.replace(/>$/, ' target="_blank">');
    if (!/\srel=/i.test(out)) out = out.replace(/>$/, ' rel="noopener">');
    return out;
  });

  return {
    name: 'external-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        for (const f of await readdir(root, { recursive: true })) {
          if (!f.endsWith('.html')) continue;
          const path = join(root, f);
          const html = await readFile(path, 'utf8');
          const out = fix(html);
          if (out !== html) await writeFile(path, out);
        }
      },
    },
  };
};
