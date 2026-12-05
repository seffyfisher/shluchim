import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { SCROLL_BUDDIES, frameUrl, gazeOf, usedExpressions, expressionFor } from '../data/scroll-buddy.mjs';

const dot = SCROLL_BUDDIES.dot;
const post = (l) => readFileSync(`src/content/posts/${l}/2026-12-04-dot-central-shaliach.md`, 'utf8');

test('every section, the intro and the gaze frames exist in the frame list', () => {
  for (const name of [dot.intro, ...dot.sections, dot.gaze.reader, dot.gaze.right]) assert.ok(dot.frames[name], name);
  for (const g of Object.values(dot.gazeFor)) for (const n of [g.reader, g.right]) assert.ok(dot.frames[n], n);
});

test('closed-eye frames are never back to back and never drive the gaze', () => {
  const closed = new Set(['blink', 'joy', 'cheer']);
  const seq = [dot.intro, ...dot.sections];
  for (let i = 1; i < seq.length; i++) assert.ok(!(closed.has(seq[i]) && closed.has(seq[i - 1])), `${seq[i - 1]} -> ${seq[i]}`);
  for (const g of [dot.gaze, ...Object.values(dot.gazeFor)]) assert.ok(!closed.has(g.reader) && !closed.has(g.right));
});

test('section list matches the h2 count in HE, EN and AR', () => {
  for (const l of ['he', 'en', 'ar']) {
    const h2 = post(l).split('\n').filter((line) => line.startsWith('## ')).length;
    assert.equal(h2, dot.sections.length, l);
    assert.match(post(l), /^scrollBuddy: dot$/m, l);
  }
});

test('only the dot post opts in', () => {
  for (const l of ['he', 'en', 'ar']) {
    for (const f of readdirSync(`src/content/posts/${l}`)) {
      if (f.startsWith('2026-12-04-dot-central-shaliach')) continue;
      assert.doesNotMatch(readFileSync(`src/content/posts/${l}/${f}`, 'utf8'), /^scrollBuddy:/m, `${l}/${f}`);
    }
  }
});

test('expressionFor: intro before the first h2, in order, then cycles', () => {
  assert.equal(expressionFor(dot, -1), dot.intro);
  assert.equal(expressionFor(dot, 0), dot.sections[0]);
  assert.equal(expressionFor(dot, dot.sections.length - 1), 'cheer');
  assert.equal(expressionFor(dot, dot.sections.length), dot.sections[0]);
  assert.equal(new Set(usedExpressions(dot)).size, usedExpressions(dot).length);
});

test('gazeOf falls back to the buddy default', () => {
  assert.deepEqual(gazeOf(dot, 'curious'), dot.gaze);
  assert.deepEqual(gazeOf({ ...dot, gazeFor: { curious: { reader: 'a', right: 'b' } } }, 'curious'), { reader: 'a', right: 'b' });
});

test('every frame has a webp under 15KB', () => {
  for (const name of Object.keys(dot.frames)) {
    const p = `public${frameUrl(dot, name)}`;
    assert.ok(existsSync(p), p);
    assert.ok(statSync(p).size < 15 * 1024, `${p} is ${statSync(p).size} bytes`);
  }
});
