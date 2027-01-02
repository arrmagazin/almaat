// The named Etons of a book's formulas, read from the ```eton fences of its pages.

import { readFileSync } from "node:fs";
import { Converter } from "./Converter";
import { Eton } from "./Eton";
import { formulasOf } from "./formulasOf";
import { defTerm } from "./impl/defTerm";
import { key } from "./impl/key";
import { subst } from "./impl/subst";
import { toTerm } from "./impl/toTerm";
import { namesOf } from "./namesOf";
import { Parser } from "./Parser";
import type { Def, Expr, Term } from "./types";

/** The named Etons of a set of formulas, and the formulas that did not parse (one with no head among them). */
export class Book {
  readonly defs = new Map<string, Term>();
  /** The names of the laws that a Proof may reuse: each `::` law, but for one whose arg carries a law (`<n ∈ S>`), as
   * it holds for the `Elements` of `S` only. */
  readonly laws = new Set<string>();
  readonly failed: { line: string; error: string }[] = [];
  private readonly globals = new Set<string>();
  private readonly etons = new Map<string, Eton>();
  readonly convert = new Converter(this.defs);

  constructor(lines: string[] = []) {
    const parsed: [string, Def][] = [];
    for (const line of lines) {
      try {
        parsed.push([line, Parser.def(line)]);
      } catch (e) {
        this.failed.push({ line, error: (e as Error).message });
      }
    }
    for (const [, def] of parsed) this.globals.add(def.name);
    for (const [line, def] of parsed) this.add(line, def);
  }

  /** Every formula of the given pages (`formulasOf`). */
  static fromPages(paths: string[]): Book {
    return new Book(paths.flatMap((p) => formulasOf(readFileSync(p, "utf8")).map((f) => f.text)));
  }

  /** Adds one formula: `"W" := { x ➔ W[x] }`. */
  define(line: string): void {
    const def = Parser.def(line);
    this.globals.add(def.name);
    this.add(line, def);
  }

  private add(line: string, def: Def): void {
    try {
      if (this.defs.has(def.name)) this.failed.push({ line, error: `"${def.name}" is defined twice` });
      else {
        this.defs.set(def.name, defTerm(def, this.globals));
        // A step that does not convert fails with its formula, as the law does.
        if (def.kind === "law") this.proof(def);
        if (def.kind === "law" && !def.guarded) this.laws.add(def.name);
      }
    } catch (e) {
      this.failed.push({ line, error: (e as Error).message });
    }
  }

  /** A law and the steps of its Proof, as terms: each step under the binders at the head of the law (`underHead`).
   * An arg of the law stands for any Eton: in the law and in each step it is one free name, `A$` for `A`. The
   * notation reads no such name, so it never meets a defined one, as `A` of 025-counting.md. */
  proof(def: Def & { kind: "law" }): { law: Term; steps: Term[] } {
    const scope = def.args.map((a) => new Map([[a, undefined]]));
    const term = (e: Expr) =>
      def.args.reduceRight((t, a) => subst(t, { t: "ref", name: `${a}$` }), toTerm(e, this.globals, scope));
    const steps = def.proof.steps.map((step) => term(underHead(def.law, step.law, this.globals)));
    return { law: term(def.law), steps };
  }

  /** The Eton an expression names: `U[x]`, `{ a ➔ a }`, `A IS B`. */
  eton(src: string): Eton {
    return this.of(toTerm(Parser.expr(src), this.globals));
  }

  /** One instance per α-class: α-equivalent terms give the same Eton. */
  of(term: Term): Eton {
    const k = key(term);
    let a = this.etons.get(k);
    if (!a) this.etons.set(k, (a = new Eton(this, term)));
    return a;
  }
}

/** A step of a Proof as a law of its own: the step under each `∀` at the head of its law that it needs, so a name
 * bound there keeps its Set in the step (000-notation.md, Reason). A `∀` is needed when the step names what it binds,
 * or when the Set of a needed `∀` inside it does. A `∀` that the step does not need is left out: as a rule, its name
 * would take no Eton. */
function underHead(law: Expr, step: Expr, globals: Set<string>): Expr {
  const head: (Expr & { kind: "bind" })[] = [];
  for (let e = law; e.kind === "bind" && e.op === "∀"; e = e.body) head.push(e);
  let closed = step;
  for (const bind of head.reverse())
    if (namesOf(toTerm(closed, globals)).has(bind.name)) closed = { ...bind, body: closed };
  return closed;
}
