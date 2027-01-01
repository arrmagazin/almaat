/// <reference types="node" />
// Proves every law of the proofs pages: each `proofs.md`, and each `<topic>-proofs.md` beside it. Run in the book repo, as its `npm run check:proofs`:
//
//   find docs -name '*.md' | sort | xargs bun scripts/check-proofs.ts
//
// Every page gives the Prover its formulas (`src/eton/Prover.ts`); the proofs pages hold the laws to prove.
// - A proofs page holds laws only: each formula of its ```eton fences is `"Name" :: law`.
// - A `*PROOF*:` line follows the fence of each law. It may open with the laws the proof reuses, in code style, then
//   gives the reason in words: `*PROOF*: by `Iterate`, `NextIterate`. For `U`, …`.
// - A reused law is a `::` law of another page, which the book states, or a law of a proofs page that stands
//   above it in reading order, so it is proved first.
// - The Prover must prove the law from the formulas of the book and the laws its proof reuses.

import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { Book } from "#src/eton/Book.ts";
import { formulasOf } from "#src/eton/formulasOf.ts";
import { Prover } from "#src/eton/Prover.ts";

type Formula = ReturnType<typeof formulasOf>[number];

const LAW_RE = /^"([^"]+)"\s*::\s*([\s\S]+)$/;
const PROOF = "*PROOF*:";
const BY_RE = /^by ((?:`[^`]+`(?:, )?)+)\. \S/;

const files = process.argv.slice(2);
const pages = files.filter((file) => /^(.+-)?proofs\.md$/.test(basename(file)));
const texts = new Map(pages.map((file) => [file, readFileSync(file, "utf8")]));
/** The name of every law of a proofs page. */
const toProve = new Set(
  [...texts.values()].flatMap((text) => formulasOf(text).flatMap((f) => LAW_RE.exec(f.text)?.[1] ?? []))
);

const book = Book.fromPages(files);
const prover = new Prover(book);
const proved = new Set<string>();

/** The laws a `*PROOF*:` line reuses: none when it does not open with `by`; an error when its `by` cannot be read. */
function reused(line: string): string[] | string {
  const reason = line.slice(PROOF.length).trim();
  if (!reason) return "gives no reason";
  if (!/^by\b/i.test(reason)) return [];
  const names = BY_RE.exec(reason)?.[1];
  return names
    ? [...names.matchAll(/`([^`]+)`/g)].map((m) => m[1])
    : "opens with a `by` that is not ``by `Law`, `Law`. …``";
}

/** What is wrong with one law or its proof, with its place; `undefined` once the law is proved. `end` is the index
 * of the line where the next law starts. */
function fault(file: string, lines: string[], formula: Formula, end: number): string | undefined {
  const at = `${file}:${formula.line}`;
  const [, name, law] = LAW_RE.exec(formula.text) ?? [];
  if (!name) return `${at}: a proofs page holds laws only, \`"Name" :: law\`: \`${formula.text}\``;
  const n = lines.findIndex((line, k) => k >= formula.line && k < end && line.startsWith(PROOF));
  if (n < 0) return `${at}: no \`${PROOF}\` line follows the law \`${name}\``;
  const proof = `${file}:${n + 1}: the proof of \`${name}\``;
  const by = reused(lines[n]);
  if (typeof by === "string") return `${proof} ${by}`;
  const unknown = by.filter((b) => !book.defs.has(b));
  if (unknown.length) return `${proof} reuses ${unknown.join(", ")}, which no page defines`;
  const early = by.filter((b) => toProve.has(b) && !proved.has(b));
  if (early.length) return `${proof} reuses ${early.join(", ")}, not proved above it`;
  try {
    if (!prover.proves(law, by)) return `${at}: \`${name}\` is not proved by ${by.join(", ") || "no law"}`;
  } catch (e) {
    return `${at}: \`${name}\`: ${(e as Error).message}`;
  }
  proved.add(name);
  return undefined;
}

const errors = [...texts].flatMap(([file, text]) => {
  const lines = text.split("\n");
  const formulas = formulasOf(text);
  if (formulas.length === 0) return [`${file}: a proofs page with no law`];
  return formulas.flatMap(
    (formula, i) => fault(file, lines, formula, (formulas[i + 1]?.line ?? lines.length + 1) - 1) ?? []
  );
});

for (const error of errors) console.error(`❌ ${error}`);
if (errors.length) process.exit(1);
console.log(`✅ check-proofs: ${proved.size} law(s) proved on ${pages.length} page(s)`);
