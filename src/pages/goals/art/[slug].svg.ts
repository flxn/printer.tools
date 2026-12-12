import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { goals } from '../../../data/goals.js';

// Each request paints four models, in one row on wide screens and two on phones.
// The links, labels, focus rings and selection states remain native HTML.
export function getStaticPaths() {
  return goals.flatMap(({ slug }, i) => i % 4 === 0 && i + 4 <= goals.length
    ? [{ params: { slug }, props: { models: goals.slice(i, i + 4) } }]
    : []);
}

export const GET: APIRoute = async ({ props }) => {
  const models = await Promise.all(props.models.map(async ({ slug }: { slug: string }) => {
    const data = await sharp(`public/goals/${slug}.webp`).resize({ height: 150 })
      .webp({ quality: 72 }).toBuffer();
    return `<image href="data:image/webp;base64,${data.toString('base64')}"/>`;
  }));

  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <style>
      image { width:calc(25% - 24px); height:calc(100% - 58px); y:9px; transform-box:fill-box; transform-origin:center; transform:rotate(-5deg) }
      image:nth-of-type(even) { transform:rotate(5deg) }
      image:nth-of-type(1) { x:8px }
      image:nth-of-type(2) { x:calc(25% + 11px) }
      image:nth-of-type(3) { x:calc(50% + 13px) }
      image:nth-of-type(4) { x:calc(75% + 16px) }
      @media (max-aspect-ratio: 5/2) {
        image { width:calc(50% - 22px); height:calc(50% - 54px); y:6px }
        image:nth-of-type(even) { y:calc(50% + 10px) }
        image:nth-of-type(-n+2) { x:9px }
        image:nth-of-type(n+3) { x:calc(50% + 13px) }
      }
    </style>
    ${models.join('')}
  </svg>`, { headers: { 'Content-Type': 'image/svg+xml' } });
};
