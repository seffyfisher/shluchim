// Scroll buddy manifest: the one place that maps a post's h2 sections to frog frames.
// A post opts in with `scrollBuddy: <key>` in its frontmatter (key of SCROLL_BUDDIES). Other posts get nothing.
//
// Swapping or re-exporting the sprite is one step:
//   node scripts/scroll-buddy-sprite.mjs dot /path/to/frog-sprite
// It reads each frame's `src` PNG, pads it (room for the hop), applies `dy`, and writes a small webp
// to public/images/scroll-buddy/<key>/<name>.webp. Section order is the same in HE, EN and AR.

export const SCROLL_BUDDY_SIZE = 288; // px, about 2x the largest display size (9rem in the desktop gutter)
export const SCROLL_BUDDY_PAD = 0.1; // share of the canvas left empty on every side, so the hop and fades never clip

export const SCROLL_BUDDIES = {
  dot: {
    dir: '/images/scroll-buddy/dot/',
    // Names describe what the eyes do: the frog has no hands. Closed eyes: blink (02), joy (07), cheer (12);
    // they are never back to back in `sections` and never used for the gaze.
    // name -> source PNG. Optional dy: pixels (in the 1024px source) to move the frog down, so it doesn't jump in place.
    frames: {
      curious: { src: 'frog-01-curious.png' },
      blink: { src: 'frog-02-blink.png' },
      surprise: { src: 'frog-03-surprise.png' },
      thinking: { src: 'frog-04-thinking.png' },
      'eye-roll': { src: 'frog-05-eye-roll.png' },
      suspicious: { src: 'frog-06-suspicious.png' },
      joy: { src: 'frog-07-joy.png' },
      wink: { src: 'frog-08-wave.png' },
      'look-reader': { src: 'frog-09-look-reader.png' },
      'look-right': { src: 'frog-10-look-right.png' },
      'look-right-strong': { src: 'frog-11-point-right.png' },
      cheer: { src: 'frog-12-cheer.png' },
    },
    // Slow CSS gaze cycle layered on every expression: a glance right toward the text, then back at the reader.
    // Per-expression overrides go in gazeFor, e.g. gazeFor: { thinking: { reader: 'look-reader', right: 'look-right-strong' } }.
    gaze: { reader: 'look-reader', right: 'look-right' },
    gazeFor: {},
    // Shown before the reader reaches the first h2.
    intro: 'wink',
    // One entry per h2, in order (frames 01-08, plus 11 and 12 as accents). Past the end, the list cycles.
    sections: [
      'blink', //             1  In the beginning there was Tamagotchi (nostalgic, eyes closed)
      'curious', //           2  And then I made a Pet
      'surprise', //          3  So what is dot?
      'thinking', //          4  Where the difference from Work or Codex shows
      'look-right-strong', // 5  The most useful request (a strong look at the text)
      'suspicious', //        6  Automation and Grok Bot
      'joy', //               7  What did I especially love about dot? (eyes closed)
      'curious', //           8  What you need
      'wink', //              9  How do you get started?
      'eye-roll', //         10  And if something doesn't work
      'thinking', //         11  dot vs Grok Bot, in short (weighing the two)
      'cheer', //            12  What to take from here (accent at the end, eyes closed)
    ],
  },
};

export const SCROLL_BUDDY_KEYS = /** @type {[string, ...string[]]} */ (Object.keys(SCROLL_BUDDIES));

/** Public URL of one frame. */
export const frameUrl = (buddy, name) => `${buddy.dir}${name}.webp`;

/** Gaze frames for an expression (override or the buddy default). */
export const gazeOf = (buddy, name) => buddy.gazeFor[name] ?? buddy.gaze;

/** Expressions actually used (intro + sections), deduplicated, in first-use order. */
export const usedExpressions = (buddy) => [...new Set([buddy.intro, ...buddy.sections])];

/** Expression for a section index (-1 = before the first h2). Mirrors the inline script in ScrollBuddy.astro. */
export function expressionFor(buddy, index) {
  if (index < 0 || !buddy.sections.length) return buddy.intro;
  return buddy.sections[index % buddy.sections.length];
}
