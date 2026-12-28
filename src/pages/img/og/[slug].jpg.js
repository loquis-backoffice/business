import sharp from 'sharp';
import { join } from 'node:path';
import { SOLUTIONS } from '../../../data/solutions.mjs';
import { getPress, getCases } from '../../../lib.mjs';

// Immagini per le anteprime sui social e in chat: JPEG 1200 x 630, ricavate dalle immagini del sito
// (alcune piattaforme non leggono il formato WebP). Si creano da sole per ogni notizia e caso studio.
export function getStaticPaths() {
  const items = [
    ['home', '/img/hero-tavolara.webp', 'right'], // il protagonista è a destra
    ['magazine', '/img/magazine-osservatorio.webp'],
    ['soluzioni', '/img/solutions/hero-mappe-sonore.webp'],
    ...SOLUTIONS.map((s) => ['soluzione-' + s.id, `/img/solutions/${s.og || s.image}.webp`]),
    ...getPress().filter((p) => p.image).map((p) => [p.slug, p.image]),
    ...getCases('it').map((c) => [c.slug, c.image]),
  ];
  return items.map(([slug, src, position = 'centre']) => ({ params: { slug }, props: { src, position } }));
}

export async function GET({ props }) {
  const file = join(process.cwd(), 'public', props.src);
  const jpg = await sharp(file).resize(1200, 630, { fit: 'cover', position: props.position }).flatten({ background: '#ffffff' }).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  return new Response(jpg, { headers: { 'Content-Type': 'image/jpeg' } });
}
