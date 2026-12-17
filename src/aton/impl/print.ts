import { Parser } from "../Parser";
import type { Term } from "../types";
import { key } from "./key";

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
          const bind = (depth: number) => ({ whole: letterAt(depth), part: letterAt(depth) });
          let scope = [...names, bind(names.length)];
          let body = only.body;
          for (let next = rebind(body, binder.name, over); next; next = rebind(body, binder.name, over)) {
            scope = [...scope, bind(scope.length)];
            body = next;
          }
          const row = scope
            .slice(names.length)
            .map((n) => n.whole)
            .join(", ");
          const head = /^\p{L}{2}/u.test(binder.name) ? `${binder.name} ${row}` : `${binder.name}${row}`;
          const range = over ? ` ∈ ${go(over)}` : "";
          const text = `${head}${range}: ${print(body, scope)}`;
          return outer === -1 ? text : `(${text})`;
        }
      }
      const parts = ternary(t);
      if (parts) {
        const level = Parser.levelOf("?");
        const [c, a, b] = parts.map((x) => print(x, names, level));
        const text = `${c} ? ${a} : ${b}`;
        return level > outer ? text : `(${text})`;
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
        const parts = c.pat.p === "parts" ? Array.from({ length: c.pat.n }, (_, i) => letter + SUB[i]) : [];
        const whole = c.pat.p === "parts" ? `(${parts.join(", ")})` : uses(c.body) ? letter : "*";
        const is = c.pat.p === "is" && c.pat.term;
        pats.push(!is ? whole : print(is, names));
        bodies.push(print(c.body, [...names, { whole, part: letter }]));
      }
      return `{ ${pats.join(" | ")} -> ${bodies.join(" | ")} }`;
    }
  }
}

/** The body of `t` when it binds one more name with the same binder over the same Set, so `Q x ∈ S: Q y ∈ S: e`
 * prints as `Q x, y ∈ S: e`; a Set that names an outer bound name differs one level down, and stays apart. */
function rebind(t: Term, op: string, over: Term | undefined): Term | undefined {
  if (t.t !== "app" || t.arg.t !== "lit" || t.arg.clauses.length !== 1 || t.arg.clauses[0].pat.p !== "any")
    return undefined;
  const [binder, range] = t.fn.t === "ref" ? [t.fn, undefined] : t.fn.t === "app" ? [t.fn.fn, t.fn.arg] : [];
  if (binder?.t !== "ref" || binder.name !== op) return undefined;
  const same = over && range ? closed(over) && key(over) === key(range) : over === range;
  return same ? t.arg.clauses[0].body : undefined;
}

/** Whether `t` names no bound name from outside itself. */
function closed(t: Term, depth = 0): boolean {
  switch (t.t) {
    case "var":
      return t.up < depth;
    case "ref":
      return true;
    case "app":
      return closed(t.fn, depth) && closed(t.arg, depth);
    case "tuple":
    case "set":
      return t.items.every((x) => closed(x, depth));
    case "lit":
      return t.clauses.every((c) => (c.pat.p !== "is" || closed(c.pat.term, depth)) && closed(c.body, depth + 1));
  }
}

/** The `C`, `A` and `B` of `?:[C][A][B]`, printed in its short form `C ? A : B`. */
function ternary(t: Term): [Term, Term, Term] | undefined {
  if (t.t !== "app" || t.fn.t !== "app" || t.fn.fn.t !== "app") return undefined;
  const head = t.fn.fn.fn;
  return head.t === "ref" && head.name === "?:" ? [t.fn.fn.arg, t.fn.arg, t.arg] : undefined;
}

/** Whether `t` refers to the whole Arg bound `level` literals out: a response names it, never `*`. */
function uses(t: Term, level = 0): boolean {
  switch (t.t) {
    case "var":
      return t.up === level && t.part === undefined;
    case "app":
      return uses(t.fn, level) || uses(t.arg, level);
    case "tuple":
    case "set":
      return t.items.some((x) => uses(x, level));
    case "lit":
      return t.clauses.some((c) => (c.pat.p === "is" && uses(c.pat.term, level)) || uses(c.body, level + 1));
    case "ref":
      return false;
  }
}

/** Readable text in the book's notation; it parses back to the same `key`. */

function letterAt(depth: number): string {
  return LETTERS[depth % LETTERS.length] + (depth >= LETTERS.length ? Math.floor(depth / LETTERS.length) : "");
}
