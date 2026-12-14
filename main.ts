// The Funniest One-Line Late Excuse — make.fun entry
//
// The joke: it is not a grand disaster, it is a tiny domestic loop.
// A neighbour's parrot has perfectly learned the doorbell, so every
// cheerful "ding-dong" sends the speaker to an empty doorstep.
// "Four times" is the beat — once is a mistake, four is a pattern,
// and admitting the pattern is what makes the excuse endearing
// instead of suspicious. It is good-natured, sayable out loud in
// one breath, and blames nobody but a very talented bird.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — the neighbour's parrot learned my doorbell, and I answered the door to nobody four times.";

/**
 * Enforce the kit gate before anything touches disk:
 * UTF-8 text, 1–160 characters, not only whitespace,
 * and a single line with no padding around the edges.
 */
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(
      `late excuse must fit in 1-160 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line (no newline or CR)");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  validateLine(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // Create the output directory if needed. Never delete the
  // directory itself — the grader may mount it as a volume.
  mkdirSync(outDir, { recursive: true });

  // Write the exact line as UTF-8, with no trailing newline added.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
