// Taste of Home: One Line, One Trick — make.fun bounty
// u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4
//
// The whole entry is one home recipe line: a named dish (toad in the
// hole) and the single trick that makes it taste like home (batter into
// smoking-hot sausage fat). The program writes that line, and nothing
// else, to /output/entry.txt where the gate reads it.
//
// Gate, from the kit rules: UTF-8 text of 1 to 200 characters, not only
// white space. The line below is checked against that before writing,
// and read back afterwards, so a bad edit fails loudly here instead of
// silently producing an invalid entry on the grader.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Toad in the hole tastes like home when the batter hits smoking-hot sausage fat and puffs into crisp golden hills, and Dad counts the sausages twice because one always escapes before the gravy.";

// Count code points, the way a character gate should, rather than
// UTF-16 units. The line is plain ASCII today; this keeps the check
// honest if a future revision adds an accented word.
const characters = [...LINE].length;
if (characters < 1 || characters > 200) {
  throw new Error(`entry is ${characters} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must stay one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}

console.log(`wrote ${characters} characters to /output/entry.txt`);
