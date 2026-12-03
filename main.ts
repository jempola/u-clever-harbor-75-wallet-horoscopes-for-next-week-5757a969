// Wallet Horoscopes for Next Week — u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969
// One line, at most 20 words: next week's horoscope for a crypto wallet.
// Node 22, stdlib only. Writes the horoscope to /output/entry.txt with no
// trailing newline. Deterministic: the same line on every run, no clock,
// no randomness, no environment input beyond the output directory.

import * as fs from "node:fs";
import * as path from "node:path";

const HOROSCOPE =
  "Venus enters your wallet next week, takes one look, and leaves with the gas money.";

function checkGate(line: string): void {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (line.length < 1 || line.length > 140) {
    throw new Error(`gate: line is ${line.length} chars, need 1-140`);
  }
  if (words.length > 20) {
    throw new Error(`gate: line is ${words.length} words, need at most 20`);
  }
  if (line.trim() !== line || line.includes("\n")) {
    throw new Error("gate: line must be a single line with no surrounding whitespace");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Determinism note: HOROSCOPE is a fixed literal and checkGate is pure,
// so repeated runs produce byte-identical output.
checkGate(HOROSCOPE);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), HOROSCOPE, "utf8");
