// DEADCHANNEL — Pitch a Game in One Line (make.fun)
// Writes the one-line game pitch to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH =
  "DEADCHANNEL: grow a garden on dead TV channels \u2014 water the static, prune the interference, harvest the show before the broadcast ends.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");

// Write-back verification: read the file back and confirm it is
// byte-for-byte identical to the pitch, and within the 1-140 char gate.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== PITCH) {
  console.error("MISMATCH: /output/entry.txt differs from the pitch");
  process.exit(1);
}
if (written.length < 1 || written.length > 140) {
  console.error(`GATE FAIL: entry is ${written.length} chars (must be 1-140)`);
  process.exit(1);
}
console.log(`Verified: ${written.length} chars, matches pitch exactly`);
