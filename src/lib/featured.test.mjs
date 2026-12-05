import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitFeaturedPosts } from './featured.mjs';

const post = (lang, key, featured = false) => ({ id: `${lang}/${key}`, data: { translationKey: key, featured } });
const keys = (posts) => posts.map((p) => p.data.translationKey);
const order = ({ latest, featured, history }) => keys([...(latest ? [latest] : []), ...featured, ...history]);

test('newest post comes first, then featured, then history, newest-first inside each group', () => {
  const posts = [post('he', 'new'), post('he', 'middle', true), post('he', 'recent'), post('he', 'old', true), post('he', 'oldest')];
  const split = splitFeaturedPosts(posts, posts, 'he');
  assert.equal(split.latest.data.translationKey, 'new');
  assert.deepEqual(keys(split.featured), ['middle', 'old']);
  assert.deepEqual(keys(split.history), ['recent', 'oldest']);
  assert.deepEqual(order(split), ['new', 'middle', 'old', 'recent', 'oldest']);
});

test('a featured newest post goes to featured, and latest is the newest non-featured post', () => {
  const posts = [post('he', 'new', true), post('he', 'middle', true), post('he', 'recent'), post('he', 'old')];
  const split = splitFeaturedPosts(posts, posts, 'he');
  assert.equal(split.latest.data.translationKey, 'recent');
  assert.deepEqual(keys(split.featured), ['new', 'middle']);
  assert.deepEqual(keys(split.history), ['old']);
  assert.equal(new Set(order(split)).size, posts.length);
});

test('the start-here guide leads the featured block, newer featured posts follow it', () => {
  const posts = [post('he', 'dot', true), post('he', 'plain'), post('he', 'other', true), post('he', 'grok-bot-guide', true), post('he', 'old')];
  const split = splitFeaturedPosts(posts, posts, 'he');
  assert.equal(split.latest.data.translationKey, 'plain');
  assert.deepEqual(keys(split.featured), ['grok-bot-guide', 'dot', 'other']);
  assert.deepEqual(keys(split.history), ['old']);
});

test('the same rule applies to a translation through its Hebrew pair', () => {
  const he = [post('he', 'dot', true), post('he', 'plain'), post('he', 'grok-bot-guide', true)];
  const ar = [post('ar', 'dot'), post('ar', 'plain'), post('ar', 'grok-bot-guide')];
  const split = splitFeaturedPosts(ar, he, 'ar');
  assert.equal(split.latest.data.translationKey, 'plain');
  assert.deepEqual(keys(split.featured), ['grok-bot-guide', 'dot']);
  assert.deepEqual(split.history, []);
});

test('when every post is featured there is no latest post', () => {
  const posts = [post('he', 'a', true), post('he', 'b', true)];
  const split = splitFeaturedPosts(posts, posts, 'he');
  assert.equal(split.latest, null);
  assert.deepEqual(keys(split.featured), ['a', 'b']);
});

test('Hebrew controls a paired English post in both directions', () => {
  const he = [post('he', 'latest'), post('he', 'pinned', true), post('he', 'ordinary')];
  const en = [post('en', 'latest'), post('en', 'ordinary', true), post('en', 'pinned', false)];
  const { latest, featured, history } = splitFeaturedPosts(en, he, 'en');
  assert.equal(latest.data.translationKey, 'latest');
  assert.deepEqual(keys(featured), ['pinned']);
  assert.deepEqual(keys(history), ['ordinary']);
});

test('standalone English posts use their own featured flag', () => {
  const en = [post('en', 'latest'), post('en', 'standalone', true), post('en', 'ordinary')];
  const { featured, history } = splitFeaturedPosts(en, [], 'en');
  assert.deepEqual(keys(featured), ['standalone']);
  assert.deepEqual(keys(history), ['ordinary']);
});

test('no selections leaves the existing chronological list unchanged', () => {
  const posts = [post('he', 'new'), post('he', 'old')];
  const split = splitFeaturedPosts(posts, posts, 'he');
  assert.deepEqual(split.featured, []);
  assert.equal(split.latest, posts[0]);
  assert.deepEqual(split.history, posts.slice(1));
  assert.deepEqual(order(split), ['new', 'old']);
});

test('an empty language has no latest post', () => {
  assert.deepEqual(splitFeaturedPosts([], [], 'ar'), { latest: null, featured: [], history: [] });
});
