// One Funny Line — u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single one-liner to /output/entry.txt.
//
// Judge brief (RULES.txt, most important first):
//   1. genuinely funny — sets something up and lands a payoff
//   2. surprises — the twist comes from an unseen angle
//   3. fresh — not a stock joke or a familiar format unchanged
//   4. economical — every word earns its place
//   5. sounds right out loud — rhythm, wording, timing
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only white space.
//
// The line: a GPS asked to avoid tolls takes the scenic route —
// straight through the driver's childhood. Setup (avoid tolls),
// payoff (childhood as the toll-free detour), one breath long.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = "I asked my GPS to avoid tolls. It took me through my childhood.";

// Gate self-check before writing: 1-200 chars, not only whitespace,
// exactly one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} is outside 1-200 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip check: read the file back and fail loudly unless it is
// byte-identical to ENTRY, so a stale or truncated /output can never
// pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error(
    `round-trip mismatch: /output/entry.txt differs from ENTRY ` +
      `(${[...written].length} chars read back, ${chars} expected)`,
  );
}

console.log(`wrote /output/entry.txt (${chars} characters)`);
