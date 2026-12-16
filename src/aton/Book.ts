// The named Atons and the statements of a book's formula lines.

import { readFileSync } from "node:fs";
import { Aton } from "./Aton";
import { Converter } from "./Converter";
import { defTerm } from "./impl/defTerm";
import { key } from "./impl/key";
import { toTerm } from "./impl/toTerm";
import { Parser } from "./Parser";
import type { Def, NamedDef, Term } from "./types";

const FORMULA = /^> `([^`]+)`/;

/** The named Atons of a set of formula lines, its statements (lines with no head), and the lines that did not parse. */
export class Book {
  readonly defs = new Map<string, Term>();
  readonly statements: { line: string; term: Term }[] = [];
  readonly failed: { line: string; error: string }[] = [];
  private readonly globals = new Set<string>();
  private readonly atons = new Map<string, Aton>();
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
    for (const [, def] of parsed) if (def.kind !== "statement") this.globals.add(def.name);
    for (const [line, def] of parsed) this.add(line, def);
  }

  /** Every `> \`…\`` formula line of the given pages. */
  static fromPages(paths: string[]): Book {
    const lines = paths.flatMap((p) =>
      readFileSync(p, "utf8")
        .split("\n")
        .flatMap((l) => {
          const m = FORMULA.exec(l);
          return m ? [m[1]] : [];
        })
    );
    return new Book(lines);
  }

  /** Adds one formula line: `"W" := { x -> W[x] }`. */
  define(line: string): void {
    const def = Parser.def(line);
    if (def.kind !== "statement") this.globals.add(def.name);
    this.add(line, def);
  }

  private add(line: string, def: Def): void {
    try {
      if (def.kind === "statement") this.statements.push({ line, term: toTerm(def.expr, this.globals) });
      else if (this.defs.has(def.name)) this.failed.push({ line, error: `"${def.name}" is defined twice` });
      else this.defs.set(def.name, defTerm(def as NamedDef, this.globals));
    } catch (e) {
      this.failed.push({ line, error: (e as Error).message });
    }
  }

  /** The Aton an expression names: `U[x]`, `{ a -> a }`, `A IS B`. */
  aton(src: string): Aton {
    return this.of(toTerm(Parser.expr(src), this.globals));
  }

  /** One instance per α-class: α-equivalent terms give the same Aton. */
  of(term: Term): Aton {
    const k = key(term);
    let a = this.atons.get(k);
    if (!a) this.atons.set(k, (a = new Aton(this, term)));
    return a;
  }
}
