// One Line, 2027 — a single bold prediction about gold in 2027.
//
// The program writes exactly one sentence to /output/entry.txt.
// Deterministic by design: no clock, no network, no randomness —
// the line is fixed, so every run produces the same byte-identical text.
//
// Before writing, the line is checked against the competition's own
// gate (UTF-8 text, 1 to 200 characters, not only whitespace, a single
// sentence), so a bad line fails loudly here instead of silently
// failing the sealed scorer on the server.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Gold will trade at $5,500 in 2027, and the people who called it a 'barbarous relic' will call it 'a strategic allocation.'";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single sentence on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
