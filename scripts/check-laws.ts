/// <reference types="node" />
// Fails on a law that leaves a variable free. Run in a book repo, as its `npm run check:laws`:
//
//   git ls-files 'docs/*.md' | xargs bun ../almaat/scripts/check-laws.ts [--also <dir>]...
//
// A law is a `HEAD :: law` formula of an ```eton fence (`formulasOf`) whose head has no `:=`. A variable is a name of one
// letter, with optional subscripts or primes (`x`, `S₁`, `P'`); longer names are named Etons.
// A variable is bound when the law names it:
// - the head's name, the operand of an operator head (`A` in `A⁻¹`) or a parameter in its `<…>`,
//   before `::` or right after it (`"LeftId" :: <A> LeftId.A == A`); an arg with a law binds its name, and its law is checked (`<A ⊆ S>`);
// - the pattern of an arm of an enclosing Match (`{ (x, y) ➔ … | * ➔ U }`);
// - an index (`Σk ∈ K: …`, `∀x ∈ S: …`, `∃c: …`), to the end of its group;
// - the first name of a condition that stands for a domain (`i` in `{i < n} ⇒ S`), inside it;
// - the name of a dependent domain (`x` in `A: (x ∈ X) ⇒ Y[x]`), to the end of its group;
// - a `∀` at the head of a law, in each step of its Proof too (`"L" :: ∀a ∈ S: … ∵ step`); any other name of a step is
//   bound inside that step: an index of one step does not reach the next;
// - a single-letter head of another formula on the same page (`"P" :: P: PowerSet[SampleSpace] ⇒ Probability`);
// - a single-letter term of either book (`Point Mass / δ`); `--also <dir>` reads a dir's pages for these.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { formulasOf } from "#src/eton/formulasOf.ts";

const AFTER_RE = /^<((?:[^<>]|<[^<>]*>)*)>\s*/;
const HEAD_RE = /^"?([\p{L}][₀-₉']*)"?\s*(?:[:<{]|:=)/u;
const TOKEN_RE = /[\p{L}][\p{L}\p{N}₀-₉ₙₖᵢ'⁻¹]*(?:-[\p{L}][\p{L}\p{N}]*)*/gu;
const VARIABLE_RE = /^[\p{Lu}\p{Ll}][₀-₉ₙₖᵢ']*$/u;
const INDEX_RE = /(?:[ΣΠ∃∀]|\b(?:max|min|argmax|argmin) )\s*([\p{L}][₀-₉']*(?:,\s*[\p{L}][₀-₉']*)*)/gu;
const RESERVED = new Set(["U", "Z", "ℕ", "ℤ", "ℚ", "ℝ"]);
const OPEN = "([{";
const CLOSE = ")]}";
/** Leads each Reason of a Proof (000-notation.md, Reason). */
const BECAUSE = "∵";
const HEAD_INDEX_RE = /^\s*∀\s*([\p{L}][₀-₉']*(?:,\s*[\p{L}][₀-₉']*)*)\s*∈/u;

const namesIn = (text: string): string[] => text.match(TOKEN_RE) ?? [];

/** The parts of `text` between each top-level `mark`: the args of a `<…>` by `,`, a law and its Reasons by `∵`. */
function topLevel(text: string, mark = ","): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    if (OPEN.includes(text[i])) depth++;
    else if (CLOSE.includes(text[i])) depth--;
    else if (text[i] === mark && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  return [...parts, text.slice(start)];
}

/** The names that the `∀`s at the head of a law bind: each keeps its meaning in the steps of the Proof. */
function headNames(law: string): string[] {
  const index = HEAD_INDEX_RE.exec(law);
  if (!index) return [];
  const set = topLevel(law.slice(index[0].length), ":")[0];
  const body = law.slice(index[0].length + set.length + 1);
  return index[0].length + set.length < law.length ? [...namesIn(index[1]), ...headNames(body)] : [];
}

/** The index of the `➔` that ends the pattern of the arm opening at `start` (a `{`, or a `|` between arms), or -1: a
 * close bracket or another `|` comes first at the top level. A split Match leads its first arm with `|` too. */
function arrowOf(text: string, start: number): number {
  let depth = 0;
  for (let i = start + 1; i < text.length; i++) {
    if (OPEN.includes(text[i])) depth++;
    else if (CLOSE.includes(text[i])) {
      if (depth === 0) return -1;
      depth--;
    } else if (depth === 0 && text[i] === "|" && text.slice(start + 1, i).trim()) return -1;
    else if (depth === 0 && text[i] === "➔") return i;
  }
  return -1;
}

/** The index of the bracket that closes the group opening at `start`, or -1. */
function closeOf(text: string, start: number): number {
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (OPEN.includes(text[i])) depth++;
    else if (CLOSE.includes(text[i]) && --depth === 0) return i;
  }
  return -1;
}

/** The name a condition binds when it stands for the domain of `⇒`: `i` in `{i < n} ⇒ S`. */
function domainName(text: string, start: number): string[] {
  const close = text[start] === "{" ? closeOf(text, start) : -1;
  if (
    close < 0 ||
    !text
      .slice(close + 1)
      .trimStart()
      .startsWith("⇒")
  )
    return [];
  const first = namesIn(text.slice(start + 1, close))[0];
  return first && VARIABLE_RE.test(first) ? [first] : [];
}

/** The name a dependent domain binds past its `⇒`: `x` in `(x ∈ X) ⇒ Y[x]`. */
function dependentName(text: string, start: number): string[] {
  const close = text[start] === "(" ? closeOf(text, start) : -1;
  if (
    close < 0 ||
    !text
      .slice(close + 1)
      .trimStart()
      .startsWith("⇒")
  )
    return [];
  const match = /^\s*([\p{L}][₀-₉']*)\s*∈/u.exec(text.slice(start + 1, close));
  return match && VARIABLE_RE.test(match[1]) ? [match[1]] : [];
}

/** The variables `law` names outside every binder in scope at their place. */
function freeIn(law: string, bound: Set<string>): string[] {
  const free = new Set<string>();
  const scopes: Set<string>[] = [new Set()];
  const inScope = (name: string) => bound.has(name) || scopes.some((scope) => scope.has(name));
  for (let i = 0; i < law.length; ) {
    const ch = law[i];
    if (OPEN.includes(ch)) {
      const arrow = ch === "{" ? arrowOf(law, i) : -1;
      for (const name of dependentName(law, i)) scopes[scopes.length - 1].add(name);
      scopes.push(new Set(arrow < 0 ? domainName(law, i) : namesIn(law.slice(i + 1, arrow))));
      i = arrow < 0 ? i + 1 : arrow + 1;
      continue;
    }
    const arm = ch === "|" ? arrowOf(law, i) : -1;
    if (arm >= 0) {
      for (const name of namesIn(law.slice(i + 1, arm))) scopes[scopes.length - 1].add(name);
      i = arm + 1;
      continue;
    }
    if (CLOSE.includes(ch)) {
      if (scopes.length > 1) scopes.pop();
      i++;
      continue;
    }
    INDEX_RE.lastIndex = i;
    const index = INDEX_RE.exec(law);
    if (index?.index === i) {
      for (const name of namesIn(index[1])) scopes[scopes.length - 1].add(name);
      i += index[0].length;
      continue;
    }
    TOKEN_RE.lastIndex = i;
    const token = TOKEN_RE.exec(law);
    if (token?.index === i) {
      const name = token[0];
      if (VARIABLE_RE.test(name) && !RESERVED.has(name) && !inScope(name)) free.add(name);
      i += name.length;
      continue;
    }
    i++;
  }
  return [...free];
}

/** The single-letter terms of a page: `δ` in a definition `Point Mass / δ *(…)*`. */
const termsIn = (lines: string[]): string[] =>
  lines.flatMap((line, n) =>
    lines[n + 1]?.startsWith(": ")
      ? line
          .replace(/\s*\*\(.*$/, "")
          .split(" / ")
          .map((name) => name.trim())
          .filter((name) => VARIABLE_RE.test(name))
      : []
  );

const markdownIn = (dir: string): string[] =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".md"))
    .map((f) => join(dir, f));

const args = process.argv.slice(2);
const files = args.filter((arg, i) => arg !== "--also" && args[i - 1] !== "--also");
const others = args.flatMap((arg, i) => (args[i - 1] === "--also" ? markdownIn(arg) : []));
const read = (file: string) => readFileSync(file, "utf8").split("\n");
const terms = new Set([...files, ...others].flatMap((file) => termsIn(read(file))));

let laws = 0;
const errors: string[] = [];
for (const file of files) {
  const formulas = formulasOf(readFileSync(file, "utf8"));
  const pageNames = formulas.flatMap((f) => HEAD_RE.exec(f.text)?.[1] ?? []);
  formulas.forEach(({ line, text }) => {
    const span = text.replace(/\s+/g, " ");
    if (!span.includes(" :: ")) return;
    const [head, ...rest] = span.split(" :: ");
    if (head.includes(":=")) return;
    laws++;
    const body = rest.join(" :: ");
    const after = AFTER_RE.exec(body);
    const params = topLevel(`${head.match(/<(.*)>/)?.[1] ?? ""}, ${after?.[1] ?? ""}`);
    const argLaw = /\s(?:::|[∈∉∋⊆])\s/;
    const sets = params.flatMap((p) => (argLaw.test(p) ? [p.split(argLaw)[1]] : []));
    const heads = namesIn(head.replace(/<.*>/, "").replace(/⁻¹/g, " "));
    const bound = new Set([...terms, ...pageNames, ...heads, ...params.flatMap((p) => namesIn(p.split(argLaw)[0]))]);
    const [law, ...reasons] = topLevel(body.slice(after?.[0].length ?? 0), BECAUSE);
    const inSteps = new Set([...bound, ...headNames(law)]);
    const steps = reasons.filter((reason) => !reason.trimStart().startsWith('"'));
    const free = new Set([
      ...freeIn([...sets, law].join(" ; "), bound),
      ...steps.flatMap((step) => freeIn(step, inSteps)),
    ]);
    if (free.size) errors.push(`${file}:${line}: free ${[...free].join(", ")} in \`${span}\``);
  });
}
for (const error of errors) console.error(`❌ ${error}`);
if (errors.length) process.exit(1);
console.log(`✅ check-laws: ${laws} law(s), no free variable`);
