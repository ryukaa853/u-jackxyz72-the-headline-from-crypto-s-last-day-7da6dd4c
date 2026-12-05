// The Headline From Crypto's Last Day — entry program.
// Writes one newspaper headline from crypto's last day
// (1-200 characters, one line) to /output/entry.txt.
// The headline: crypto dies at 17 — Bitcoin was born in 2009 —
// and the last HODLer dies exactly as he lived, whispering
// "buy the dip" while clutching his phone.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "CRYPTO DEAD AT 17; LAST HODLER FOUND CLUTCHING PHONE, WHISPERING 'BUY THE DIP'";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  // A newspaper headline does not end with a full stop: one would
  // make it read as a sentence, not a front-page line.
  if (line.endsWith(".")) {
    throw new Error("headline must not end with a full stop");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
