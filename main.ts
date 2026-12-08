// Write one sentence that makes a stranger smile to /output/entry.txt.
//
// The sentence is a single fixed string: a small, sincere twist — the
// best part of the writer's day was deciding a complete stranger
// deserved to hear that they are doing better than they think.
// Warmth first (a genuine affirmation aimed at a stranger), wit second
// (the sentence is about the act of writing it), originality third
// (no stock compliment, no cliche).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The best part of my day was deciding that a complete stranger deserved to hear this: you are doing better than you think.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
