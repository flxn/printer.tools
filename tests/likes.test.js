import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { test } from 'node:test';
import { GET } from '../src/pages/api/likes/top.js';
import { loadLikeCounts } from '../src/utils/likeCounts.js';

test('cards fetch every count in one request while the leaderboard still defaults to ten', async t => {
  const likes = Object.fromEntries(Array.from({ length: 14 }, (_, count) => [`tool-${count}`, { count }]));
  t.mock.method(fs, 'readFile', async () => JSON.stringify(likes));
  const get = path => GET({ url: new URL(path, 'https://printer.tools') });
  const leaderboard = await (await get('/api/likes/top')).json();
  assert.equal(leaderboard.topLiked.length, 10);
  assert.equal(leaderboard.topLiked[0].count, 13);

  const request = t.mock.method(globalThis, 'fetch', get);
  const counts = await loadLikeCounts();
  assert.equal(request.mock.callCount(), 1);
  assert.equal(counts['tool-13'], 13);
  assert.equal(counts['tool-1'], 1);
  assert.equal(counts['tool-0'], 0);
});

test('missing API and unavailable browser storage leave cards without likes', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  assert.deepEqual(await loadLikeCounts(), {});
});
