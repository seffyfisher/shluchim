// SEF-189: the speaker avatars in the Eran/Tzvika post must vary as you scroll.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const post = readFileSync(new URL('../content/posts/he/2026-12-14-eran-seffy-tzvika.md', import.meta.url), 'utf8');
const NAMES = { seffy: 'ספי', tzvika: 'צביקה' };
const turns = [...post.matchAll(/<img class="sef189-av" src="\/images\/posts\/(2026-12-14-eran-seffy-tzvika-avatar-(seffy|tzvika)-(talk|think|blink|nod|brow)-t(\d{2})-256\.webp)" alt="([^"]*)"/g)]
  .map(([, file, speaker, motion, turn, alt]) => ({ file, speaker, motion, turn: Number(turn), alt }));

test('every dialogue avatar is a per-turn animated file', () => {
  assert.equal(turns.length, (post.match(/class="sef189-av"/g) || []).length);
  assert.equal(turns.length, 26);
  turns.forEach((t, i) => {
    assert.equal(t.turn, i + 1, `turn ${i + 1} file numbering`);
    assert.equal(t.alt, NAMES[t.speaker], `turn ${t.turn} alt`);
    assert.ok(existsSync(new URL('../../public/images/posts/' + t.file, import.meta.url)), t.file);
  });
});

test('no two adjacent avatars share a motion, whoever speaks', () => {
  for (let i = 1; i < turns.length; i++) assert.notEqual(turns[i].motion, turns[i - 1].motion, `turns ${i} and ${i + 1}`);
});

test("a speaker never repeats the motion of their own previous turn", () => {
  const last = {};
  for (const t of turns) {
    assert.notEqual(t.motion, last[t.speaker], `turn ${t.turn} (${t.speaker})`);
    last[t.speaker] = t.motion;
  }
});

test('adjacent avatars start their motion at different times', () => {
  const firstFrameMs = (file) => {
    const b = readFileSync(new URL('../../public/images/posts/' + file, import.meta.url));
    const i = b.indexOf('ANMF');
    assert.ok(i > 0, file + ' is not an animated WebP');
    return b.readUIntLE(i + 8 + 12, 3);
  };
  const holds = turns.map((t) => firstFrameMs(t.file));
  for (let i = 1; i < holds.length; i++) assert.notEqual(holds[i], holds[i - 1], `turns ${i} and ${i + 1} rest-frame length`);
});
