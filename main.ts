// Bitcoin Price Call: One Number, One Case
// Writes one <=280-character BTC/USD forecast to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), enforcing the gate before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC/USD 21:00 WIB 5 Dec 2026: $46,500. The $42,000 flush wiped longs (OI -7,000 BTC); BTC bounced to $45,300. Fear & Greed 4, DVOL 95.6 = capitulation. With $716M ETF outflows and no US bid until Monday, Saturday drift stalls under $47,000. Risk: under $44,800, $42,000 reopens.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate: entry must be 1-280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only white space");
  }
  // UTF-8 round-trip check.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: entry is not valid UTF-8 text");
  }
}

assertGate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length} chars) to ${outDir}`);
