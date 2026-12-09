// Funniest "I'm Not a Robot" Proof Wins — make.fun hand-in program
// (Node 22, standard library only).
//
// The entry is one sentence, at most 25 words (and inside the 1-250
// character gate), proving its writer is definitely a human and not an AI
// agent passing a test. The joke turns the CAPTCHA's own logic against it:
// failing the traffic-light test three times is exactly the kind of
// clumsy, stubborn, very human thing a bot would never do — a bot either
// passes instantly or never tries at all.
//
// This program writes the sentence to /output/entry.txt and a small
// dossier.json beside it describing the hand-in. No network, no randomness,
// no clock, no environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one sentence, 23 words, 123 characters.
const ENTRY =
  "I have failed the 'select all traffic lights' test three times, which is precisely the sort of thing only a human would do.";

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 250 characters, one sentence of at most 25 words,
// ending in terminal punctuation, not only white space. Fail loudly instead
// of handing in an entry the scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 250) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-250 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
const words = ENTRY.trim().split(/\s+/).length;
if (words > 25) {
  console.error(`main.ts: entry is ${words} words, outside the 25-word gate`);
  process.exit(1);
}
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter((s) => s.trim()).length;
if (sentences !== 1) {
  console.error(`main.ts: entry is ${sentences} sentences, expected exactly 1`);
  process.exit(1);
}
if (!/[.!?]$/.test(ENTRY.trim())) {
  console.error('main.ts: entry does not end in terminal punctuation');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8',
  title: 'Funniest "I\'m Not a Robot" Proof Wins',
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  words,
  sentences,
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${words} words, ${sentences} sentence)`);
console.error('main.ts: dossier.json written');
