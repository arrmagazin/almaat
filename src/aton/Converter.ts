// α, β and η conversion, and Sameness, as `docs/01-math/00-aton.md` states them.
// - α: free, since `key` ignores bound names.
// - β: a literal applied to an Arg gives the response of its first matching pattern; a named Aton
//   unfolds to its formula when applied, and stays folded when that leads nowhere.
// - η: `{ x -> f[x] }` is `f` when `x` is not free in `f`.
// - `same` is `IS`: `true` once both become the same text, `false` once both are reached and still
//   differ, `undefined` otherwise (an open name, or no normal form within the fuel).

import { Divergent } from "./Divergent";
import { Fuel } from "./Fuel";
import { app } from "./impl/app";
import { key } from "./impl/key";
import type { Clause, Defs, Pat, Same, Term } from "./types";

export class Converter {
  constructor(
    readonly defs: Defs,
    readonly limit = 20_000
  ) {}

  /** Reduces the head until no rule applies: β on a literal, or unfolding a named Aton. */
  whnf(t: Term, fuel: Fuel): Term {
    let [h, args] = spine(t);
    while (args.length > 0) {
      if (h.t === "lit") {
        const next = this.beta(h.clauses, args[0], fuel);
        if (next === undefined) break;
        fuel.tick();
        [h, args] = spine(app(next, ...args.slice(1)));
        continue;
      }
      const formula = h.t === "ref" ? this.defs.get(h.name) : undefined;
      if (!formula) break;
      fuel.tick();
      const next = this.whnf(app(formula, ...args), fuel);
      return next.t === "app" && head(next).t === "lit" ? app(h, ...args) : next;
    }
    return app(h, ...args);
  }

  /** The response of the first matching pattern; `undefined` when a pattern cannot be decided or none matches. */
  private beta(clauses: Clause[], arg: Term, fuel: Fuel): Term | undefined {
    for (const c of clauses) {
      if (c.pat.p === "any") return subst(c.body, arg);
      if (c.pat.p === "parts") {
        let a = this.whnf(arg, fuel);
        for (let def = a.t === "ref" && this.defs.get(a.name); def; def = a.t === "ref" && this.defs.get(a.name)) {
          fuel.tick();
          a = this.whnf(def, fuel);
        }
        if (a.t === "tuple" && a.items.length === c.pat.n) return subst(c.body, a);
        if (a.t === "tuple" || a.t === "lit" || a.t === "set") continue;
        return undefined;
      }
      const m = this.same(c.pat.term, arg, fuel);
      if (m === undefined) return undefined;
      if (m) return subst(c.body, arg);
    }
    return undefined;
  }

  /** The normal form: every redex reduced, inside literals too, then η. */
  nf(t: Term, fuel: Fuel): Term {
    const w = this.whnf(t, fuel);
    switch (w.t) {
      case "app": {
        const [h, args] = spine(w);
        return app(h.t === "lit" ? this.nf(h, fuel) : h, ...args.map((a) => this.nf(a, fuel)));
      }
      case "tuple":
      case "set":
        return { t: w.t, items: w.items.map((x) => this.nf(x, fuel)) };
      case "lit": {
        const clauses = w.clauses.map((c) => ({
          pat: c.pat.p === "is" ? ({ p: "is", term: this.nf(c.pat.term, fuel) } as Pat) : c.pat,
          body: this.nf(c.body, fuel),
        }));
        const [only] = clauses;
        const b = only.body;
        const eta =
          clauses.length === 1 &&
          only.pat.p === "any" &&
          b.t === "app" &&
          b.arg.t === "var" &&
          b.arg.up === 0 &&
          b.arg.part === undefined &&
          !uses(b.fn, 0);
        return eta ? shift(b.fn, -1) : { t: "lit", clauses };
      }
      default:
        return w;
    }
  }

  /** `IS`: the same text, now or after conversion. */
  same(a: Term, b: Term, fuel: Fuel = new Fuel(this.limit)): Same {
    if (key(a) === key(b)) return true;
    const sub = new Fuel(Math.min(fuel.left, 2_000));
    try {
      return this.eq(this.nf(a, sub), this.nf(b, sub), sub);
    } catch (e) {
      if (e instanceof Divergent) return undefined;
      throw e;
    } finally {
      fuel.left -= Math.min(fuel.left, 2_000) - Math.max(sub.left, 0);
    }
  }

  /** Compares two normal forms; a named Aton unfolds to its formula when the texts differ. */
  private eq(a: Term, b: Term, fuel: Fuel, depth = 0): Same {
    if (key(a) === key(b)) return true;
    for (const [x, y] of [
      [a, b],
      [b, a],
    ] as const) {
      const formula = x.t === "ref" ? this.defs.get(x.name) : undefined;
      if (formula) {
        fuel.tick();
        return this.eq(this.nf(formula, fuel), y, fuel, depth);
      }
    }
    const differ = (): Same => (open(a, this.defs, depth) || open(b, this.defs, depth) ? undefined : false);
    const all = (results: Same[]): Same =>
      results.includes(false) ? false : results.includes(undefined) ? undefined : true;
    if (a.t !== b.t) return differ();
    switch (a.t) {
      case "app": {
        const y = b as typeof a;
        return all([this.eq(a.fn, y.fn, fuel, depth), this.eq(a.arg, y.arg, fuel, depth)]);
      }
      case "tuple":
      case "set": {
        const y = b as typeof a;
        if (a.items.length !== y.items.length) return differ();
        return all(a.items.map((x, i) => this.eq(x, y.items[i], fuel, depth)));
      }
      case "lit": {
        const y = b as typeof a;
        if (a.clauses.length !== y.clauses.length) return differ();
        return all(
          a.clauses.flatMap((c, i) => {
            const d = y.clauses[i];
            const pats: Same =
              c.pat.p === "is" && d.pat.p === "is"
                ? this.eq(c.pat.term, d.pat.term, fuel, depth)
                : patKeyEq(c.pat, d.pat)
                  ? true
                  : differ();
            return [pats, this.eq(c.body, d.body, fuel, depth + 1)];
          })
        );
      }
      default:
        return differ();
    }
  }
}

/** Adds `by` to every var that points past `cut` literals. */
function shift(t: Term, by: number, cut = 0): Term {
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

/** Puts `arg` for the Arg of the literal `depth` levels out, and drops that literal. */
function subst(t: Term, arg: Term, depth = 0): Term {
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

/** Whether `t` uses the Arg bound `level` literals out. */
function uses(t: Term, level: number): boolean {
  switch (t.t) {
    case "var":
      return t.up === level;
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

/** Whether `t` holds a name with no formula, or a var bound outside `t` (`depth` literals in). */
function open(t: Term, defs: Defs, depth = 0): boolean {
  switch (t.t) {
    case "var":
      return t.up >= depth;
    case "ref":
      return !defs.has(t.name);
    case "app":
      return open(t.fn, defs, depth) || open(t.arg, defs, depth);
    case "tuple":
    case "set":
      return t.items.some((x) => open(x, defs, depth));
    case "lit":
      return t.clauses.some(
        (c) => (c.pat.p === "is" && open(c.pat.term, defs, depth)) || open(c.body, defs, depth + 1)
      );
  }
}

function head(t: Term): Term {
  return t.t === "app" ? head(t.fn) : t;
}

/** `F[a][b]` as `F` and `[a, b]`. */
function spine(t: Term): [Term, Term[]] {
  const args: Term[] = [];
  while (t.t === "app") {
    args.unshift(t.arg);
    t = t.fn;
  }
  return [t, args];
}

function patKeyEq(p: Pat, q: Pat): boolean {
  return p.p === q.p && (p.p !== "parts" || p.n === (q as { n: number }).n);
}
