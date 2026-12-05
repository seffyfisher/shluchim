// The homepage alone reorders posts. getPosts() remains chronological for feeds and topic pages.
const keyOf = (post) => post.data.translationKey ?? post.id.replace(/^(he|en|ar)\//, '');

// The start-here guide (Grok Bot) always leads the featured block; the other featured posts follow newest-first.
export const FEATURED_FIRST = 'grok-bot-guide';

// Homepage order: the newest non-featured post, then the featured posts, then the rest of the history.
// A featured post never takes the latest slot, so every post appears exactly once.
export function splitFeaturedPosts(posts, hebrewPosts, lang, first = FEATURED_FIRST) {
  const hebrewByKey = new Map(hebrewPosts.map((post) => [keyOf(post), post]));
  let latest = null;
  const featured = [];
  const history = [];
  // getPosts() already sorts newest first, so the first non-featured post is the latest one.
  for (const post of posts) {
    const source = lang !== 'he' ? hebrewByKey.get(keyOf(post)) ?? post : post;
    if (source.data.featured === true) featured.push(post);
    else if (latest === null) latest = post;
    else history.push(post);
  }
  // Partitioning preserves the newest-first order; only the start-here guide moves to the front.
  const lead = featured.filter((post) => keyOf(post) === first);
  return { latest, featured: [...lead, ...featured.filter((post) => keyOf(post) !== first)], history };
}
