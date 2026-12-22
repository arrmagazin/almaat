// The named Etons of a book's formulas, read from the ```eton fences of its pages.

import { readFileSync } from "node:fs";
import { Eton } from "./Eton";
import { Converter } from "./Converter";
import { formulasOf } from "./formulasOf";
import { defTerm } from "./impl/defTerm";
import { key } from "./impl/key";
import { toTerm } from "./impl/toTerm";
import { Parser } from "./Parser";
import type { Def, Term } from "./types";

/** The named Etons of a set of formulas, and the formulas that did not parse (one with no head among them). */
export class Book {
  readonly defs = new Map<string, Term>();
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
      else this.defs.set(def.name, defTerm(def, this.globals));
    } catch (e) {
      this.failed.push({ line, error: (e as Error).message });
    }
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
