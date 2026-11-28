// The Moon Finally Answers Back — one line, in the Moon's own voice.
//
// The Moon has listened to four billion years of wishes, howls and
// 2 a.m. promises without ever answering back. This program writes the
// first reply: a tired old rock pointing out that the howling comes
// once a month, while it has shown up every single night — and that
// a relationship takes more than one howl a month.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "You howl at me once a month and call it a relationship. " +
  "I have been here every night. Try showing up on a Tuesday.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE);
