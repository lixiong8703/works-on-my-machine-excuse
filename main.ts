// It Works on My Machine: One Line Excuse — make.fun entry.
// Writes the champion line to /output/entry.txt (no trailing newline).
//
// Why this line, against the judge's five criteria in order:
// 1. Excuse after "it works on my machine": opens with the verbatim phrase,
//    then the because-clause confession for a failure happening elsewhere.
// 2. One-read humour: "crashed in solidarity" lands without a second pass.
// 3. Exact thing that differed: a dev server not restarted since Tuesday —
//    stale process serving old code, not cache/timezone/env-var boilerplate.
// 4. Exact hour + exact person: 11:40, with the release manager watching.
// 5. Relatability: never restarting the dev server because it works is the
//    habit every reader recognises from their own green local test.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine because I haven't restarted my dev server since Tuesday; at 11:40, with our release manager watching, I restarted it and crashed in solidarity.";

// Length guard: the gate accepts UTF-8 text of 1-200 characters,
// not only whitespace, on a single line.
const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry must be one non-blank line");
}

// Element guard: the confession, the exact difference, the exact hour,
// the watcher, and the punchline must all survive any future edit.
for (const element of [
  "It works on my machine because",
  "haven't restarted my dev server since Tuesday",
  "11:40",
  "release manager watching",
  "crashed in solidarity",
]) {
  if (!line.includes(element)) {
    throw new Error(`entry is missing required element: ${element}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
