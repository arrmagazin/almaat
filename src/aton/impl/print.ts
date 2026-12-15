import { Parser } from "../Parser";
import type { Term } from "../types";

const LETTERS = "xyzuvw";
const SUB = "₀₁₂₃₄₅₆₇₈₉";

type Names = { whole: string; part: string }[];

/** `outer` is the level of the enclosing infix operator: an operand that binds no tighter gets parentheses. */
export function print(t: Term, names: Names = [], outer = -1): string {
  const go = (x: Term) => print(x, names);
  switch (t.t) {
    case "ref":
      return t.name;
    case "var": {
      const name = names[names.length - 1 - t.up];
      return t.part === undefined ? name.whole : `${name.part}${SUB[t.part]}`;
    }
    case "tuple":
      return `(${t.items.map(go).join(", ")})`;
    case "set":
      return `{${t.items.map(go).join(", ")}}`;
    case "app": {
      if (t.fn.t === "ref" && t.fn.name === "Cardinality") return `|${go(t.arg)}|`;
      const [binder, over] = t.fn.t === "ref" ? [t.fn, undefined] : t.fn.t === "app" ? [t.fn.fn, t.fn.arg] : [];
      const lit = t.arg;
      if (binder?.t === "ref" && Parser.BINDERS.has(binder.name) && lit.t === "lit" && lit.clauses.length === 1) {
        const [only] = lit.clauses;
        if (only.pat.p === "any") {
          const name = letterAt(names.length);
          const head = /^\p{L}{2}/u.test(binder.name) ? `${binder.name} ${name}` : `${binder.name}${name}`;
          const range = over ? ` ∈ ${go(over)}` : "";
          const text = `${head}${range}: ${print(only.body, [...names, { whole: name, part: name }])}`;
          return outer === -1 ? text : `(${text})`;
        }
      }
      if (t.fn.t === "app" && t.fn.fn.t === "ref" && Parser.INFIX.has(t.fn.fn.name)) {
        const op = t.fn.fn.name;
        const level = Parser.levelOf(op);
        const operands = [print(t.fn.arg, names, level), print(t.arg, names, level)];
        const [l, r] = Parser.ARG_LEFT.has(op) ? operands.reverse() : operands;
        const text = op === "." ? `${l}.${r}` : `${l} ${op} ${r}`;
        return level > outer ? text : `(${text})`;
      }
      return `${print(t.fn, names, Number.POSITIVE_INFINITY)}[${go(t.arg)}]`;
    }
    case "lit": {
      const letter = letterAt(names.length);
      const pats: string[] = [];
      const bodies: string[] = [];
      for (const c of t.clauses) {
        const whole = c.pat.p === "any" && usedInside(c.body) ? letter : "*";
        pats.push(
          c.pat.p === "any"
            ? whole
            : c.pat.p === "parts"
              ? `(${Array.from({ length: c.pat.n }, (_, i) => letter + SUB[i]).join(", ")})`
              : print(c.pat.term, names)
        );
        bodies.push(print(c.body, [...names, { whole, part: letter }]));
      }
      return `{ ${pats.join(" | ")} -> ${bodies.join(" | ")} }`;
    }
  }
}

/** Whether a literal nested in `t` refers to the Arg bound `level` literals out. */
function usedInside(t: Term, level = 0, inside = false): boolean {
  switch (t.t) {
    case "var":
      return inside && t.up === level;
    case "app":
      return usedInside(t.fn, level, inside) || usedInside(t.arg, level, inside);
    case "tuple":
    case "set":
      return t.items.some((x) => usedInside(x, level, inside));
    case "lit":
      return t.clauses.some(
        (c) => (c.pat.p === "is" && usedInside(c.pat.term, level, true)) || usedInside(c.body, level + 1, true)
      );
    case "ref":
      return false;
  }
}

/** Readable text in the book's notation; it parses back to the same `key`. */

function letterAt(depth: number): string {
  return LETTERS[depth % LETTERS.length] + (depth >= LETTERS.length ? Math.floor(depth / LETTERS.length) : "");
}
