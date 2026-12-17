// Cat's Out-of-Office — one-line entry for make.fun.
// Writes the cat's out-of-office auto-reply to /output/entry.txt.
// Node 22 standard library only; deterministic, no network, no input.
// Revised: gate check kept explicit before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My human is on vacation, so I'm out of office too — covering her inbox " +
  "from her chair. Your email has been knocked off the counter; I'll " +
  "scream about it at 3 a.m.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
if (LINE.trim().length === 0 || [...LINE].length > 200) {
  throw new Error(`entry line out of gate: ${[...LINE].length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${[...LINE].length}-character line to ${join(outDir, "entry.txt")}`);
