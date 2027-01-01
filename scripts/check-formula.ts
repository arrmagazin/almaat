/// <reference types="node" />
// Fails on a definition with no formula, on a formula the model cannot read, one with no head among them, on a
// formula line that holds a `{…}` inside another (the outer one opens at the end of its line instead) or opens two
// Matches, on a Match of several arms on one line over 60 characters, on a split one whose arm does not lead its
// line with `|`, on a Reason of a Proof that does not lead a line of its own with `∵`, and on a formula that names a
// definition placed later in reading order, in its Proof too. Run in this repo, as its `npm run check:formula`:
//
//   bun scripts/check-formula.ts docs/01-eton docs/02-sets … docs/08-intellect
//
// It reads the pages right inside each given folder, in the order given and then by file name: the reading order. A definition is a term line followed by a `: ` line; its
// formula is one in an ```eton fence (`formulasOf`) before the next `---`, heading or definition. A formula is valid when `Book`
// (src/eton) parses it by the grammar of `01-eton/000-notation.md` and converts it to a term. `Eton` needs no formula: it is
// the primitive, and the grammar page defines it.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Book } from "#src/eton/Book.ts";
import { formulasOf } from "#src/eton/formulasOf.ts";
import { namesOf } from "#src/eton/namesOf.ts";
import { Parser } from "#src/eton/Parser.ts";

const PRIMITIVE = "Eton";

/** Whether `line` holds a `{…}` inside another: its brace depth, counted from the line's start, reaches 2. */
const nestsBraces = (line: string): boolean => {
  let depth = 0;
  for (const ch of line) if ((depth += ch === "{" ? 1 : ch === "}" ? -1 : 0) > 1) return true;
  return false;
};

/** The longest line that holds a whole Match of several arms. */
const LONG = 60;
/** Leads each Reason of a Proof (000-notation.md, Reason). */
const BECAUSE = "∵";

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
    const marks = [...l].filter((ch) => ch === BECAUSE).length;
    if (marks > 1 || (marks === 1 && !/^\s+∵ \S/u.test(l)))
      errors.push({ line: k, error: `a Reason leads a line of its own, as \`${BECAUSE} …\`, in \`${l.trim()}\`` });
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

const placed = new Map<string, string>();
/** What the Proof of each law names: the laws it reuses, and the named Etons of its steps. */
const proofs = new Map<string, string[]>();
for (const { at, text } of formulas)
  try {
    const def = Parser.def(text);
    if (placed.has(def.name)) continue;
    placed.set(def.name, at);
    if (def.kind === "law")
      proofs.set(def.name, [...def.proof.laws, ...book.proof(def).steps.flatMap((step) => [...namesOf(step)])]);
  } catch {
    // `book.failed` holds the formula that the model cannot read, with its error.
  }
const order = new Map([...book.defs.keys()].map((name, i) => [name, i]));
for (const [name, term] of book.defs)
  for (const used of new Set([...namesOf(term), ...(proofs.get(name) ?? [])]))
    if (used !== name && (order.get(used) ?? -1) > (order.get(name) ?? -1))
      errors.push(`${placed.get(name)}: ${name} uses ${used}, defined later at ${placed.get(used)}`);

for (const error of errors) console.error(`❌ ${error}`);
if (errors.length) process.exit(1);
console.log(
  `✅ check-formula: ${definitions} definition(s) and ${formulas.length} formula(s) in ${dirs.join(", ")}, all valid and in reading order`
);
