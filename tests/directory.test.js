import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { goals, goalPath } from '../src/data/goals.js';
import { resources } from '../src/data/resources.js';

const read = file => readFileSync(new URL(`../dist/client/${file}`, import.meta.url), 'utf8');

test('each directory link resolves to a prerendered, indexable article with the same canonical and sitemap URL', () => {
  const home = read('index.html');
  const sitemap = read('sitemap-0.xml');
  const links = new Set([...home.matchAll(/<a\b[^>]*\bhref="(\/tools\/[^"]+)"/g)].map(match => match[1]));
  assert.equal(links.size, resources.length);

  for (const { slug } of resources) {
    const path = `/tools/${slug}/`;
    const url = `https://printer.tools${path}`;
    assert.ok(links.has(path), `Missing directory link for ${slug}`);
    const page = read(`tools/${slug}/index.html`);
    assert.ok(page.includes(`<link rel="canonical" href="${url}"`), `Wrong canonical for ${slug}`);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `Missing sitemap entry for ${slug}`);
    assert.doesNotMatch(page, /<meta[^>]+noindex/i, slug);
    assert.match(page, /<div data-tool-content[^>]*>\s*<(?:h[1-6]|p)\b/, `Missing preview article for ${slug}`);
  }
});


test('maker goals cover every tool and link to their own curated, indexable results', () => {
  const home = read('index.html');
  const sitemap = read('sitemap-0.xml');
  const covered = new Set();
  assert.equal(new Set(goals.map(goal => goal.slug)).size, goals.length);

  for (const goal of goals) {
    const path = goalPath(goal.slug);
    const page = read(`goals/${goal.slug}/index.html`);
    const url = `https://printer.tools${path}`;
    const image = `/goals/${goal.slug}.webp`;
    assert.ok(home.includes(`href="${path}"`), path);
    assert.ok(home.includes(`src="${image}"`), image);
    assert.equal(readFileSync(new URL(`../dist/client${image}`, import.meta.url)).toString('ascii', 8, 12), 'WEBP');
    assert.ok(page.includes(`<link rel="canonical" href="${url}"`), url);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);

    const members = Object.keys(goal.tools);
    const links = [...page.matchAll(/<a\b[^>]*\bhref="\/tools\/([^/"]+)\/"/g)].map(match => match[1]);
    assert.deepEqual(links, members, path);
    for (const slug of members) {
      assert.ok(goal.tools[slug].trim(), `Missing use for ${slug} in ${goal.slug}`);
      covered.add(slug);
    }
  }
  assert.deepEqual(covered, new Set(resources.map(tool => tool.slug)));
});
