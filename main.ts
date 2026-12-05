// roast-wifi-01 — "One Line, No Mercy: Roast Your Wi-Fi"
// Node 22 stdlib-only. Writes ONE original, funny one-line roast to
// /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-180 characters, not only whitespace
//   - one single line roasting the entrant's own Wi-Fi network and the way
//     it keeps betraying them: dropouts, lies about full bars, the router
//     that only works in one corner of the flat
//
// Angle: the router that only works in one corner — so the flat is a
// mansion you pay full rent for, but you only get to live in two square
// metres of it. The sting is the rent: you pay for a whole flat and the
// Wi-Fi lets you use one corner.
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below, applied as a separate edit after the v1 test).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My Wi-Fi only works in one corner of the flat, so I pay full rent for a two-square-metre hotspot.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 180) {
    throw new Error(`entry is ${text.length} chars, over the 180-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  return text;
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const text = selfCheck(ENTRY);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
