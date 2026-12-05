// Scroll buddy motion: the pure parts (scroll state machine, sequence checks, generated CSS), shared by the
// component script and the unit tests. Frame names and timings live in the manifest (src/data/scroll-buddy.mjs).

/** Body poses the generated keyframes can hold. Individual transform properties, so they combine with other animations. */
export const POSES = {
  none: 'translate:0 0;rotate:0deg;scale:1 1',
  lean: 'translate:7% 4%;rotate:6deg;scale:1 1',
  droop: 'translate:0 6%;rotate:-5deg;scale:1 .95',
  beg: 'translate:0 3%;rotate:4deg;scale:1.07 1.07',
};

export const initialMotion = () => ({ dir: 'rest', acc: 0, against: 0, idx: 0, lastAt: -Infinity });

/**
 * One scroll delta in, new state out. `change` is 'down' or 'up' when the reader starts or really turns around
 * (the cue for the joy or sad reaction); `stepped` is true when the scroll frame should advance (every stepPx going down).
 */
export function onScroll(s, dy, now, cfg) {
  const d = dy > 0 ? 'down' : 'up', px = Math.abs(dy);
  let { dir, acc, against, idx, lastAt } = s, change = null, stepped = false;
  if (dir === 'rest') { dir = d; change = d; acc = 0; against = 0; }
  else if (d !== dir) {
    against += px;
    if (against >= cfg.turnPx) { dir = d; change = d; acc = 0; against = 0; }
  } else against = 0;
  if (dir === d && dir === 'down') {
    acc += px;
    if (acc >= cfg.stepPx) {
      if (now - lastAt >= cfg.stepMinMs) { acc = 0; idx = (idx + 1) % cfg.count; lastAt = now; stepped = true; }
      else acc = cfg.stepPx;
    }
  }
  return { state: { dir, acc, against, idx, lastAt }, change, stepped };
}

export const onStop = (s) => ({ ...s, dir: 'rest', acc: 0, against: 0 });

export const isClosed = (buddy, name) => buddy.closed.includes(name);

/** Total length of a timed loop. */
export const loopMs = (loop) => loop.reduce((t, seg) => t + seg.ms, 0);

/** Every frame sequence the frog can play, as cyclic lists of frame names ('anchor' stands for any section expression). */
export function sequences(buddy) {
  const m = buddy.motion;
  return {
    scroll: m.scroll,
    sad: m.sad,
    react: m.react.map((x) => x.frame),
    party: m.party.loop.map((x) => x.frame),
    ...Object.fromEntries(m.ladder.map((p) => [`ladder:${p.name}`, p.loop.map((x) => x.frame)])),
    ...(m.bubble ? { bubble: m.bubble.loop.map((x) => x.frame) } : {}),
  };
}

/** Names of the frames each stacked layer needs (anchors are rendered separately, one per section expression). */
export function layerFrames(buddy) {
  const m = buddy.motion, seen = new Set();
  const add = (n) => { if (n !== 'anchor') seen.add(n); };
  m.scroll.forEach(add); m.sad.forEach(add);
  m.ladder.forEach((p) => p.loop.forEach((x) => add(x.frame)));
  return [...seen];
}

const pct = (v, total) => `${+((v / total) * 100).toFixed(3)}%`;

// Opacity keyframes for one frame of a timed loop: on during its segments, off otherwise, with hard cuts (step-end).
function opacityFrames(loop, match) {
  const total = loopMs(loop);
  let t = 0, rows = [];
  for (const seg of loop) { rows.push(`${pct(t, total)}{opacity:${match(seg.frame) ? 1 : 0}}`); t += seg.ms; }
  rows.push(`100%{opacity:${match(loop.at(-1).frame) ? 1 : 0}}`);
  return rows.join('');
}

// Body pose keyframes of a timed loop: hold each segment's pose, ease into the next during its last tenth.
function poseFrames(loop) {
  const total = loopMs(loop);
  let t = 0, rows = [];
  for (const seg of loop) {
    const pose = POSES[seg.pose ?? 'none'], ramp = Math.min(seg.ms * 0.35, 350);
    rows.push(`${pct(t, total)}{${pose}}${pct(t + seg.ms - ramp, total)}{${pose}}`);
    t += seg.ms;
  }
  rows.push(`100%{${POSES[loop[0].pose ?? 'none']}}`);
  return rows.join('');
}

/** All frame-dependent CSS for a buddy: which frame shows in which state, and the timed loops. Pure string in, string out. */
export function motionCss(buddy, { bubble = true } = {}) {
  const m = buddy.motion, R = '.scroll-buddy', css = [];
  m.scroll.forEach((f, i) => css.push(`${R}[data-mode="scroll"][data-s="${i}"] .sb-stack [data-n="${f}"]{opacity:1}`));
  m.sad.forEach((f) => css.push(`${R}[data-mode="sad"] .sb-stack [data-n="${f}"]{opacity:1}`));
  for (const p of m.ladder) {
    const sel = `${R}[data-mode="rest"][data-phase="${p.name}"]`, T = loopMs(p.loop);
    if (p.loop.every((x) => x.frame === 'anchor')) { css.push(`${sel} .sb-anchors{opacity:1}`); continue; }
    const names = [...new Set(p.loop.map((x) => x.frame))];
    for (const n of names) {
      const target = n === 'anchor' ? '.sb-anchors' : `.sb-stack [data-n="${n}"]`;
      const kf = `sb-${p.name}-${n}`;
      css.push(`@keyframes ${kf}{${opacityFrames(p.loop, (f) => f === n)}}`);
      css.push(`${sel} ${target}{animation:${kf} ${T}ms step-end infinite}`);
    }
    css.push(`@keyframes sb-${p.name}-pose{${poseFrames(p.loop)}}`);
    css.push(`${sel} .sb-body{animation:sb-${p.name}-pose ${T}ms ease-in-out infinite}`);
  }
  // Joy reaction and party: finite timed loops on their own layers; the main layer is hidden for exactly as long.
  const timed = (attr, layer, loop, rounds, hopMs, hop) => {
    const T = loopMs(loop), total = T * rounds;
    for (const n of new Set(loop.map((x) => x.frame))) {
      const kf = `sb-${attr}-${n}`;
      css.push(`@keyframes ${kf}{${opacityFrames(loop, (f) => f === n)}}`);
      css.push(`${R}[data-${attr}] ${layer} [data-n="${n}"]{animation:${kf} ${T}ms step-end ${rounds}}`);
    }
    css.push(`${R}[data-${attr}] .sb-main{animation:sb-hide ${total}ms step-end 1}`);
    css.push(`${R}[data-${attr}] ${layer}{animation:${hop} ${hopMs}ms ease-in-out ${Math.round(total / hopMs)}}`);
  };
  timed('react', '.sb-react', m.react, 1, loopMs(m.react), 'sb-pop');
  timed('party', '.sb-party', m.party.loop, m.party.rounds, m.party.hopMs, 'sb-hop');
  // Bubble open (data-mode="bubble"): the still expression until the frames are loaded (data-live), then the happy loop.
  // No other generated rule matches this mode, so the ladder, scroll and sad states are all off while it is open.
  if (bubble && m.bubble) {
    const B = `${R}[data-mode="bubble"]`, loop = m.bubble.loop, T = loopMs(loop);
    css.push(`${B} .sb-anchors{opacity:1}${B} .sb-a{display:none}${B} .sb-a[data-n="${m.bubble.still}"]{display:block}`);
    css.push(`${B}[data-live] .sb-anchors{opacity:0}${B}[data-live] .sb-happy{visibility:visible}`);
    for (const n of new Set(loop.map((x) => x.frame))) {
      const kf = `sb-bubble-${n}`;
      css.push(`@keyframes ${kf}{${opacityFrames(loop, (f) => f === n)}}`);
      css.push(`${B}[data-live] .sb-happy [data-n="${n}"]{animation:${kf} ${T}ms step-end infinite}`);
    }
    css.push(`${B} .sb-body{animation:sb-pop 600ms ease-in-out 1}`);
  }
  return css.join('\n');
}
