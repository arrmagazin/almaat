/// <reference types="node" />
// Fails on a definition with no formula, on a formula the model cannot read, one with no head among them, and on a
// formula line that holds a `{…}` inside another (the outer one opens at the end of its line instead) or two `->`. Run in this repo, as its
// `npm run check:formula`:
//
//   bun scripts/check-formula.ts docs/01-aton docs/02-sets … docs/08-intellect
//
// It reads the pages right inside each given folder. A definition is a term line followed by a `: ` line; its
// formula is one in an ```aton fence (`formulasOf`) before the next `---`, heading or definition. A formula is valid when `Book`
// (src/aton) parses it by the grammar of `01-aton/000-notation.md` and converts it to a term. `Aton` needs no formula: it is
// the primitive, and the grammar page defines it.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Book, formulasOf } from "../src/aton/Book";

const PRIMITIVE = "Aton";

/** Whether `line` holds a `{…}` inside another: its brace depth, counted from the line's start, reaches 2. */
const nestsBraces = (line: string): boolean => {
  let depth = 0;
  for (const ch of line) if ((depth += ch === "{" ? 1 : ch === "}" ? -1 : 0) > 1) return true;
  return false;
};

const dirs = process.argv.slice(2);
const files = dirs.flatMap((dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => join(dir, f))
);

const errors: string[] = [];
const formulas: { at: string; text: string }[] = [];
let definitions = 0;
for (const file of files) {
  const page = readFileSync(file, "utf8");
  const lines = page.split("\n");
  const starts = new Map(formulasOf(page).map((f) => [f.line, f.text]));
  let fenced = false;
  let term: { name: string; at: string; formula: boolean } | undefined;
  const close = () => {
    if (term && !term.formula && term.name !== PRIMITIVE) errors.push(`${term.at}: no formula for ${term.name}`);
    term = undefined;
  };
  lines.forEach((line, n) => {
    const text = starts.get(n + 1);
    if (text) {
      formulas.push({ at: `${file}:${n + 1}`, text });
      text.split("\n").forEach((l, k) => {
        if (nestsBraces(l)) errors.push(`${file}:${n + 1 + k}: nested braces on one line in \`${l.trim()}\``);
        if ((l.match(/->/g) ?? []).length > 1) errors.push(`${file}:${n + 1 + k}: two \`->\` on one line in \`${l.trim()}\``);
      });
      if (term) term.formula = true;
    }
    if (line.startsWith("```")) fenced = !fenced;
    if (fenced) return;
    const at = `${file}:${n + 1}`;
    if (line.startsWith("---") || line.startsWith("#")) close();
    else if (line.trim() && !line.startsWith(": ") && lines[n + 1]?.startsWith(": ")) {
      close();
      definitions++;
      term = { name: line.replace(/\s*\*\(.*$/, "").trim(), at, formula: false };
    }
  });
  close();
}

for (const { line, error } of new Book(formulas.map((f) => f.text)).failed)
  for (const { at } of formulas.filter((f) => f.text === line)) errors.push(`${at}: ${error} in \`${line}\``);

for (const error of errors) console.error(`❌ ${error}`);
if (errors.length) process.exit(1);
console.log(
  `✅ check-formula: ${definitions} definition(s) and ${formulas.length} formula(s) in ${dirs.join(", ")}, all valid`
);
