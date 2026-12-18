/// <reference types="node" />
// Fails on a definition with no formula, on a formula the model cannot read, one with no head among them, on a
// formula line that holds a `{…}` inside another (the outer one opens at the end of its line instead) or opens two
// Matches, on a Match of several arms on one line over 60 characters, on a split one whose arm does not lead its
// line with `|`, and on a formula that names a definition placed later in reading order. Run in this repo, as its
// `npm run check:formula`:
//
//   bun scripts/check-formula.ts docs/01-aton docs/02-sets … docs/08-intellect
//
// It reads the pages right inside each given folder, in the order given and then by file name: the reading order. A definition is a term line followed by a `: ` line; its
// formula is one in an ```aton fence (`formulasOf`) before the next `---`, heading or definition. A formula is valid when `Book`
// (src/aton) parses it by the grammar of `01-aton/000-notation.md` and converts it to a term. `Aton` needs no formula: it is
// the primitive, and the grammar page defines it.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Book } from "#src/aton/Book.ts";
import { formulasOf } from "#src/aton/formulasOf.ts";
import { Parser } from "#src/aton/Parser.ts";
import type { Term } from "#src/aton/types.ts";

const PRIMITIVE = "Aton";

/** Whether `line` holds a `{…}` inside another: its brace depth, counted from the line's start, reaches 2. */
const nestsBraces = (line: string): boolean => {
  let depth = 0;
  for (const ch of line) if ((depth += ch === "{" ? 1 : ch === "}" ? -1 : 0) > 1) return true;
  return false;
};

/** The longest line that holds a whole Match of several arms. */
const LONG = 60;

/** Each Match of `text`: where its `{` and `}` stand, and the `➔` of each of its arms. */
function matchesOf(text: string): { open: number; close: number; arrows: number[] }[] {
  const matches: { open: number; close: number; arrows: number[] }[] = [];
  const stack: { open: number; arrows: number[] }[] = [];
  [...text].forEach((ch, i) => {
    if ("([{".includes(ch)) stack.push({ open: i, arrows: [] });
    else if (")]}".includes(ch)) {
      const group = stack.pop();
      if (group?.arrows.length && ch === "}") matches.push({ ...group, close: i });
    } else if (ch === "➔") stack.at(-1)?.arrows.push(i);
  });
  return matches;
}

/** The layout errors of one formula: the line of each, from 0, and what is wrong. */
function layoutOf(text: string): { line: number; error: string }[] {
  const chars = [...text];
  const lineAt = (i: number) => chars.slice(0, i).filter((c) => c === "\n").length;
  const lines = text.split("\n");
  const errors: { line: number; error: string }[] = [];
  const matches = matchesOf(text);
  lines.forEach((l, k) => {
    if (nestsBraces(l)) errors.push({ line: k, error: `nested braces on one line in \`${l.trim()}\`` });
    if (matches.filter((m) => lineAt(m.open) === k).length > 1)
      errors.push({ line: k, error: `two Matches open on one line in \`${l.trim()}\`` });
  });
  for (const { open, close, arrows } of matches.filter((m) => m.arrows.length > 1)) {
    const k = lineAt(open);
    if (lineAt(close) === k && [...lines[k]].length > LONG)
      errors.push({
        line: k,
        error: `a Match of ${arrows.length} arms over ${LONG} characters: one arm per line in \`${lines[k].trim()}\``,
      });
    if (lineAt(close) === k) continue;
    for (const arm of new Set(arrows.map(lineAt)))
      if (!lines[arm].trimStart().startsWith("| "))
        errors.push({
          line: arm,
          error: `an arm of a split Match leads its line with \`|\` in \`${lines[arm].trim()}\``,
        });
    if (new Set(arrows.map(lineAt)).size < arrows.length)
      errors.push({ line: k, error: `a split Match puts each arm on a line of its own` });
  }
  return errors;
}

const dirs = process.argv.slice(2);
const files = dirs.flatMap((dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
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
      for (const { line, error } of layoutOf(text)) errors.push(`${file}:${n + 1 + line}: ${error}`);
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

const book = new Book(formulas.map((f) => f.text));
for (const { line, error } of book.failed)
  for (const { at } of formulas.filter((f) => f.text === line)) errors.push(`${at}: ${error} in \`${line}\``);

/** The named Atons a term calls. */
function namesOf(t: Term, names = new Set<string>()): Set<string> {
  if (t.t === "ref") names.add(t.name);
  else if (t.t === "app") namesOf(t.arg, namesOf(t.fn, names));
  else if (t.t === "tuple" || t.t === "set") for (const item of t.items) namesOf(item, names);
  else if (t.t === "lit")
    for (const { pat, body } of t.clauses) namesOf(body, pat.p === "is" ? namesOf(pat.term, names) : names);
  return names;
}

const placed = new Map<string, string>();
for (const { at, text } of formulas)
  try {
    const { name } = Parser.def(text);
    if (!placed.has(name)) placed.set(name, at);
  } catch {}
const order = new Map([...book.defs.keys()].map((name, i) => [name, i]));
for (const [name, term] of book.defs)
  for (const used of namesOf(term))
    if (used !== name && (order.get(used) ?? -1) > (order.get(name) ?? -1))
      errors.push(`${placed.get(name)}: ${name} uses ${used}, defined later at ${placed.get(used)}`);

for (const error of errors) console.error(`❌ ${error}`);
if (errors.length) process.exit(1);
console.log(
  `✅ check-formula: ${definitions} definition(s) and ${formulas.length} formula(s) in ${dirs.join(", ")}, all valid and in reading order`
);
