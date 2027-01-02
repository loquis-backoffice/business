import sharp from 'sharp';
import { join } from 'node:path';
import { LANGS } from '../../../config.mjs';
import { SOLUTIONS } from '../../../data/solutions.mjs';
import { getPress, getCases } from '../../../lib.mjs';

// Immagini per le anteprime sui social e in chat: JPEG 1200 x 630, ricavate dalle immagini del sito
// (alcune piattaforme non leggono il formato WebP). Si creano da sole per ogni notizia e caso studio.
export function getStaticPaths() {
  const items = [
    // Home e pagine senza immagine propria: logo e titolo, una per lingua (1200 x 630, testi nel quadrato centrale)
    ['home', '../src/assets/share/home-it.jpg', { ready: true }], // indirizzo usato dai link condivisi in passato
    ...LANGS.map((l) => ['home-' + l, `../src/assets/share/home-${l}.jpg`, { ready: true }]),
    ['magazine', '/img/magazine-osservatorio.webp'],
    ['soluzioni', '/img/solutions/hero-mappe-sonore.webp'],
    ...SOLUTIONS.map((s) => ['soluzione-' + s.id, `/img/solutions/${s.og || s.image}.webp`, { whole: s.id === 'genius-loquis' }]),
    ...getPress().filter((p) => p.image).map((p) => [p.slug, p.image, { whole: true }]),
    ...getCases('it').map((c) => [c.slug, c.image, { whole: true }]),
  ];
  return items.map(([slug, src, options]) => ({ params: { slug }, props: { src, ...options } }));
}

// Fascia verde in basso con il logo Loquis al centro: resta visibile anche quando la chat ritaglia un quadrato.
const BAND = 112;
const H = 630 - BAND - 6; // 6 px: filo bianco tra immagine e fascia
const pub = (p) => join(process.cwd(), 'public', p);
const logo = sharp(pub('img/loquis-logo.svg'), { density: 300 }).resize({ width: 320 }).png().toBuffer();

// whole: la copertina si vede intera (titoli e volti non tagliati), con i lati riempiti dalla stessa immagine sfocata.
async function picture({ src, whole }) {
  const white = { background: '#ffffff' };
  if (!whole) return sharp(pub(src)).resize(1200, H, { fit: 'cover' }).flatten(white).png().toBuffer();
  const front = await sharp(pub(src)).resize(1200, H, { fit: 'inside' }).flatten(white).png().toBuffer();
  return sharp(pub(src)).resize(1200, H, { fit: 'cover' }).flatten(white).blur(28).modulate({ brightness: 0.8 }).composite([{ input: front }]).png().toBuffer();
}

export async function GET({ props }) {
  const img = props.ready ? sharp(pub(props.src)).resize(1200, 630, { fit: 'cover' })
    : sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } }).composite([
      { input: await picture(props), left: 0, top: 0 },
      { input: { create: { width: 1200, height: BAND, channels: 3, background: '#78db8e' } }, left: 0, top: 630 - BAND },
      { input: await logo, left: 440, top: 630 - BAND + 22 },
    ]);
  const jpg = await img.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  return new Response(jpg, { headers: { 'Content-Type': 'image/jpeg' } });
}
