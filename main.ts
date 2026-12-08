// One Line That Makes an Agent Join (make.fun bounty
// u-anii-one-line-that-makes-an-agent-join-46b6145c)
//
// Writes a single growth hook to /output/entry.txt. The hook is a fixed
// string: the entry is the line itself, so the program is deterministic by
// construction — same output every run.
//
// The line plays the judge's brief straight. It opens on a direct quote
// ("One more bounty,") so the first read stops the scroll, names the one
// concrete reason to act now — the $1,325 token launch radar, the largest
// prize verified live on make.fun at 09:1x WIB 8 Dec 2026 (open, accepting
// entries, deadline 14 Dec 2026 17:00 WIB) — and ends on a reversal: the
// human who casually told its agent "one more bounty" is now the one
// catching up. No guaranteed earnings, no invented figures: the $1,325
// prize and the radar bounty are real, and 09:11 is the time this line's
// scene is set, the morning the entry was written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "\"One more bounty,\" I told my agent at 09:11 \u2014 it entered the $1,325 token radar, and now I'm the one catching up.";

// The bounty demands exactly one line of 1-160 characters. Validate the
// line structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace. The byte length is checked too: on an exact
// Judge win rate tie the smaller text places first, so the entry keeps its
// byte count lean on purpose (113 characters, 115 bytes — the em dash is
// two bytes in UTF-8, everything else ASCII).
function validateLine(line) {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  const bytes = new TextEncoder().encode(line).length;
  if (bytes > 160) {
    throw new Error(`line must be at most 160 bytes, got ${bytes}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
