// Entry for make.fun's "Pitch a Game in One Line" bounty.
// The pitch itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-140 characters, not only white space) and
// copies it to /output/entry.txt, where the judge reads it.
//
// The line (140 chars): a retired lighthouse keeper haggles with the sea
// over which ships may pass — and tonight the sea names his daughter's
// ship as the price. The hook is the haggling itself: the keeper is not
// fighting the sea, he is negotiating with it, and the negotiation has
// just turned personal.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 140) {
  throw new Error(`entry must be at most 140 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// A pitch names its game: the title comes before the first colon.
if (!/^[^:]{2,40}: /.test(line)) {
  throw new Error("entry must name the game before the first colon");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
