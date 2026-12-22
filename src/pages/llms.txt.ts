import type { APIRoute } from 'astro';
import { resources } from '../data/resources.js';
import { goals, goalPath } from '../data/goals.js';
import { toolPath } from '../utils/seo';

export const GET: APIRoute = ({ site }) => new Response([
  '# Printer.tools',
  '',
  '> A curated directory of 3D printing tools, software and guides for makers.',
  '',
  '## Directory',
  '',
  `- [Search tools](${site}): Filter by category, platform or price.`,
  `- [Catalog](${new URL('/catalog.json', site)}): JSON with tool details and goals keyed by tool slug.`,
  `- [What's new](${new URL('/new/', site)}): Timeline of added tools, newest first.`,
  '',
  '## Maker goals',
  '',
  ...goals.map(({ title, slug }) => `- [${title}](${new URL(goalPath(slug), site)})`),
  '',
  '## Tools',
  '',
  ...resources.map(({ name, slug, shortDescription }) =>
    `- [${name}](${new URL(toolPath(slug), site)}): ${shortDescription}`),
  '',
].join('\n'));
