import type { Pat, Term } from "../types";

/** Adds `by` to every var that points past `cut` literals. With nothing to add, the term is given back as it is:
 * the same object, so its normal form is still known (`normal` in Converter.ts). */
export function shift(t: Term, by: number, cut = 0): Term {
  if (by === 0) return t;
  switch (t.t) {
    case "var":
      return t.up >= cut ? { ...t, up: t.up + by } : t;
    case "app":
      return { t: "app", fn: shift(t.fn, by, cut), arg: shift(t.arg, by, cut) };
    case "tuple":
    case "set":
      return { t: t.t, items: t.items.map((x) => shift(x, by, cut)) };
    case "lit":
      return {
        t: "lit",
        clauses: t.clauses.map((c) => ({ pat: shiftPat(c.pat, by, cut), body: shift(c.body, by, cut + 1) })),
      };
    case "ref":
      return t;
  }
}

const shiftPat = (p: Pat, by: number, cut: number): Pat =>
  p.p === "is" ? { p: "is", term: shift(p.term, by, cut) } : p;
