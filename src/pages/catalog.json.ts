import type { APIRoute } from 'astro';
import { resources } from '../data/resources.js';
import { goals, goalPath } from '../data/goals.js';
import { toolPath } from '../utils/seo';

export const GET: APIRoute = ({ site }) => Response.json({
  tools: resources.map(({ slug, name, added, category, description, platforms, price, website, tags }) => ({
    slug, name, added, category, description, platforms, price, website, tags,
    url: new URL(toolPath(slug), site),
  })),
  goals: goals.map(({ slug, title, tools }) => ({
    title, url: new URL(goalPath(slug), site), tools,
  })),
});
