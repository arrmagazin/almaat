// The named Atons of a book's formulas, read from the ```aton fences of its pages.

import { readFileSync } from "node:fs";
import { Aton } from "./Aton";
import { Converter } from "./Converter";
import { defTerm } from "./impl/defTerm";
import { key } from "./impl/key";
import { toTerm } from "./impl/toTerm";
import { Parser } from "./Parser";
import type { Def, Term } from "./types";

const COMMENT = /\s*\/\/.*$/;

/** The formulas of a page's ```aton fences, each with the 1-based number of its first line: a blank line ends a
 * formula, any other line continues it, and `//` starts a comment that runs to the end of its line. */
export function formulasOf(page: string): { line: number; text: string }[] {
  const formulas: { line: number; text: string }[] = [];
  let fence: string | undefined;
  let open: { line: number; text: string } | undefined;
  page.split("\n").forEach((raw, n) => {
    if (fence === undefined) {
      if (raw.startsWith("```")) fence = raw.slice(3).trim();
      return;
    }
    if (raw.startsWith("```")) fence = undefined;
    if (fence !== "aton" || !raw.trim()) {
      open = undefined;
      return;
    }
    const code = raw.replace(COMMENT, "");
    if (!code.trim()) return;
    if (open) open.text += `\n${code}`;
    else formulas.push((open = { line: n + 1, text: code }));
  });
  return formulas;
}

/** The named Atons of a set of formulas, and the formulas that did not parse (one with no head among them). */
export class Book {
  readonly defs = new Map<string, Term>();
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
    for (const [, def] of parsed) this.globals.add(def.name);
    for (const [line, def] of parsed) this.add(line, def);
  }

  /** Every formula of the given pages (`formulasOf`). */
  static fromPages(paths: string[]): Book {
    return new Book(paths.flatMap((p) => formulasOf(readFileSync(p, "utf8")).map((f) => f.text)));
  }

  /** Adds one formula: `"W" := { x -> W[x] }`. */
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
