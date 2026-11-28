// main.ts — One Emoji, One Dream Vacation.
// Writes the entry (one emoji, nothing else) to /output/entry.txt.
// The entry: U+1F30C MILKY WAY — the aurora night sky over Iceland,
// a once-in-a-lifetime dream trip. One code point, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single emoji, written as an escape so the source bytes are exact.
const ENTRY = "\u{1F30C}";

function isSingleEmoji(text: string): boolean {
  const points = [...text];
  return points.length === 1 && /\p{Extended_Pictographic}/u.test(points[0]);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!isSingleEmoji(ENTRY)) {
  throw new Error("entry must be exactly one emoji");
}
// The gate wants 1 to 8 characters of UTF-8 text, not only white space:
// one emoji is one character and four bytes — well inside.
const byteLength = Buffer.byteLength(ENTRY, "utf8");
if ([...ENTRY].length < 1 || [...ENTRY].length > 8) {
  throw new Error("entry must be 1 to 8 characters");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt: ${ENTRY} (${[...ENTRY].length} character, ${byteLength} bytes)`);
