import type { Clause, Term } from "../types";
import { shift } from "./shift";

/** Puts `arg` for the Arg of the literal `depth` levels out, and drops that literal. A part that names no Arg from
 * that literal on is given back as it is: the same object, so its normal form is still known. */
export function subst(t: Term, arg: Term, depth = 0): Term {
  switch (t.t) {
    case "var": {
      if (t.up < depth) return t;
      if (t.up > depth) return { ...t, up: t.up - 1 };
      const part = t.part === undefined ? arg : (arg as { items: Term[] }).items[t.part];
      return shift(part, depth);
    }
    case "app": {
      const fn = subst(t.fn, arg, depth);
      const a = subst(t.arg, arg, depth);
      return fn === t.fn && a === t.arg ? t : { t: "app", fn, arg: a };
    }
    case "tuple":
    case "set": {
      const items = t.items.map((x) => subst(x, arg, depth));
      return items.every((x, i) => x === t.items[i]) ? t : { t: t.t, items };
    }
    case "lit": {
      const clauses = t.clauses.map((c) => substClause(c, arg, depth));
      return clauses.every((c, i) => c === t.clauses[i]) ? t : { t: "lit", clauses };
    }
    case "ref":
      return t;
  }
}

function substClause(c: Clause, arg: Term, depth: number): Clause {
  const term = c.pat.p === "is" ? subst(c.pat.term, arg, depth) : undefined;
  const body = subst(c.body, arg, depth + 1);
  const same = body === c.body && (c.pat.p !== "is" || term === c.pat.term);
  return same ? c : { pat: term ? { p: "is", term } : c.pat, body };
}
