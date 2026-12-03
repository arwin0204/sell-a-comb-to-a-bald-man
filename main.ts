// Sell a Comb to a Bald Man in One Line — make.fun entry (program/v1).
// Writes exactly one sales line (90 characters, under the 199 cap)
// to /output/entry.txt. Deterministic: no input, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sunscreen for snowmen, SPF 50, $12 a bottle — because melting is not a skincare routine.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
