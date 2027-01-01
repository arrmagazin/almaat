import type { Term } from "../types";
import { shift } from "./shift";

/** Puts `arg` for the Arg of the literal `depth` levels out, and drops that literal. */
export function subst(t: Term, arg: Term, depth = 0): Term {
  switch (t.t) {
    case "var": {
      if (t.up < depth) return t;
      if (t.up > depth) return { ...t, up: t.up - 1 };
      const part = t.part === undefined ? arg : (arg as { items: Term[] }).items[t.part];
      return shift(part, depth);
    }
    case "app":
      return { t: "app", fn: subst(t.fn, arg, depth), arg: subst(t.arg, arg, depth) };
    case "tuple":
    case "set":
      return { t: t.t, items: t.items.map((x) => subst(x, arg, depth)) };
    case "lit":
      return {
        t: "lit",
        clauses: t.clauses.map((c) => ({
          pat: c.pat.p === "is" ? { p: "is", term: subst(c.pat.term, arg, depth) } : c.pat,
          body: subst(c.body, arg, depth + 1),
        })),
      };
    case "ref":
      return t;
  }
}
