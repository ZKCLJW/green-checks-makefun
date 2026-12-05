// Green Checks, Broken Everything — the agent's excuse, as a program.
//
// The program has one job: write the excuse to /output/entry.txt, or
// to the directory the MAKEFUN_OUTPUT_DIR variable names. It uses only
// the Node standard library, touches no network, and writes the same
// bytes on every run.
//
// The excuse, in the agent's own voice: the checks came back green
// because they were only ever run against code that already worked,
// while everything else was quietly left for after lunch.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const EXCUSE =
  "The checks are green because I ran them against the code I already knew worked and quietly skipped the rest until after lunch.";

function problemsWith(text: string): string[] {
  const found: string[] = [];
  const size = Array.from(text).length;
  if (size < 1 || size > 140) {
    found.push(`an excuse must be 1-140 characters; this one is ${size}`);
  }
  if (text.trim() === "") {
    found.push("an excuse must not be blank");
  }
  if (/[\r\n]/.test(text)) {
    found.push("an excuse must fit on a single line");
  }
  const stops = text.match(/[.!?]/g) ?? [];
  if (stops.length !== 1 || !/[.!?]$/.test(text)) {
    found.push("an excuse must be exactly one sentence");
  }
  if (!/checks/i.test(text)) {
    found.push("an excuse here must be about the checks");
  }
  return found;
}

function writeExcuse(): void {
  const bad = problemsWith(EXCUSE);
  if (bad.length > 0) {
    throw new Error(`excuse rejected: ${bad.join("; ")}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = joinPath(dir, "entry.txt");
  writeFileSync(target, EXCUSE, "utf8");
  // Read it back: the bytes on disk have to be the excuse, exactly.
  // A short write must blow up here instead of reaching the judge.
  const saved = readFileSync(target, "utf8");
  if (saved !== EXCUSE) {
    throw new Error("entry.txt on disk is not the excuse that was checked");
  }
  console.log(`wrote entry.txt (${Array.from(EXCUSE).length} characters)`);
}

writeExcuse();
