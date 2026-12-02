// The Alarm Clock's Funniest Excuse — make.fun Mini entry.
//
// This program writes the alarm clock's own excuse to entry.txt.
// The clock speaks for itself: a little corrupt, a little defensive,
// and quick to blame the pillow. The first draft ("I overslept too")
// was honest but flat, so this revision gives the clock a motive and
// an accomplice instead: it took a bribe and is proud of the deal.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Your pillow bribed me with five more minutes, and honestly, it had a point.";

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const text = EXCUSE.trim();
  if (text.length === 0 || text.length > 100) {
    throw new Error(`entry must be 1-100 chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
