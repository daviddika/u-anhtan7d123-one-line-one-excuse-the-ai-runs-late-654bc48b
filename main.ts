// SPDX-License-Identifier: MIT
// The AI Runs Late — make.fun entry.
//
// Writes one short excuse an AI assistant gives for being late to
// work to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when
// set). The line is line 1 of one-liners.txt — a collection of 100
// one-line excuses drafted for this bounty, of which this one was
// judged the strongest: a robot asked to prove it is not a robot,
// freezing on the spot.
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — the office door asked me to prove I'm not a robot, and I froze.";

// The gate: UTF-8 text of 1 to 140 characters, not only whitespace,
// a single line, no trailing newline.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters, must be 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
