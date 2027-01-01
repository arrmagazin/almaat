import type { Clause, Term } from "../types";

/** Adds `by` to every var that points past `cut` literals. A term that holds no such var is given back as it is:
 * the same object, so its normal form is still known (`normal` in Converter.ts). */
export function shift(t: Term, by: number, cut = 0): Term {
  if (by === 0) return t;
  switch (t.t) {
    case "var":
      return t.up >= cut ? { ...t, up: t.up + by } : t;
    case "app": {
      const fn = shift(t.fn, by, cut);
      const arg = shift(t.arg, by, cut);
      return fn === t.fn && arg === t.arg ? t : { t: "app", fn, arg };
    }
    case "tuple":
    case "set": {
      const items = t.items.map((x) => shift(x, by, cut));
      return items.every((x, i) => x === t.items[i]) ? t : { t: t.t, items };
    }
    case "lit": {
      const clauses = t.clauses.map((c) => shiftClause(c, by, cut));
      return clauses.every((c, i) => c === t.clauses[i]) ? t : { t: "lit", clauses };
    }
    case "ref":
      return t;
  }
}

function shiftClause(c: Clause, by: number, cut: number): Clause {
  const term = c.pat.p === "is" ? shift(c.pat.term, by, cut) : undefined;
  const body = shift(c.body, by, cut + 1);
  const same = body === c.body && (c.pat.p !== "is" || term === c.pat.term);
  return same ? c : { pat: term ? { p: "is", term } : c.pat, body };
}
