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
  const group: typeof goals = props.models;
  const models = await Promise.all(group.map(async ({ slug }, index) => {
    const data = await sharp(`public/goals/${slug}.webp`).resize({ height: 150 })
      .webp({ quality: 72 }).toBuffer();
    return `<image id="model-${index}" style="transform:rotate(${index % 2 ? 5 : -5}deg)" href="data:image/webp;base64,${data.toString('base64')}"/>`;
  }));

  // WebKit ignores CSS x/y on SVG images. Position each model with native SVG
  // coordinates and switch layouts without downloading the artwork twice.
  const row = models.map((_, i) =>
    `<use href="#model-${i}" x="${i * 25}%" y="7%"/>`);
  const grid = models.map((_, i) =>
    `<use href="#model-${i}" x="${Math.floor(i / 2) * 50}%" y="${i % 2 ? 55 : 3}%"/>`);

  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <style>
      image { width:25%; height:57%; transform-box:fill-box; transform-origin:center }
      .grid { display:none }
      @media (max-aspect-ratio: 5/2) {
        image { width:50%; height:24% }
        .row { display:none }
        .grid { display:inline }
      }
    </style>
    <defs>${models.join('')}</defs>
    <g class="row">${row.join('')}</g>
    <g class="grid">${grid.join('')}</g>
  </svg>`, { headers: { 'Content-Type': 'image/svg+xml' } });
};
