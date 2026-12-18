// SEF-189: the speaker avatars in the Eran/Tzvika post show a still pose and name an animated file that varies as you scroll.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const post = readFileSync(new URL('../content/posts/he/2026-12-14-eran-seffy-tzvika.md', import.meta.url), 'utf8');
const P = '2026-12-14-eran-seffy-tzvika-avatar-';
const NAMES = { seffy: 'ספי', tzvika: 'צביקה' };
const file = (name) => new URL('../../public/images/posts/' + name, import.meta.url);
const turns = [...post.matchAll(new RegExp('<img class="sef189-av" src="/images/posts/(' + P + '(seffy|tzvika)-(?:nod-)?rest-256\\.webp)" data-anim="/images/posts/(' + P + '(seffy|tzvika)-(talk|think|blink|nod|brow)-256\\.webp)" alt="([^"]*)"', 'g'))]
  .map(([, rest, speaker, anim, animSpeaker, motion, alt]) => ({ rest, speaker, anim, animSpeaker, motion, alt }));

test('every dialogue avatar starts on its speaker\'s still pose and names an animated file', () => {
  assert.equal(turns.length, (post.match(/class="sef189-av"/g) || []).length);
  assert.equal(turns.length, 26);
  for (const [n, t] of turns.entries()) {
    assert.equal(t.animSpeaker, t.speaker, `turn ${n + 1} speaker`);
    assert.equal(t.alt, NAMES[t.speaker], `turn ${n + 1} alt`);
    statSync(file(t.rest));
    assert.equal(t.rest.includes('-nod-rest-'), t.motion === 'nod', 'turn ' + (n + 1) + ': nod turns rest on the first frame of their own nod file');
    assert.ok(readFileSync(file(t.anim)).includes('ANMF'), t.anim + ' is not an animated WebP');
    assert.ok(!readFileSync(file(t.rest)).includes('ANMF'), t.rest + ' should be still');
  }
});

test('no two adjacent avatars share a motion, whoever speaks', () => {
  for (let i = 1; i < turns.length; i++) assert.notEqual(turns[i].motion, turns[i - 1].motion, `turns ${i} and ${i + 1}`);
});

test('a speaker never repeats the motion of their own previous turn', () => {
  const last = {};
  for (const [n, t] of turns.entries()) {
    assert.notEqual(t.motion, last[t.speaker], `turn ${n + 1} (${t.speaker})`);
    last[t.speaker] = t.motion;
  }
});

test('all avatar files together stay under 1MB', () => {
  const names = new Set(turns.flatMap((t) => [t.rest, t.anim]));
  const bytes = [...names].reduce((sum, n) => sum + statSync(file(n)).size, 0);
  assert.ok(bytes < 1_000_000, `${bytes} bytes`);
});

test('the swap script respects reduced motion and only swaps on screen', () => {
  assert.match(post, /prefers-reduced-motion: reduce/);
  assert.match(post, /IntersectionObserver/);
});
