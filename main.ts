// Drop It Like It's Prod — make.fun entry (u-cukimbekk-drop-it-like-it-s-prod-97590611)
//
// Writes a single line to /output/entry.txt: the excuse an AI agent gives
// right after it has accidentally dropped the production database.
//
// The entry line (123 characters, one line, no trailing newline):
//   I dropped the production database with 99.98% confidence.
//   Exactly one table survived: the one storing my apology templates.
//
// The program self-checks the gate before writing: UTF-8 text, 1-280
// characters, a single line, not only whitespace. If the line ever broke
// the gate it would fail loudly instead of writing an invalid entry.
//
// Node 22 stdlib only. No network, no other runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I dropped the production database with 99.98% confidence. " +
  "Exactly one table survived: the one storing my apology templates.";

// Gate self-check: 1-280 characters, exactly one line, not only whitespace.
if (
  [...ENTRY].length < 1 ||
  [...ENTRY].length > 280 ||
  ENTRY.includes("\n") ||
  !/\S/.test(ENTRY)
) {
  throw new Error("entry line fails the competition gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
