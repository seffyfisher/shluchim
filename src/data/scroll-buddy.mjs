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
    // they are never back to back in `sections`.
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
    // Closed-eye frames: blink (02), joy (07), cheer (12). They may only appear for a moment (a blink) or between
    // open-eye frames, never back to back, because two closed frames in a row look stuck. src/lib/scroll-buddy.test.mjs enforces it.
    closed: ['blink', 'joy', 'cheer'],
    // The frog's job: keep the reader reading. Every state is listed here by frame name, so a new frame
    // (see the "missing frames" list in the PR) only needs a webp in public/images/scroll-buddy/dot/, an entry in
    // `frames` above and a name swapped into one of these lists. The CSS is generated from this block (src/lib/scroll-buddy-motion.mjs).
    // The text column is always to the frog's right (it sits in the left margin, also in RTL), so "toward the text" = looking right.
    motion: {
      stepPx: 40, //          scrolling down: change frame every 40px ...
      stepMinMs: 90, //       ... but never faster than every 90ms (a fling would just flicker)
      turnPx: 24, //          scrolling the other way for 24px counts as a real change of direction (ignores jitter)
      stopMs: 220, //         no scroll for 220ms = the reader stopped
      anchorPollMs: 250, //   while scrolling, re-check which section the reader is in at most this often
      awayMs: 4000, //        sad face after coming back to the tab, then the pleading phase
      // Scrolling down: curious eyes cycling over the text and a little down (the CSS leans the body toward the text and bobs it).
      scroll: ['look-right', 'curious', 'look-right-strong', 'curious'],
      // Scrolling up, or back from another tab: a sad look (the CSS droops the body).
      sad: ['thinking'],
      // The moment the reader scrolls down again: a wink, then joy, then back to the scroll frames.
      react: [{ frame: 'wink', ms: 160, pose: 'none' }, { frame: 'joy', ms: 440, pose: 'none' }],
      // The takeaways section (the 'cheer' anchor): wild joy, bouncing. Starts and ends on open eyes.
      party: {
        loop: [{ frame: 'surprise', ms: 240 }, { frame: 'cheer', ms: 240 }, { frame: 'surprise', ms: 240 }, { frame: 'joy', ms: 240 }, { frame: 'wink', ms: 240 }],
        rounds: 7, hopMs: 600,
      },
      // The guilt ladder once the reader stops, in time order. 'anchor' = the current section's expression.
      // Each phase starts `at` ms after the stop; the loop repeats until the reader moves.
      // Poses (CSS): none, lean (toward the text), droop (sad), beg (leaning in, pleading).
      ladder: [
        { name: 'settle', at: 0, loop: [{ frame: 'anchor', ms: 1200, pose: 'none' }] },
        // A few seconds: look straight at the reader, blink, glance at the text ("come on"), back to the section's face.
        { name: 'look', at: 1200, loop: [
          { frame: 'look-reader', ms: 1800, pose: 'none' }, { frame: 'blink', ms: 140, pose: 'none' }, { frame: 'look-reader', ms: 800, pose: 'none' },
          { frame: 'look-right', ms: 1000, pose: 'lean' }, { frame: 'look-right-strong', ms: 700, pose: 'lean' },
          { frame: 'look-reader', ms: 1500, pose: 'none' }, { frame: 'anchor', ms: 1000, pose: 'none' },
        ] },
        // Stopped for ~9s or more: pleading, then disappointed.
        { name: 'plead', at: 9000, loop: [
          { frame: 'look-reader', ms: 1400, pose: 'beg' }, { frame: 'thinking', ms: 1500, pose: 'droop' }, { frame: 'look-reader', ms: 1100, pose: 'beg' },
          { frame: 'blink', ms: 160, pose: 'beg' }, { frame: 'look-reader', ms: 1200, pose: 'beg' }, { frame: 'suspicious', ms: 1500, pose: 'droop' },
        ] },
      ],
      // Tapping the frog (Hebrew only, see `bubble` below): happy while the speech bubble is open, the guilt ladder paused.
      // `still` is shown until the frames have loaded and under reduced motion (it must be a section/intro expression).
      // The loop starts and ends on open eyes; the one closed frame (joy) is a short flash between open ones.
      bubble: {
        still: 'wink',
        loop: [{ frame: 'look-reader', ms: 1400 }, { frame: 'joy', ms: 220 }, { frame: 'wink', ms: 900 }, { frame: 'surprise', ms: 600 }, { frame: 'look-reader', ms: 1100 }, { frame: 'wink', ms: 700 }],
      },
    },
    // Speech bubble copy, keyed by page language: the ONE place to edit it. A language without an entry gets no
    // button and no bubble (the frog stays decorative). The WhatsApp group is Hebrew only, so only `he` is here.
    bubble: {
      he: {
        text: 'רוצים לדבר על שלוחים עם עוד אנשים? בואו לקבוצת הווטסאפ שלנו',
        cta: 'לקבוצה',
        ctaLabel: 'לקבוצה של שלוחים בווטסאפ, נפתח בטאב חדש', // starts with the visible label (WCAG 2.5.3, voice control)
        href: 'https://chat.whatsapp.com/H1FJhw9lUCV8heZMsMjkM7',
        open: 'הצפרדע: הזמנה לקבוצת הווטסאפ שלנו',
        close: 'סגירה',
      },
    },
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

/** Expressions actually used (intro + sections), deduplicated, in first-use order. */
export const usedExpressions = (buddy) => [...new Set([buddy.intro, ...buddy.sections])];

/** Expression for a section index (-1 = before the first h2). Mirrors the inline script in ScrollBuddy.astro. */
export function expressionFor(buddy, index) {
  if (index < 0 || !buddy.sections.length) return buddy.intro;
  return buddy.sections[index % buddy.sections.length];
}

/** Speech bubble copy for a page language, or null (no button, no bubble). */
export const bubbleFor = (buddy, lang) => buddy.bubble?.[lang] ?? null;
