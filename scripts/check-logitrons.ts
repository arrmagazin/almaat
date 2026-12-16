/// <reference types="node" />
// Fails when a connective of `040-connectives.md` computes a truth table other than its name's.
// Run in the almaat repo, as its `npm run check:logitrons`:
//
//   bun scripts/check-logitrons.ts docs/01-aton/040-connectives.md
//
// A connective is a `> \`"Name" := Logitron[{ patterns -> responses }]\`` line: `Logitron` with its `TT` fixed. Its
// table is `TT[#P][#Q]` for the four pairs of `Z` and `U`, written as `P Q` = `00 01 10 11`:
// a pattern `Z` or `U` matches that value, `*` or another name any (it binds the Arg); a response `Z`, `U`, `!` or `⊤` is applied to `#Q`.

import { readFileSync } from "node:fs";

const EXPECTED: Record<string, string> = {
  Contradiction: "0000",
  JointDenial: "1000",
  ConverseNonimplication: "0100",
  NotFirst: "1100",
  Nonimplication: "0010",
  NotSecond: "1010",
  ExclusiveDisjunction: "0110",
  AlternativeDenial: "1110",
  "∧": "0001",
  Biconditional: "1001",
  SecondOnly: "0101",
  "⟹": "1101",
  FirstOnly: "0011",
  ConverseImplication: "1011",
  "∨": "0111",
  Tautology: "1111",
};
const LINE_RE = /^> `"([^"]+)" := Logitron\[\{ (.+?) -> (.+?) \}\]`/;
const RESPONSE: Record<string, (q: number) => number> = { Z: () => 0, U: (q) => q, "!": (q) => 1 - q, "⊤": () => 1 };

const split = (text: string) => text.split("|").map((part) => part.trim());

/** The table of one line, or an error message. */
function tableOf(patterns: string[], responses: string[]): string {
  if (patterns.length !== responses.length) return "patterns and responses differ in number";
  let table = "";
  for (const p of [0, 1])
    for (const q of [0, 1]) {
      const i = patterns.findIndex((pattern) => pattern === "ZU"[p] || (pattern !== "Z" && pattern !== "U"));
      const response = RESPONSE[responses[i]];
      if (i < 0 || !response) return `no response for P = ${"ZU"[p]}`;
      table += response(q);
    }
  return table;
}

const errors: string[] = [];
const seen = new Set<string>();
for (const file of process.argv.slice(2))
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, n) => {
      const match = LINE_RE.exec(line);
      if (!match) return;
      const [, name, patterns, responses] = match;
      seen.add(name);
      const table = tableOf(split(patterns), split(responses));
      if (!(name in EXPECTED)) errors.push(`${file}:${n + 1}: ${name} is no known connective`);
      else if (table !== EXPECTED[name]) errors.push(`${file}:${n + 1}: ${name} gives ${table}, not ${EXPECTED[name]}`);
    });
for (const name of Object.keys(EXPECTED)) if (!seen.has(name)) errors.push(`${name} has no Logitron line`);
for (const error of errors) console.error(`❌ ${error}`);
if (errors.length) process.exit(1);
console.log(`✅ check-logitrons: ${seen.size} connective(s), each with its own truth table`);
