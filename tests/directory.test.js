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

  for (const [index, goal] of goals.entries()) {
    const path = goalPath(goal.slug);
    const page = read(`goals/${goal.slug}/index.html`);
    const url = `https://printer.tools${path}`;
    const image = `/goals/${goal.slug}.webp`;
    assert.ok(home.includes(`href="${path}"`), path);
    const start = index - index % 4;
    if (start + 4 <= goals.length) {
      const sheet = `goals/art/${goals[start].slug}.svg`;
      assert.ok(home.includes(`src="/${sheet}"`), sheet);
      if (index === start) {
        const svg = read(sheet);
        assert.equal(svg.match(/<image [^>]*href="data:image\/webp;base64,/g)?.length, 4, sheet);
        for (const layout of ['row', 'grid']) {
          const group = svg.match(new RegExp(`<g class="${layout}">(.*?)</g>`))?.[1] ?? '';
          const positions = [...group.matchAll(/<use href="#(model-\d+)" x="([\d.]+)%" y="([\d.]+)%"/g)];
          assert.deepEqual(positions.map(m => m[1]), ['model-0', 'model-1', 'model-2', 'model-3'], sheet);
          assert.equal(new Set(positions.map(m => `${m[2]},${m[3]}`)).size, 4, `Overlapping models in ${sheet} (${layout})`);
        }
      }
    } else {
      assert.ok(home.includes(`src="${image}"`), image);
    }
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

test('the timeline lists every tool once under its added date, newest first', () => {
  const page = read('new/index.html');
  const tools = [...page.matchAll(/<time datetime="([^"]+)"|<a\b[^>]*\bhref="\/tools\/([^/"]+)\/"/g)];
  const listed = [];
  let date;
  for (const [, day, slug] of tools) {
    if (day) {
      assert.ok(!date || day < date, `${day} follows ${date}`);
      date = day;
    } else listed.push([slug, date]);
  }
  assert.equal(listed.length, resources.length);
  assert.deepEqual(new Map(listed), new Map(resources.map(tool => [tool.slug, tool.added])));
  for (const { slug, added } of resources) {
    assert.equal(new Date(added).toISOString().slice(0, 10), added, slug);
  }
  assert.ok(read('sitemap-0.xml').includes('<loc>https://printer.tools/new/</loc>'));
});

test('agent discovery and search expose the published directory', () => {
  const home = read('index.html');
  assert.match(home, /<link rel="ard" href="\/\.well-known\/ard\.json"/);
  const { entries } = JSON.parse(read('.well-known/ard.json'));
  const catalog = JSON.parse(read('catalog.json'));
  const index = read('llms.txt');
  assert.equal(entries[0].url, 'https://printer.tools/catalog.json');
  assert.ok(index.includes(entries[0].url));
  assert.deepEqual(catalog.tools.map(tool => tool.slug), resources.map(tool => tool.slug));
  assert.deepEqual(catalog.goals.map(goal => goal.tools), goals.map(goal => goal.tools));
  for (const { url } of [...catalog.tools, ...catalog.goals]) {
    assert.ok(index.includes(`](${url})`), url);
    assert.ok(read(new URL(url).pathname.slice(1) + 'index.html').includes(`rel="canonical" href="${url}"`), url);
  }
  for (const page of [home, ...goals.map(goal => read(`goals/${goal.slug}/index.html`))]) {
    const form = page.match(/<form[^>]*role="search"[^>]*>/)?.[0] ?? '';
    assert.match(form, /toolname="search_printing_tools"/);
    assert.match(form, /tooldescription="[^"]+"/);
    const input = page.match(/<input[^>]*type="search"[^>]*>/)?.[0] ?? '';
    assert.match(input, /name="q"/);
    assert.match(input, /toolparamdescription="[^"]+"/);
  }
});

test('all directory images and article thumbnails resolve after the build', () => {
  const sources = new Set();
  for (const file of ['index.html', 'about/index.html', ...resources.map(tool => `tools/${tool.slug}/index.html`)]) {
    const page = read(file);
    for (const [, src] of page.matchAll(/<img\b[^>]*\bsrc="(\/[^"]+)"/g)) sources.add(src);
  }
  for (const { slug } of goals) sources.add(`/thumbs/goals/${slug}.webp`);
  for (const src of sources) {
    assert.ok(readFileSync(new URL(`../dist/client${src}`, import.meta.url)).length, src);
  }
});
