// Bitcoin Price Call: One Number, One Case — entry program (program/v1).
// Writes one short forecast to /output/entry.txt: a specific BTC/USD price
// for 21:00 WIB (14:00 UTC) on 5 December 2026, plus reasoning.
// Deterministic: the text is a fixed literal, no network, no clock,
// no randomness — every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC $52,715 at 21:00 WIB (14:00 UTC), 5 Dec 2026. After the -12% flush to $50,855, buyers reclaimed $51k and bounced to $54,574; $52,715 is the midpoint of that low-high range, where price now consolidates. Break below $50,855 voids the call; above $54,574 opens $56,000.";

// The gate allows 1–280 characters; fail loudly instead of shipping
// an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1–280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
