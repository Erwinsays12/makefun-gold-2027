// One Line, 2027 — a single bold prediction about gold in 2027.
//
// The program writes exactly one sentence to /output/entry.txt.
// Deterministic by design: no clock, no network, no randomness —
// the line is fixed, so every run produces the same byte-identical text.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Gold will trade at $5,500 in 2027, and the people who called it a 'barbarous relic' will call it 'a strategic allocation.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
