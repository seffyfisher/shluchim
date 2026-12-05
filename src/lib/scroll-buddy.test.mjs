import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { SCROLL_BUDDIES, frameUrl, usedExpressions, expressionFor, bubbleFor } from '../data/scroll-buddy.mjs';
import { initialMotion, onScroll, onStop, sequences, layerFrames, motionCss, loopMs, isClosed, POSES } from './scroll-buddy-motion.mjs';

const dot = SCROLL_BUDDIES.dot;
const post = (l) => readFileSync(`src/content/posts/${l}/2026-12-04-dot-central-shaliach.md`, 'utf8');

test('every frame name used anywhere exists in the frame list', () => {
  const m = dot.motion;
  const names = [dot.intro, ...dot.sections, ...m.sad, ...m.scroll, ...m.react.map((x) => x.frame), ...m.party.loop.map((x) => x.frame),
    ...m.ladder.flatMap((p) => p.loop.map((x) => x.frame)), ...m.bubble.loop.map((x) => x.frame), m.bubble.still].filter((n) => n !== 'anchor');
  for (const name of names) assert.ok(dot.frames[name], name);
  for (const c of dot.closed) assert.ok(dot.frames[c], c);
});

test('section expressions: closed-eye frames are never back to back', () => {
  const seq = [dot.intro, ...dot.sections];
  for (let i = 1; i < seq.length; i++) assert.ok(!(isClosed(dot, seq[i]) && isClosed(dot, seq[i - 1])), `${seq[i - 1]} -> ${seq[i]}`);
});

test('no sequence ever puts two closed-eye frames side by side, including the wrap-around and any section expression in the anchor slot', () => {
  const anchors = usedExpressions(dot);
  for (const [name, seq] of Object.entries(sequences(dot))) {
    for (const anchor of anchors) {
      const real = seq.map((f) => (f === 'anchor' ? anchor : f));
      if (real.length < 2) continue; // a loop of one frame never changes frame
      for (let i = 0; i < real.length; i++) {
        const a = real[i], b = real[(i + 1) % real.length];
        assert.ok(!(isClosed(dot, a) && isClosed(dot, b)), `${name} (anchor ${anchor}): ${a} -> ${b}`);
      }
    }
  }
});

test('the joy reaction, party and sad frames cannot stick: they start on open eyes, a blink is only ever a short segment', () => {
  const m = dot.motion;
  assert.ok(!isClosed(dot, m.react[0].frame), 'reaction starts open');
  assert.ok(!isClosed(dot, m.party.loop[0].frame) && !isClosed(dot, m.party.loop.at(-1).frame), 'party starts and ends open');
  for (const f of [...m.scroll, ...m.sad]) assert.ok(!isClosed(dot, f), `${f} is held for long, so it must be open`);
  for (const p of m.ladder) for (const seg of p.loop) if (isClosed(dot, seg.frame) && seg.frame !== 'anchor') assert.ok(seg.ms <= 200, `${p.name}: closed ${seg.frame} held ${seg.ms}ms`);
});

test('scroll frames never repeat back to back (also wrapping), and the ladder is in time order', () => {
  const s = dot.motion.scroll;
  for (let i = 0; i < s.length; i++) assert.notEqual(s[i], s[(i + 1) % s.length]);
  const at = dot.motion.ladder.map((p) => p.at);
  assert.equal(at[0], 0);
  assert.deepEqual([...at].sort((a, b) => a - b), at);
  assert.ok(dot.motion.ladder.length >= 3 && dot.motion.ladder.at(-1).at >= 8000 && dot.motion.ladder.at(-1).at <= 10000, 'pleading starts at about 9s');
});

test('every pose in the manifest exists', () => {
  for (const p of dot.motion.ladder) for (const seg of p.loop) assert.ok(POSES[seg.pose ?? 'none'], `${p.name}/${seg.frame}`);
});

const cfg = { stepPx: 40, stepMinMs: 90, turnPx: 24, count: dot.motion.scroll.length };
// Feeds scroll deltas at 16ms per frame and returns the scroll-frame indexes that were shown.
function play(deltas, start = initialMotion()) {
  let s = start, t = 1000, shown = [s.idx], changes = [];
  for (const dy of deltas) {
    const r = onScroll(s, dy, (t += 16), cfg);
    s = r.state;
    if (r.change) changes.push(r.change);
    if (r.stepped) shown.push(s.idx);
  }
  return { s, shown, changes };
}

test('scrolling down changes the frame about every 40px, and the first move is a "down" change (the joy cue)', () => {
  const { shown, changes } = play(Array(100).fill(10)); // 1000px at 10px per frame, 625ms/s speed
  assert.deepEqual(changes, ['down']);
  assert.ok(shown.length - 1 >= 15 && shown.length - 1 <= 25, `got ${shown.length - 1} changes`);
});

test('a fling does not flicker: at most one frame change per 90ms', () => {
  const { shown } = play(Array(60).fill(120)); // 60 frames * 16ms = ~960ms
  assert.ok(shown.length - 1 <= Math.ceil(960 / 90) + 1, `got ${shown.length - 1}`);
  assert.ok(shown.length - 1 >= 8);
});

test('slow scrolling still moves: 2px per frame gives a change every ~20 frames', () => {
  const { shown } = play(Array(200).fill(2));
  assert.ok(shown.length - 1 >= 8, `got ${shown.length - 1}`);
});

test('scrolling up is a sad change and does not advance frames; jitter does not flip the direction', () => {
  const down = play(Array(20).fill(10));
  const up = play(Array(10).fill(-5), down.s);
  assert.deepEqual(up.changes, ['up']);
  assert.equal(up.shown.length, 1);
  const jitter = play([-5, 5, -5, 5, -5, 5, 10], onStop(initialMotion()));
  assert.equal(jitter.changes.length, 1);
});

test('after a stop the next move is a fresh change (joy again), in either direction', () => {
  const a = play(Array(20).fill(10));
  const b = play([10], onStop(a.s));
  assert.deepEqual(b.changes, ['down']);
  assert.deepEqual(play([-10], onStop(a.s)).changes, ['up']);
});

test('random scrolling never produces an out-of-range frame index or a negative accumulator', () => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let s = initialMotion(), t = 0;
  for (let i = 0; i < 5000; i++) {
    if (rnd() < 0.02) s = onStop(s);
    const r = onScroll(s, Math.round((rnd() - 0.4) * 200) || 1, (t += 16), cfg);
    s = r.state;
    assert.ok(s.idx >= 0 && s.idx < cfg.count && s.acc >= 0 && s.against >= 0);
  }
});

test('generated CSS covers every state, loops add up to their timeline, and has no guillemets or em-dashes', () => {
  const css = motionCss(dot);
  for (const p of dot.motion.ladder) assert.ok(css.includes(`[data-phase="${p.name}"]`), p.name);
  assert.match(css, /\[data-react\] \.sb-main\{animation:sb-hide 600ms step-end 1\}/);
  assert.match(css, /\[data-party\] \.sb-main\{animation:sb-hide 8400ms step-end 1\}/);
  assert.match(css, /\[data-mode="sad"\] \.sb-stack \[data-n="thinking"\]/);
  dot.motion.scroll.forEach((f, i) => assert.ok(css.includes(`[data-s="${i}"] .sb-stack [data-n="${f}"]{opacity:1}`)));
  for (const p of dot.motion.ladder) if (p.loop.some((x) => x.frame !== 'anchor')) assert.ok(css.includes(`${loopMs(p.loop)}ms step-end infinite`), p.name);
  assert.doesNotMatch(css, /[\u00ab\u00bb\u2014]/);
});

test('every stacked frame has an image, and the layers need only frames from the sprite', () => {
  for (const n of layerFrames(dot)) assert.ok(existsSync(`public${frameUrl(dot, n)}`), n);
});

test('the component and manifest contain no guillemets or em-dashes', () => {
  for (const f of ['src/components/ScrollBuddy.astro', 'src/data/scroll-buddy.mjs', 'src/lib/scroll-buddy-motion.mjs']) assert.doesNotMatch(readFileSync(f, 'utf8'), /[\u00ab\u00bb\u2014]/, f);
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

test('every frame has a webp under 15KB', () => {
  for (const name of Object.keys(dot.frames)) {
    const p = `public${frameUrl(dot, name)}`;
    assert.ok(existsSync(p), p);
    assert.ok(statSync(p).size < 15 * 1024, `${p} is ${statSync(p).size} bytes`);
  }
});

test('speech bubble: Hebrew only, WhatsApp group link, final copy without guillemets or em-dashes', () => {
  const he = bubbleFor(dot, 'he');
  assert.ok(he);
  assert.equal(he.href, 'https://chat.whatsapp.com/H1FJhw9lUCV8heZMsMjkM7');
  assert.equal(he.text, 'רוצים לדבר על שלוחים עם עוד אנשים? בואו לקבוצת הווטסאפ שלנו');
  assert.equal(he.cta, 'לקבוצה');
  assert.match(he.ctaLabel, /טאב חדש/);
  assert.ok(he.ctaLabel.startsWith(he.cta), 'the accessible name starts with the visible label');
  for (const k of ['text', 'cta', 'ctaLabel', 'open', 'close']) assert.ok(he[k] && !/[\u00ab\u00bb\u2014]/.test(he[k]), k);
  assert.equal(bubbleFor(dot, 'en'), null);
  assert.equal(bubbleFor(dot, 'ar'), null);
  assert.deepEqual(Object.keys(dot.bubble), ['he']);
});

test('bubble faces: the still face is a loaded expression, the loop starts and ends open, closed frames only flash', () => {
  const b = dot.motion.bubble;
  assert.ok(usedExpressions(dot).includes(b.still) && !isClosed(dot, b.still), b.still);
  assert.ok(!isClosed(dot, b.loop[0].frame) && !isClosed(dot, b.loop.at(-1).frame));
  for (const seg of b.loop) if (isClosed(dot, seg.frame)) assert.ok(seg.ms <= 250, `${seg.frame} held ${seg.ms}ms`);
  const css = motionCss(dot);
  assert.doesNotMatch(motionCss(dot, { bubble: false }), /data-mode="bubble"/);
  assert.match(css, /\[data-mode="bubble"\] \.sb-a\[data-n="wink"\]\{display:block\}/);
  assert.ok(css.includes(`[data-mode="bubble"][data-live] .sb-happy [data-n="look-reader"]{animation:sb-bubble-look-reader ${loopMs(b.loop)}ms step-end infinite}`));
});

test('the bubble uses the native popover, and the link opens in a new tab', () => {
  const c = readFileSync('src/components/ScrollBuddy.astro', 'utf8');
  assert.match(c, /popovertarget="sb-bubble"/);
  assert.match(c, /<div class="sb-bubble" id="sb-bubble" popover>/);
  assert.match(c, /popovertargetaction="hide"/);
  assert.match(c, /target="_blank" rel="noopener"/);
  assert.match(readFileSync('src/components/PostPage.astro', 'utf8'), /<ScrollBuddy kind=\{d\.scrollBuddy\} lang=\{lang\} \/>/);
});
