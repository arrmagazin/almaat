/// <reference types="node" />
// Proves every law of the proofs pages: each `proofs.md`, and each `<topic>-proofs.md` beside it. Run in the book repo, as its `npm run check:proofs`:
//
//   find docs -name '*.md' | sort | xargs bun scripts/check-proofs.ts
//
// Every page gives the Prover its formulas (`src/eton/Prover.ts`); the proofs pages hold the laws to prove.
// - A proofs page holds laws only: each formula of its ```eton fences is `"Name" :: law`, with its Proof after it,
//   one `∵` line per Reason (docs/01-eton/000-notation.md). No other page holds a Proof.
// - `∵ "Law", "Law"` names the laws that the Proof reuses. A reused law is a `::` law of another page, which the
//   book states, or a law of a proofs page that stands above it in reading order, so it is proved first.
// - `∵ step` is a law of its own. The Prover must prove it from the reused laws and the steps above it.
// - The Prover must then prove the law from its steps, or from its steps and the laws it reuses. The steps go alone
//   first: each law more is one more rule of the search, and may hide a proof that the steps alone give.

import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { Book } from "#src/eton/Book.ts";
import { formulasOf } from "#src/eton/formulasOf.ts";
import { Parser } from "#src/eton/Parser.ts";
import { Prover } from "#src/eton/Prover.ts";
import type { Def, Term } from "#src/eton/types.ts";

type Formula = ReturnType<typeof formulasOf>[number];

const BECAUSE = "∵";

const files = process.argv.slice(2);
const formulas = new Map(files.map((file) => [file, formulasOf(readFileSync(file, "utf8"))]));
const pages = files.filter((file) => /^(.+-)?proofs\.md$/.test(basename(file)));
const others = files.filter((file) => !pages.includes(file));

/** The formula as the Parser reads it, or what stops the Parser. */
function defOf(formula: Formula): Def | string {
  try {
    return Parser.def(formula.text);
  } catch (e) {
    return (e as Error).message;
  }
}

const book = new Book([...formulas.values()].flatMap((all) => all.map((f) => f.text)));
const prover = new Prover(book);
/** The name of every law of a proofs page. */
const toProve = new Set(
  pages.flatMap((file) =>
    (formulas.get(file) ?? []).flatMap((f) => {
      const def = defOf(f);
      return typeof def !== "string" && def.kind === "law" ? [def.name] : [];
    })
  )
);
const proved = new Set<string>();
let steps = 0;

/** What is wrong with one law or its Proof, with its place; `undefined` once the law is proved. */
function fault(file: string, formula: Formula): string | undefined {
  const at = `${file}:${formula.line}`;
  const def = defOf(formula);
  if (typeof def === "string") return `${at}: ${def} in \`${formula.text}\``;
  if (def.kind !== "law") return `${at}: a proofs page holds laws only, \`"Name" :: law\`: \`${formula.text}\``;
  const { name, proof } = def;
  const unknown = proof.laws.filter((b) => !book.defs.has(b));
  if (unknown.length) return `${at}: the Proof of \`${name}\` reuses ${unknown.join(", ")}, which no page defines`;
  const early = proof.laws.filter((b) => toProve.has(b) && !proved.has(b));
  if (early.length) return `${at}: the Proof of \`${name}\` reuses ${early.join(", ")}, not proved above it`;
  const by = proof.laws.join(", ") || "no law";
  try {
    const { law, steps } = book.proof(def);
    const done: Term[] = [];
    for (const [i, step] of steps.entries()) {
      if (!prover.proves(step, [...proof.laws, ...done]))
        return `${at}: the step \`${proof.steps[i].text}\` of \`${name}\` is not proved by ${by}${i ? " and the steps above it" : ""}`;
      done.push(step);
    }
    const shown = (done.length > 0 && prover.proves(law, done)) || prover.proves(law, [...proof.laws, ...done]);
    if (!shown) return `${at}: \`${name}\` is not proved by ${by}${done.length ? " and its steps" : ""}`;
  } catch (e) {
    return `${at}: \`${name}\`: ${(e as Error).message}`;
  }
  proved.add(name);
  steps += proof.steps.length;
  return undefined;
}

const errors = [
  ...others.flatMap((file) =>
    (formulas.get(file) ?? [])
      .filter((f) => f.text.includes(BECAUSE))
      .map(
        (f) =>
          `${file}:${f.line}: a law carries its Proof on a proofs page only: move it, with its \`${BECAUSE}\` lines`
      )
  ),
  ...pages.flatMap((file) => {
    const laws = formulas.get(file) ?? [];
    return laws.length ? laws.flatMap((formula) => fault(file, formula) ?? []) : [`${file}: a proofs page with no law`];
  }),
];

for (const error of errors) console.error(`❌ ${error}`);
if (errors.length) process.exit(1);
console.log(`✅ check-proofs: ${proved.size} law(s) proved on ${pages.length} page(s), by ${steps} step(s)`);
