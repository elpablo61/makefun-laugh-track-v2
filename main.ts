import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Laugh Track: The Crypto Trading Joke — one line, under 200 characters.
// Setup: a stranger's rocket emoji. Turn: the rocket was a firework.
// Payoff: the money is the smoke.
const LINE =
  "I FOMO'd in at the top because a stranger named CryptoKing88 posted a rocket emoji. The rocket was a firework. My money was the smoke.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
