import type { APIRoute } from 'astro';
import { thumbnail } from '../../utils/thumbnail';
import sharp from 'sharp';
import { goals } from '../../data/goals.js';
import { resources } from '../../data/resources.js';

// Only generate variants for known local assets. Keep the originals for high-density displays.
export function getStaticPaths() {
  const sources = new Set([
    ...goals.map(goal => `/goals/${goal.slug}.webp`),
    ...resources.flatMap(tool => [tool.icon, tool.screenshot]),
  ]);
  return [...sources].filter(src => src && thumbnail(src) !== src).map(src => ({
    params: { path: thumbnail(src).slice('/thumbs/'.length) },
    props: { src },
  }));
}

export const GET: APIRoute = async ({ props: { src } }) => {
  const size = src.startsWith('/goals/') ? { height: 150 }
    : src.startsWith('/icons/') ? { width: 96, height: 96 }
    : { width: 960 };

  const image = await sharp(`public${src}`)
    .resize({ ...size, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84 })
    .toBuffer();
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/webp' } });
};
