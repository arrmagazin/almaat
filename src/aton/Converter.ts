// α, β and η conversion, and Sameness, as `docs/01-aton/015-compare.md` states them.
// - α: free, since `key` ignores bound names.
// - β: a literal applied to an Arg gives the response of its first matching pattern; a named Aton
//   unfolds to its formula when applied, and stays folded when that leads nowhere.
// - η: `{ x ➔ f[x] }` is `f` when `x` is not free in `f`.
// - `same` is `IS`: `true` once both become the same text, `false` once both are reached and still
//   differ, `undefined` otherwise (an open name, or no normal form within the fuel).
// - Case split: two literals are compared on a fresh name for their Arg; a pattern test on that name
//   that cannot be decided splits it, once the name *is* the pattern and once it *is not*.

import { Divergent } from "./Divergent";
import { Fuel } from "./Fuel";
import { app } from "./impl/app";
import { key } from "./impl/key";
import type { Clause, Defs, Pat, Same, Term } from "./types";

/** How many case splits one comparison of two literals may take. */
const SPLITS = 6;

export class Converter {
  /** Fresh names that stand for the Arg of two literals under comparison. */
  private readonly rigid = new Set<string>();
  /** Per fresh name, the keys of the Atons it is known not to be. */
  private readonly unlike = new Map<string, Set<string>>();
  /** Pattern tests on a fresh name that could not be decided: the cases to split on. */
  private readonly blocked: { name: string; term: Term }[] = [];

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
      if (c.pat.p === "ton") {
        const element = this.element(arg, fuel);
        if (element === null) continue;
        if (element === undefined) return undefined;
        return subst(c.body, element);
      }
      let m = this.isNot(c.pat.term, arg) ? false : this.same(c.pat.term, arg, fuel);
      if (m === undefined) {
        // Reduced, so a split sees the fresh name inside a call: `?:` tests `U[x]`, not `x`.
        const a = this.bounded(fuel, (sub) => this.whnf(arg, sub), arg);
        if (!this.isNot(c.pat.term, a)) {
          this.block(c.pat.term, a);
          return undefined;
        }
        m = false;
      }
      if (m) return subst(c.body, arg);
    }
    return undefined;
  }

  /** The `Element` of a `Ton` (`@[a]`, `{a}`, or the literal `{ a ➔ a | * ➔ Z }` that `@[a]` becomes); `null` for an Arg
   * that is surely no `Ton` (a `Tuple`, a `Set` of another size, `Puston`), `undefined` when that cannot be decided. */
  private element(arg: Term, fuel: Fuel): Term | null | undefined {
    let a = this.whnf(arg, fuel);
    for (let def = a.t === "ref" && this.defs.get(a.name); def; def = a.t === "ref" && this.defs.get(a.name)) {
      fuel.tick();
      a = this.whnf(def, fuel);
    }
    if (a.t === "tuple") return null;
    if (a.t === "set") return a.items.length === 1 ? a.items[0] : null;
    if (a.t !== "lit") return undefined;
    const [first, rest] = a.clauses;
    const puston = (c: Clause) => c.pat.p === "any" && c.body.t === "ref" && c.body.name === "Z";
    if (a.clauses.length === 1 && puston(first)) return null;
    if (a.clauses.length !== 2 || first.pat.p !== "is" || !puston(rest)) return undefined;
    const own = key(first.body);
    return own === key(shift(first.pat.term, 1)) || own === key({ t: "var", up: 0 }) ? first.pat.term : undefined;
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
    return this.bounded(fuel, (sub) => this.eq(this.nf(a, sub), this.nf(b, sub), sub), undefined);
  }

  /** `run` on a budget of at most 2 000 steps taken from `fuel`; `fallback` when it runs out. */
  private bounded<T>(fuel: Fuel, run: (sub: Fuel) => T, fallback: T): T {
    const sub = new Fuel(Math.min(fuel.left, 2_000));
    try {
      return run(sub);
    } catch (e) {
      if (e instanceof Divergent) return fallback;
      throw e;
    } finally {
      fuel.left -= Math.min(fuel.left, 2_000) - Math.max(sub.left, 0);
    }
  }

  /** Whether a fresh name is known not to be the other side: the `*is not*` case of a split. */
  private isNot(a: Term, b: Term): boolean {
    const not = (n: Term, other: Term) => n.t === "ref" && this.unlike.get(n.name)?.has(key(other)) === true;
    return not(a, b) || not(b, a);
  }

  /** Records an undecided test of a fresh name against a closed Aton, to split on. */
  private block(a: Term, b: Term): void {
    for (const [n, other] of [
      [a, b],
      [b, a],
    ] as const)
      if (n.t === "ref" && this.rigid.has(n.name) && closed(other, this.rigid))
        this.blocked.push({ name: n.name, term: other });
  }

  /** Compares two terms in each case of the fresh names they get stuck on. */
  private cases(a: Term, b: Term, fuel: Fuel, depth: number, bound: Set<string>, splits: number): Same {
    const mark = this.blocked.length;
    const result = this.eq(this.nf(a, fuel), this.nf(b, fuel), fuel, depth, bound);
    const found = this.blocked.splice(mark);
    if (result === true || splits === 0) return result;
    const pick = found.find((x) => !this.unlike.get(x.name)?.has(key(x.term)));
    if (!pick) return result;
    const yes = this.cases(put(a, pick), put(b, pick), fuel, depth, bound, splits - 1);
    const not = this.unlike.get(pick.name) ?? new Set<string>();
    this.unlike.set(pick.name, not);
    const k = key(pick.term);
    not.add(k);
    try {
      return all([yes, this.cases(a, b, fuel, depth, bound, splits - 1)]);
    } finally {
      not.delete(k);
    }
  }

  /** Compares two normal forms; a named Aton unfolds to its formula when the texts differ. */
  private eq(a: Term, b: Term, fuel: Fuel, depth = 0, bound = new Set<string>()): Same {
    if (key(a) === key(b)) return true;
    for (const [x, y] of [
      [a, b],
      [b, a],
    ] as const) {
      const formula = x.t === "ref" ? this.defs.get(x.name) : undefined;
      if (formula) {
        fuel.tick();
        return this.eq(this.nf(formula, fuel), y, fuel, depth, bound);
      }
    }
    const differ = (): Same =>
      open(a, this.defs, bound, depth) || open(b, this.defs, bound, depth) ? undefined : false;
    if (a.t !== b.t) return differ();
    switch (a.t) {
      case "app": {
        const y = b as typeof a;
        return all([this.eq(a.fn, y.fn, fuel, depth, bound), this.eq(a.arg, y.arg, fuel, depth, bound)]);
      }
      case "tuple":
      case "set": {
        const y = b as typeof a;
        if (a.items.length !== y.items.length) return differ();
        return all(a.items.map((x, i) => this.eq(x, y.items[i], fuel, depth, bound)));
      }
      case "lit": {
        const y = b as typeof a;
        if (a.clauses.length !== y.clauses.length) return differ();
        return all(
          a.clauses.flatMap((c, i) => {
            const d = y.clauses[i];
            if (c.pat.p === "any" && d.pat.p === "any") {
              const name = `·${this.rigid.size}`;
              const r: Term = { t: "ref", name };
              this.rigid.add(name);
              try {
                const opened = new Set([...bound, name]);
                return [this.cases(subst(c.body, r), subst(d.body, r), fuel, depth, opened, SPLITS)];
              } finally {
                this.rigid.delete(name);
                this.unlike.delete(name);
              }
            }
            const pats: Same =
              c.pat.p === "is" && d.pat.p === "is"
                ? this.eq(c.pat.term, d.pat.term, fuel, depth, bound)
                : patKeyEq(c.pat, d.pat)
                  ? true
                  : differ();
            return [pats, this.eq(c.body, d.body, fuel, depth + 1, bound)];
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

/** Whether `t` holds a name with no formula and not `bound`, or a var bound outside `t` (`depth` literals in). */
function open(t: Term, defs: Defs, bound: Set<string>, depth = 0): boolean {
  switch (t.t) {
    case "var":
      return t.up >= depth;
    case "ref":
      return !defs.has(t.name) && !bound.has(t.name);
    case "app":
      return open(t.fn, defs, bound, depth) || open(t.arg, defs, bound, depth);
    case "tuple":
    case "set":
      return t.items.some((x) => open(x, defs, bound, depth));
    case "lit":
      return t.clauses.some(
        (c) => (c.pat.p === "is" && open(c.pat.term, defs, bound, depth)) || open(c.body, defs, bound, depth + 1)
      );
  }
}

/** Whether `t` uses no var bound outside it and no fresh name: a split may put it in for one. */
function closed(t: Term, rigid: Set<string>, depth = 0): boolean {
  switch (t.t) {
    case "var":
      return t.up < depth;
    case "ref":
      return !rigid.has(t.name);
    case "app":
      return closed(t.fn, rigid, depth) && closed(t.arg, rigid, depth);
    case "tuple":
    case "set":
      return t.items.every((x) => closed(x, rigid, depth));
    case "lit":
      return t.clauses.every(
        (c) => (c.pat.p !== "is" || closed(c.pat.term, rigid, depth)) && closed(c.body, rigid, depth + 1)
      );
  }
}

/** Puts a closed Aton in place of a fresh name: the `*is*` case of a split. */
function put(t: Term, at: { name: string; term: Term }): Term {
  switch (t.t) {
    case "ref":
      return t.name === at.name ? at.term : t;
    case "var":
      return t;
    case "app":
      return { t: "app", fn: put(t.fn, at), arg: put(t.arg, at) };
    case "tuple":
    case "set":
      return { t: t.t, items: t.items.map((x) => put(x, at)) };
    case "lit":
      return {
        t: "lit",
        clauses: t.clauses.map((c) => ({
          pat: c.pat.p === "is" ? { p: "is", term: put(c.pat.term, at) } : c.pat,
          body: put(c.body, at),
        })),
      };
  }
}

function all(results: Same[]): Same {
  return results.includes(false) ? false : results.includes(undefined) ? undefined : true;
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
