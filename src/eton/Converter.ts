// α, β and η conversion, and Sameness, as `docs/01-eton/015-compare.md` states them.
// - α: free, since `key` ignores bound names.
// - β: a literal applied to an Arg gives the response of its first matching pattern; a named Eton
//   unfolds to its formula when applied, and stays folded when that leads nowhere.
// - η: `{ x ➔ f[x] }` is `f` when `x` is not free in `f`.
// - `same` is `IS`: `true` once both become the same text, `false` once both are reached and still
//   differ, `undefined` otherwise (an open name, or no normal form within the fuel).
// - Case split: two literals are compared on a fresh name for their Arg; a pattern test on that name
//   that cannot be decided splits it, once the name *is* the pattern and once it *is not*.
// - Numbers: `docs/03-numbers` states `Next` and `Iterate` as laws, so the model computes them itself. `Next`
//   stays folded, a constructor; a digit `k` is `Next` composed `k` times (`0` is `U`); `Iterate`, `<`, `−`,
//   the size of a `Tuple`'s or an `Interval`'s domain and a `Tuple` at a place follow (`rule`). A place on a
//   fresh name splits it on each place the `Tuple` has.
// - Once: a call normalizes an Arg to see whether it can step (a count, a place, a pattern test), and `nf` then
//   meets the same Arg again. So `nf` keeps the normal form of each term it reached (`normal`): without it a nest
//   of folded calls takes twice the steps at each level. A term is the same one while it is the same object,
//   which `shift` and `subst` keep for each part that they do not change.

import { Divergent } from "./Divergent";
import { Fuel } from "./Fuel";
import { app } from "./impl/app";
import { key } from "./impl/key";
import { samePat } from "./impl/samePat";
import { shift } from "./impl/shift";
import { spine } from "./impl/spine";
import { subst } from "./impl/subst";
import type { Clause, Defs, Pat, Same, Term } from "./types";

/** How many case splits one comparison of two literals may take. */
const SPLITS = 6;
const DIGITS = /^\d+$/;
const U: Term = { t: "ref", name: "U" };
const Z: Term = { t: "ref", name: "Z" };
const NEXT: Term = { t: "ref", name: "Next" };

export class Converter {
  /** Fresh names that stand for the Arg of two literals under comparison. */
  private readonly rigid = new Set<string>();
  /** Per fresh name, the keys of the Etons it is known not to be. */
  private readonly unlike = new Map<string, Set<string>>();
  /** Pattern tests on a fresh name that could not be decided: the cases to split on. */
  private readonly blocked: { name: string; term: Term }[] = [];
  /** The normal form of each term reached so far, by the term itself. It holds for the `formulas` it was reached
   * with, and for one case of the fresh names: a new formula drops it, and each of `cases` has its own. */
  private normal = new WeakMap<Term, Term>();
  /** How many formulas `normal` was reached with. */
  private formulas = 0;
  /** How many runs ran out of fuel and took their fallback: what is reached past one holds for that fuel only. */
  private starved = 0;

  constructor(
    readonly defs: Defs,
    readonly limit = 20_000
  ) {}

  /** The formula a name unfolds to: a digit is its `Number`; `Next` has none, so it stays folded. */
  private formula(name: string): Term | undefined {
    return name === "Next" ? undefined : DIGITS.test(name) ? numeral(Number(name)) : this.defs.get(name);
  }

  /** Whether a name is defined: a digit is. */
  private readonly known = (name: string): boolean => this.defs.has(name) || DIGITS.test(name);

  /** Reduces the head until no rule applies: β on a literal, or unfolding a named Eton. */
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
      const ruled = this.rule(h, args, fuel);
      if (ruled === null) break;
      if (ruled) {
        fuel.tick();
        [h, args] = spine(ruled);
        continue;
      }
      const formula = h.t === "ref" ? this.formula(h.name) : undefined;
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
        for (let def = a.t === "ref" && this.formula(a.name); def; def = a.t === "ref" && this.formula(a.name)) {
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
    for (let def = a.t === "ref" && this.formula(a.name); def; def = a.t === "ref" && this.formula(a.name)) {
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

  /** The normal form: every redex reduced, inside literals too, then η. It is reached once per term, and kept
   * unless a run inside it ran out of fuel. */
  nf(t: Term, fuel: Fuel): Term {
    if (this.formulas !== this.defs.size) {
      this.normal = new WeakMap();
      this.formulas = this.defs.size;
    }
    const kept = this.normal;
    const had = kept.get(t);
    if (had) return had;
    const starved = this.starved;
    const out = this.normalize(t, fuel);
    if (starved === this.starved) kept.set(t, out);
    return out;
  }

  /** The walk behind `nf`: the head first, then each part. */
  private normalize(t: Term, fuel: Fuel): Term {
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
      if (!(e instanceof Divergent)) throw e;
      this.starved++;
      return fallback;
    } finally {
      fuel.left -= Math.min(fuel.left, 2_000) - Math.max(sub.left, 0);
    }
  }

  /** Arithmetic on `Numbers` (see the header): the step it takes; `null` while a `Number` it needs is open, so the
   * call stays folded (its own formula, a law, never computes); `undefined` where no rule applies. */
  private rule(h: Term, args: Term[], fuel: Fuel): Term | null | undefined {
    const [a, b] = args;
    const step = (x: number | null | undefined, yes: (k: number) => Term, used: number) =>
      x === undefined ? null : app(x === null ? Z : yes(x), ...args.slice(used));
    if (h.t === "tuple") return step(this.below(a, h.items.length, fuel), (k) => h.items[k], 1);
    if (h.t !== "ref") return undefined;
    if (args.length > 1 && h.name === "Iterate") return step(this.numberOf(b, fuel), (k) => iterate(a, k), 2);
    if (args.length > 1 && h.name === "<") {
      const n = this.numberOf(b, fuel);
      return n === null || n === undefined ? step(n, () => U, 2) : step(this.below(a, n, fuel), () => U, 2);
    }
    if (args.length > 1 && h.name === "−") {
      const [m, n] = [this.numberOf(a, fuel), this.numberOf(b, fuel)];
      const d = m === null || n === null ? null : m === undefined || n === undefined ? undefined : m - n;
      return step(d === undefined || d === null ? d : d < 0 ? null : d, numeral, 2);
    }
    if (args.length > 0 && h.name === "Cardinality") {
      const [f, xs] = spine(a);
      if (f.t !== "ref" || xs.length !== 1) return undefined;
      if (f.name === "Interval") return step(this.numberOf(xs[0], fuel), numeral, 1);
      const t = f.name === "DOM" ? this.bounded(fuel, (sub) => this.whnf(xs[0], sub), xs[0]) : undefined;
      return t?.t === "tuple" ? app(numeral(t.items.length), ...args.slice(1)) : undefined;
    }
    return undefined;
  }

  /** The `Number` `t` reaches: its count, `null` when it is reached and is none, `undefined` when that is open. */
  private numberOf(t: Term, fuel: Fuel): number | null | undefined {
    const n = this.bounded<Term | undefined>(fuel, (sub) => this.nf(t, sub), undefined);
    if (n === undefined) return undefined;
    return countOf(n) ?? (n.t === "app" || open(n, this.known, new Set()) ? undefined : null);
  }

  /** The `Number` below `n` that `t` is, `null` when it is none of them; on a fresh name that is open, marks a split
   * on each `Number` below `n` it is not known not to be, and gives `undefined`. */
  private below(t: Term, n: number, fuel: Fuel): number | null | undefined {
    const k = this.numberOf(t, fuel);
    if (k !== undefined) return k !== null && k < n ? k : null;
    const r = this.bounded(fuel, (sub) => this.whnf(t, sub), t);
    if (r.t !== "ref" || !this.rigid.has(r.name)) return undefined;
    const not = this.unlike.get(r.name);
    const open = Array.from({ length: n }, (_, i) => numeral(i)).filter((m) => !not?.has(key(m)));
    if (open.length === 0) return null;
    for (const m of open) this.blocked.push({ name: r.name, term: m });
    return undefined;
  }

  /** Whether a fresh name is known not to be the other side: the `*is not*` case of a split. */
  private isNot(a: Term, b: Term): boolean {
    const not = (n: Term, other: Term) => n.t === "ref" && this.unlike.get(n.name)?.has(key(other)) === true;
    return not(a, b) || not(b, a);
  }

  /** Records an undecided test of a fresh name against a closed Eton, to split on. */
  private block(a: Term, b: Term): void {
    for (const [n, other] of [
      [a, b],
      [b, a],
    ] as const)
      if (n.t === "ref" && this.rigid.has(n.name) && closed(other, this.rigid))
        this.blocked.push({ name: n.name, term: other });
  }

  /** Compares two terms in each case of the fresh names they get stuck on. A normal form holds for one case, and
   * each case marks its own undecided tests: so a case starts with none reached, and hands back those reached
   * before it. */
  private cases(a: Term, b: Term, fuel: Fuel, depth: number, bound: Set<string>, splits: number): Same {
    const before = this.normal;
    this.normal = new WeakMap();
    try {
      return this.split(a, b, fuel, depth, bound, splits);
    } finally {
      this.normal = before;
    }
  }

  /** One case: compares the two, then splits on the first undecided test that the comparison marked. */
  private split(a: Term, b: Term, fuel: Fuel, depth: number, bound: Set<string>, splits: number): Same {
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

  /** Compares two normal forms; a named Eton unfolds to its formula when the texts differ. */
  private eq(a: Term, b: Term, fuel: Fuel, depth = 0, bound = new Set<string>()): Same {
    if (key(a) === key(b)) return true;
    for (const [x, y] of [
      [a, b],
      [b, a],
    ] as const) {
      const formula = x.t === "ref" ? this.formula(x.name) : undefined;
      if (formula) {
        fuel.tick();
        return this.eq(this.nf(formula, fuel), y, fuel, depth, bound);
      }
    }
    const differ = (): Same =>
      open(a, this.known, bound, depth) || open(b, this.known, bound, depth) ? undefined : false;
    if (a.t !== b.t) return differ();
    switch (a.t) {
      case "app": {
        const y = b as typeof a;
        // A folded call on an open Arg may still reduce, so a mismatch there is not decided.
        const parts = all([this.eq(a.fn, y.fn, fuel, depth, bound), this.eq(a.arg, y.arg, fuel, depth, bound)]);
        return parts === false ? differ() : parts;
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
                : samePat(c.pat, d.pat)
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

/**
 * The `Number` `k` as the model writes it (docs/03-numbers/010-numerals.md): `U` for 0, `Next` for 1, else
 * `{ x ➔ Next[…Next[x]] }` with `k` calls of `Next`.
 */
function numeral(k: number): Term {
  if (k === 0) return U;
  if (k === 1) return NEXT;
  let body: Term = { t: "var", up: 0 };
  for (let n = 0; n < k; n++) body = { t: "app", fn: NEXT, arg: body };
  return { t: "lit", clauses: [{ pat: { p: "any" }, body }] };
}

/**
 * How many times a normal form composes `Next`, the inverse of `numeral`: `U` or `{ x ➔ x }` is 0, a digit is itself;
 * `undefined` for any other text.
 */
function countOf(t: Term): number | undefined {
  if (t.t === "ref")
    return t.name === "U" ? 0 : t.name === "Next" ? 1 : /^\d+$/.test(t.name) ? Number(t.name) : undefined;
  if (t.t !== "lit" || t.clauses.length !== 1 || t.clauses[0].pat.p !== "any") return undefined;
  let k = 0;
  let b = t.clauses[0].body;
  for (; b.t === "app" && b.fn.t === "ref" && b.fn.name === "Next"; b = b.arg) k++;
  return b.t === "var" && b.up === 0 && b.part === undefined ? k : undefined;
}

/** `A` composed `k` times: `U` for 0. */
function iterate(a: Term, k: number): Term {
  if (k === 0) return U;
  const f = shift(a, 1);
  let body: Term = { t: "var", up: 0 };
  for (let n = 0; n < k; n++) body = app(f, body);
  return { t: "lit", clauses: [{ pat: { p: "any" }, body }] };
}

/** Whether `t` holds a name that is not `known` and not `bound`, or a var bound outside `t` (`depth` literals in). */
function open(t: Term, known: (name: string) => boolean, bound: Set<string>, depth = 0): boolean {
  switch (t.t) {
    case "var":
      return t.up >= depth;
    case "ref":
      return !known(t.name) && !bound.has(t.name);
    case "app":
      return open(t.fn, known, bound, depth) || open(t.arg, known, bound, depth);
    case "tuple":
    case "set":
      return t.items.some((x) => open(x, known, bound, depth));
    case "lit":
      return t.clauses.some(
        (c) => (c.pat.p === "is" && open(c.pat.term, known, bound, depth)) || open(c.body, known, bound, depth + 1)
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

/** Puts a closed Eton in place of a fresh name: the `*is*` case of a split. */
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
