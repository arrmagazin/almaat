// Proofs over the Converter: a law for every Element of a Set, where conversion alone stays undecided.
// - Law: `A IS B`, `A ∈ S` or `a < b`, under `∀x ∈ S:`, `∃x ∈ S:`, `;`, `∧`, `∨`, `![P]` and `P ⟹ Q`. Any other
//   formula is refused: one that may never end is no step of a proof.
// - Suppose: under `∀x ∈ S:` the law is shown for a fresh name, which stands for any Element of `S`. Under
//   `P ⟹ Q`, `Q` is shown with `P` as a rule. The rules so far may rewrite the `A` of a supposed `A IS B` at once,
//   so that no Eton ever is `A`: then the Eton that `A` settles at rewrites to `B` too.
// - Some: `∃x ∈ S: A IS B` is shown by an Eton found for `x`, known to be in `S`: the side that names `x` is matched
//   against each Eton reached from the other side, then against each Eton that one rule rewrites to that side: a
//   supposed `a IS a + Next.j` rewrites `a + Next.j` to `a` (Reuse). As a rule, `x` is a fresh name, supposed in `S`.
// - Less: `a < b` says that `b` is `a + k` for a Number `k` other than `U` (docs/03-numbers/010-numerals.md). It is
//   read as `∃j ∈ Numerals: b IS a + Next.j`, by two laws of that chapter: a Number is `U` or a Successor
//   (`ProstonOrSuccessor`), and no Successor is `U` (`NextMissesProston`). To show the law, `a` is also known to be
//   a Number, so that `b` is one and not `Z`.
// - Reuse: each law of `by` is a rule. `A IS B` lets `A` rewrite to `B` wherever an Eton is `A`; `A ∈ S` says that
//   an Eton that is `A` is in `S`. A name that `∀x ∈ S:` binds takes any Eton known to be in `S` (`isIn`), and an
//   arg of a law takes any Eton at all: `"N" :: <A> law` is said of each `N[A]`.
//   `n IS Next^n` would only grow an Eton, as `Next^n` holds `n`: such a law rewrites `B` to `A`.
// - Step: a law under `⟹`, and a `<` or `∃` law under `∀`, is no rule: its `P` needs a proof at each use, and its
//   `j` is another Number each time. It is kept as it stands, and a law follows through it: the law is what the step
//   ends in, and each `P` of the step holds. The sides of that end are tried on each Eton reached from the sides of
//   the law. A name that they leave open takes each name supposed so far. `STEPS` such steps at most follow one
//   another. A step that ends in a chain `A IS B ; B IS C` ends in `A IS C` too.
// - Onward: a step `P ⟹ Q` gives `Q` once `P` is supposed: each part of `P` is an `IS` or `∈` law supposed so far,
//   and a name of the step takes the Eton that it meets there. A name that `P` leaves open takes each name
//   supposed so far. The law is then shown with each part of `Q` as a rule. It counts among the `STEPS`.
// - Not: `![P]` is shown by supposing `P`: then the rules cannot all hold. As a rule, `![P]` is a step with no end:
//   its `P` never holds, so the rules that show `P` cannot all hold. Each name of such a step takes a name supposed
//   so far, or an Eton that it meets: each side of `P` is tried on each part of the laws supposed so far, so
//   `Next.n` on `Next.U` gives `U` for `n`. The step counts among the `STEPS`.
// - Cases: `A ∨ B` is shown by one of its parts. As a rule it is a step too, and so is a step that ends in
//   `∃x ∈ S: A`: a law follows by cases when, with each part supposed in turn, it holds or the rules cannot all
//   hold. One such split at most lies on each way to a law, and `![P]` is not shown by cases.
// - Turn: a law that only puts its names in another order (`j.m IS m.j`) rewrites toward the smaller text only, so
//   two sides that differ by order meet at the smallest one.
// - Induction: `Closure[F][{a, …}]` is the least Set that holds each `a` and is closed under `F`
//   (docs/02-sets/020-collections.md). So a law that holds for each `a`, and for `F[k]` once it holds for `k`,
//   holds for every Element. `Numerals` is `Closure[.[Next]][{U}]` (docs/03-numbers/010-numerals.md). `follows`
//   leaves this move out: a step of a Proof takes no induction of its own.
// - Search: a side of a law is rewritten by each rule, at each place that takes it. Each Eton is followed along
//   its first step to the end; then the other steps are taken, the nearest first. So no law of `by` stands in the
//   way of another, within `REACH`: the most Etons that one side may reach.
// - `proves` gives `true` only for a law it proved. `false` is "not proved", never "refuted": a proof may lie past
//   `REACH`, or need a law that `by` does not name.

import type { Book } from "./Book";
import { Divergent } from "./Divergent";
import { Fuel } from "./Fuel";
import { app } from "./impl/app";
import { key } from "./impl/key";
import { print } from "./impl/print";
import { samePat } from "./impl/samePat";
import { shift } from "./impl/shift";
import { spine } from "./impl/spine";
import { subst } from "./impl/subst";
import type { Clause, Term } from "./types";

/** The names of a rule: each takes any Eton known to be in its Set; with no Set, any Eton at all. */
type Names = ReadonlyMap<string, Term | undefined>;

/** What a law gives a proof, for the names of `sets`:
 * - `lhs` rewrites to `rhs`; a `turn` only puts the names of `lhs` in another order;
 * - `lhs` is in `set`;
 * - a step: `law` holds once each law of `given` holds; with no `law`, the laws of `given` never all hold.
 *
 * `via` is the key of the law that a step gave the rule from (`onward`). */
type Rule = { sets: Names; via?: string } & (
  | { lhs: Term; rhs: Term; turn: boolean }
  | { lhs: Term; set: Term }
  | { given: Term[]; law?: Term }
);

/** The forms of a law that holds no other law to show. */
type Plain = { is: [Term, Term] } | { in: [Term, Term] } | { less: [Term, Term] } | { some: Term; body: Term };

/** The forms of a law. */
type Law =
  Plain | { and: [Term, Term] } | { or: Term[] } | { not: Term } | { if: [Term, Term] } | { all: Term; body: Term };

/** A Closure: the Etons it starts from, its step `F`, and the rule that `F[x]` is in it for each `x` in it. */
type Closure = { seeds: Term[]; step: Term; closed: Rule };

/** How many Etons the rules may reach from one side of a law. */
const REACH = 64;
/** How many steps may follow one another. */
const STEPS = 2;
const ref = (name: string): Term => ({ t: "ref", name });
const PROSTON = ref("U");
const NUMERALS = ref("Numerals");
/** `a + Next.j`: what `a < b` says that `b` is, for a Number `j`. */
const above = (a: Term, j: Term): Term => app(ref("+"), a, app(ref("."), ref("Next"), j));

export class Prover {
  /** The keys of the laws proved so far. */
  private readonly proved = new Set<string>();
  /** Each folded Eton unfolded so far, by its key: its clauses. */
  private readonly folded = new Map<string, Clause[]>();
  /** Each Set read so far, by its key: its Closure, if it is one. */
  private readonly closures = new Map<string, Closure | undefined>();
  /** Each membership question answered so far, by the rules it was asked under. */
  private readonly answers = new WeakMap<Rule[], Map<string, boolean>>();
  /** Each list of rules taken onward so far: the rules with what their steps give (`gained`). */
  private readonly onwards = new WeakMap<Rule[], Rule[]>();
  /** Counts the fresh names: `$n` is supposed in a Set, `?n` is a name of a rule. The notation reads neither. */
  private fresh = 0;
  /** Whether the proof in hand may conclude for all by an induction of its own: `proves` may, `follows` may not. */
  private induces = true;

  constructor(readonly book: Book) {}

  /** Whether `law` follows from the formulas of the book and the laws of `by`: each a law of the book by its name
   * (`"Iterate"`), or a law proved before. A law is given as its text, or as its term: a step of a Proof
   * (`Book.proof`). */
  proves(law: string | Term, by: (string | Term)[] = []): boolean {
    return this.shown(law, by, true);
  }

  /** Whether `law` follows as in `proves`, but with no induction of the Prover's own: what a step of a Proof must
   * do. So a step names the law that gives each of its links, and only its law concludes for all, from its steps. */
  follows(law: string | Term, by: (string | Term)[] = []): boolean {
    return this.shown(law, by, false);
  }

  /** Whether `law` holds, given the laws of `by`; a law shown is a law proved before. */
  private shown(law: string | Term, by: (string | Term)[], induces: boolean): boolean {
    const term = this.termOf(law);
    this.induces = induces;
    try {
      const rules = by.flatMap((b) => this.rulesOf(...this.lawOf(b)));
      if (!this.holds(term, rules)) return false;
    } catch (e) {
      if (e instanceof Divergent) return false;
      throw e;
    }
    this.proved.add(key(term));
    return true;
  }

  /** The term of a law given as its text or as its term. */
  private termOf(law: string | Term): Term {
    return typeof law === "string" ? this.book.eton(law).term : law;
  }

  /** The law a `by` entry names, and its open names: `"N" :: law` of the book, said of `N` itself, or a law proved
   * before. `"N" :: <A> law` is said of `N[A]`, where `A` is an open name: it takes any Eton. */
  private lawOf(by: string | Term): [law: Term, names?: Names] {
    let law = typeof by === "string" ? this.book.defs.get(by) : undefined;
    if (!law || typeof by !== "string") {
      const term = this.termOf(by);
      if (!this.proved.has(key(term))) throw new Error(`not proved yet: ${typeof by === "string" ? by : print(by)}`);
      return [term];
    }
    if (!this.book.laws.has(by))
      throw new Error(`"${by}" is no law to reuse: it is defined with \`:=\`, or an arg of it carries a law`);
    const names = new Map<string, undefined>();
    let self = ref(by);
    while (law.t === "lit") {
      const x = this.name("?");
      names.set(x, undefined);
      self = app(self, ref(x));
      law = subst(law.clauses[0].body, ref(x));
    }
    // `defTerm` gives `::[{ N ➔ law }]`.
    const [, [lit]] = spine(law);
    if (lit?.t !== "lit") throw new Error(`"${by}" is no law: ${print(law)}`);
    return [subst(lit.clauses[0].body, self), names];
  }

  /** The rules of a law: one per `IS`, `∈` and `<`, with a fresh name for each `∀` around it, and for a `∃` with no
   * name around it. A step: a law under `⟹`, whose `P` joins `given`; a `<` or `∃` law under `∀`; an `∨` law; and
   * `![P]`, whose `P` joins `given` and which has no end. A step that ends in a chain `A IS B ; B IS C` ends in
   * `A IS C` too: as a step, `A IS B` rewrites nothing, so no rule leads from `A` to `C`. */
  private rulesOf(t: Term, sets: Names = new Map(), given: Term[] = []): Rule[] {
    const law = read(t);
    if ("and" in law) {
      const parts = law.and.flatMap((x) => this.rulesOf(x, sets, given));
      const ends = given.length > 0 ? chain(t) : undefined;
      return ends ? [...parts, { sets, given, law: app(ref("IS"), ...ends) }] : parts;
    }
    if ("all" in law) {
      const x = this.name("?");
      return this.rulesOf(subst(law.body, ref(x)), new Map([...sets, [x, law.all]]), given);
    }
    if ("if" in law) return this.rulesOf(law.if[1], sets, [...given, law.if[0]]);
    if ("not" in law) return [{ sets, given: [...given, law.not] }];
    const named = sets.size > 0 && ("less" in law || "some" in law);
    if (given.length > 0 || named || "or" in law) return [{ sets, given, law: t }];
    if ("some" in law) {
      const x = ref(this.name("$"));
      return [{ lhs: x, set: law.some, sets }, ...this.rulesOf(subst(law.body, x))];
    }
    if ("less" in law) {
      const j = ref(this.name("$"));
      const [a, b] = law.less;
      return [{ lhs: j, set: NUMERALS, sets }, ...this.rulesOf(app(ref("IS"), b, above(a, j)))];
    }
    if ("in" in law) return [{ lhs: this.nf(law.in[0]), set: law.in[1], sets }];
    const [lhs, rhs] = law.is.map((x) => this.nf(x));
    if (lhs.t !== "lit") return [this.rewrite(lhs, rhs, sets)];
    // Two literals that are the same give the same response to each Arg.
    const x = this.name("?");
    const at = (f: Term) => this.nf(app(f, ref(x)));
    return [this.rewrite(lhs, rhs, sets), this.rewrite(at(lhs), at(rhs), new Map([...sets, [x, undefined]]))];
  }

  /** The rules once `t` is supposed too. The rules may rewrite the `A` of a supposed `A IS B` at once, so that no Eton
   * ever is `A`: then the Eton that `A` settles at rewrites to `B` too. */
  private suppose(t: Term, rules: Rule[]): Rule[] {
    const given = this.rulesOf(t);
    const settled = given.flatMap((r) => {
      if (!("rhs" in r) || r.sets.size > 0) return [];
      const lhs = this.settle(r.lhs, rules);
      return key(lhs) === key(r.lhs) ? [] : [this.rewrite(lhs, r.rhs, r.sets)];
    });
    return [...given, ...settled, ...rules];
  }

  /** The Eton that `t` settles at: the end of its first steps. */
  private settle(t: Term, rules: Rule[]): Term {
    let at = this.nf(t);
    const keys = new Set([key(at)]);
    for (let n = 0; n < REACH; n++) {
      const next = this.steps(at, rules).find((x) => !keys.has(key(x)));
      if (!next) break;
      keys.add(key(next));
      at = next;
    }
    return at;
  }

  /** The rule of `a IS b`: `a` rewrites to `b`. When a part of `b` is `a` itself, each step would only grow the
   * Eton: then `b` rewrites to `a`. It is a turn when `b` is `a` with its names in another order. */
  private rewrite(a: Term, b: Term, sets: Names): Rule {
    const bound = new Map<string, Term>();
    const turn = this.match(a, b, sets, bound) && [...bound.values()].every((x) => x.t === "ref" && sets.has(x.name));
    return has(b, a) ? { lhs: b, rhs: a, sets, turn } : { lhs: a, rhs: b, sets, turn };
  }

  /** Whether a law holds, given the rules so far, with `steps` steps left to take. Its cases are tried while `split`
   * holds: one split at most lies on each way to a law. */
  private holds(t: Term, rules: Rule[], steps = STEPS, split = true): boolean {
    const law = read(t);
    if ("and" in law) return law.and.every((x) => this.holds(x, rules, steps, split));
    if ("if" in law) return this.holds(law.if[1], this.suppose(law.if[0], rules), steps, split);
    if ("not" in law) return this.absurd(this.suppose(law.not, rules), steps);
    if ("all" in law) {
      const at = (x: Term) => subst(law.body, x);
      const among = (name: string): Rule[] => [{ lhs: ref(name), set: law.all, sets: new Map() }, ...rules];
      const any = this.name("$");
      if (this.holds(at(ref(any)), among(any), steps, split)) return true;
      const closure = this.induces ? this.closure(law.all) : undefined;
      if (!closure) return false;
      const k = this.name("$");
      const step = this.suppose(at(ref(k)), among(k));
      const seeds = closure.seeds.every((a) => this.holds(at(a), rules, steps, split));
      return seeds && this.holds(at(app(closure.step, ref(k))), step, steps, split);
    }
    const shown =
      "or" in law
        ? law.or.some((x) => this.holds(x, rules, steps, false))
        : this.direct(law, rules) ||
          (steps > 0 && (this.through(law, rules, steps - 1) || this.onward(t, rules, steps - 1, split)));
    return shown || (split && this.cases(t, rules, steps));
  }

  /** Whether a law follows with no step. */
  private direct(law: Plain, rules: Rule[]): boolean {
    if ("is" in law) return this.meet(law.is[0], law.is[1], rules);
    if ("in" in law) return this.lands(law.in[0], law.in[1], rules);
    if ("less" in law) return this.less(law.less, rules);
    const x = this.name("?");
    return this.found(x, law.some, subst(law.body, ref(x)), rules);
  }

  /** Whether a law follows through a step: the law is what the step ends in, and each law the step needs holds. */
  private through(law: Plain, rules: Rule[], steps: number): boolean {
    const goal = atom(law);
    let forms: Term[][] | undefined;
    return rules.some((r) => {
      const end = "given" in r && r.law ? atom(read(r.law)) : undefined;
      if (!("given" in r) || !goal || end?.kind !== goal.kind) return false;
      // A Set is tried as it stands: the rules rewrite an Eton, and say which Set holds it.
      forms ??= goal.sides.map((x, i) => (goal.kind === "in" && i === 1 ? [this.nf(x)] : [...this.reach(x, rules)]));
      return this.fits(end.sides, forms, r.sets).some((bound) =>
        [...this.instances(r.sets, bound, rules)].some((all) => this.met(r.given, all, rules, steps))
      );
    });
  }

  /** Whether a law follows once each step whose `P` is supposed gave what it ends in. */
  private onward(t: Term, rules: Rule[], steps: number, split: boolean): boolean {
    const more = this.gained(rules);
    return more !== rules && this.holds(t, more, steps, split);
  }

  /** The rules, with what each step among them gives: a step `P ⟹ Q` whose `P` is supposed gives `Q`, each part
   * of it as a rule. A name that `P` leaves open takes each name supposed so far. The list itself when no step
   * gives a law that it did not give before. */
  private gained(rules: Rule[]): Rule[] {
    let out = this.onwards.get(rules);
    if (out) return out;
    const had = new Set(rules.flatMap((r) => r.via ?? []));
    const more: Rule[] = [];
    for (const r of rules) {
      if (!("given" in r) || !r.law || r.given.length === 0) continue;
      for (const bound of this.supposed(r.given, r.sets, rules))
        for (const all of this.instances(r.sets, bound, rules)) {
          const law = fill(r.law, all);
          const via = key(law);
          if (had.has(via)) continue;
          had.add(via);
          more.push(...this.rulesOf(law).map((x) => ({ ...x, via })));
        }
    }
    out = more.length > 0 ? [...more, ...rules] : rules;
    this.onwards.set(rules, out);
    return out;
  }

  /** Each way the laws that a step needs are laws supposed so far: the Etons that the names of the step take
   * there. None when a law it needs is no `IS` or `∈` law, or is not supposed. */
  private supposed(given: Term[], sets: Names, rules: Rule[]): Map<string, Term>[] {
    const plain = rules.filter((r) => r.sets.size === 0);
    let found: Map<string, Term>[] = [new Map()];
    for (const law of given.flatMap((g) => links(g) ?? [undefined])) {
      if (!law) return [];
      const is = law.kind === "is";
      const [a, b] = [this.nf(law.sides[0]), is ? this.nf(law.sides[1]) : law.sides[1]];
      found = found.flatMap((had) =>
        plain.flatMap((r) => {
          const y = is ? "rhs" in r && r.rhs : "set" in r && r.set;
          const bound = new Map(had);
          return y && "lhs" in r && this.match(a, r.lhs, sets, bound) && this.match(b, y, sets, bound) ? [bound] : [];
        })
      );
    }
    return found;
  }

  /** Whether a law follows by cases: a step ends in `A ∨ B` or in `∃x ∈ S: A`, and each law it needs holds. With
   * each part of that end supposed in turn, the law holds, or the rules cannot all hold: that case never comes. */
  private cases(goal: Term, rules: Rule[], steps: number): boolean {
    return rules.some((r) => {
      if (!("given" in r) || !r.law) return false;
      const end = read(r.law);
      if (!("or" in end || "some" in end)) return false;
      const parts = "or" in end ? end.or : [r.law];
      return [...this.instances(r.sets, new Map(), rules)].some(
        (all) =>
          this.met(r.given, all, rules, steps) &&
          parts.every((x) => {
            const under = this.suppose(fill(x, all), rules);
            return this.holds(goal, under, steps, false) || this.absurd(under, steps);
          })
      );
    });
  }

  /** Whether the rules cannot all hold: a step says that its laws never all hold, and they do. It costs a step. A
   * name of such a step also takes each Eton that it meets among those in sight. */
  private absurd(rules: Rule[], steps: number): boolean {
    return (
      steps > 0 &&
      rules.some((r) => {
        if (!("given" in r) || r.law) return false;
        const meets = this.meets(r.given, r.sets, this.seen(rules));
        return [...this.instances(r.sets, new Map(), rules, meets)].some((all) =>
          this.met(r.given, all, rules, steps - 1)
        );
      })
    );
  }

  /** The Etons in sight: each part of a side of a law supposed so far, normalized, but a part that names an Arg
   * bound outside it. A law with a name of its own is no such law: that name is no Eton. */
  private seen(rules: Rule[]): Term[] {
    const parts: Term[] = [];
    for (const r of rules) {
      if ("given" in r || r.sets.size > 0) continue;
      for (const side of [r.lhs, "rhs" in r ? r.rhs : r.set])
        mapTerm(this.nf(side), (x) => {
          if (!loose(x)) parts.push(x);
          return undefined;
        });
    }
    return parts;
  }

  /** The Etons that each name of a step meets: each side of an `IS`, `∈` or `<` law that the step needs is tried on
   * each Eton of `seen`. A side that is one name would meet them all, so it is not tried. */
  private meets(given: Term[], sets: Names, seen: Term[]): Map<string, Term[]> {
    const met = new Map<string, Term[]>();
    for (const side of given.flatMap(sides).map((x) => this.nf(x))) {
      if (side.t === "ref" && sets.has(side.name)) continue;
      for (const x of seen) {
        const bound = new Map<string, Term>();
        if (this.match(side, x, sets, bound))
          for (const [name, b] of bound) met.set(name, [...(met.get(name) ?? []), b]);
      }
    }
    return met;
  }

  /** Whether each law that a step needs holds, once the names of the step took the Etons of `all`. */
  private met(given: Term[], all: Map<string, Term>, rules: Rule[], steps: number): boolean {
    return given.every((g) => this.holds(fill(g, all), rules, steps, false));
  }

  /** Each way the two sides of a step's end are the two sides of a law, by the Etons reached from each (`forms`).
   * A side that is one name takes the first of them only: they are all the same Eton. */
  private fits(ends: Term[], forms: Term[][], sets: Names): Map<string, Term>[] {
    const [p, q] = ends.map((x) => this.nf(x));
    const [xs, ys] = [p, q].map((x, i) => (x.t === "ref" && sets.has(x.name) ? forms[i].slice(0, 1) : forms[i]));
    const found = new Map<string, Map<string, Term>>();
    for (const x of xs)
      for (const y of ys) {
        const bound = new Map<string, Term>();
        if (this.match(p, x, sets, bound) && this.match(q, y, sets, bound))
          found.set([...bound].map(([name, b]) => `${name} ${key(b)}`).join(), bound);
      }
    return [...found.values()];
  }

  /** Each way to give every name of `sets` an Eton known to be in its Set: a name that `bound` leaves open takes
   * each name supposed so far, then each Eton that it meets (`meets`), each once. */
  private *instances(
    sets: Names,
    bound: Map<string, Term>,
    rules: Rule[],
    meets?: Map<string, Term[]>
  ): Generator<Map<string, Term>> {
    const open = [...sets.keys()].find((x) => !bound.has(x));
    if (open !== undefined) {
      const names = rules.flatMap((r) => ("set" in r && r.sets.size === 0 && r.lhs.t === "ref" ? [r.lhs] : []));
      const takes = new Map([...names, ...(meets?.get(open) ?? [])].map((x) => [key(x), x]));
      for (const x of takes.values()) yield* this.instances(sets, new Map([...bound, [open, x]]), rules, meets);
      return;
    }
    const known = [...sets].every(([x, set]) => {
      const b = bound.get(x);
      return b !== undefined && (set === undefined || this.lands(b, fill(set, bound), rules));
    });
    if (known) yield bound;
  }

  /** `Closure[F][{a, …}]`, as the Set is written or as its name is defined. */
  private closure(set: Term): Closure | undefined {
    const id = key(set);
    if (!this.closures.has(id)) this.closures.set(id, this.readClosure(set));
    return this.closures.get(id);
  }

  private readClosure(set: Term): Closure | undefined {
    const [h, args] = spine((set.t === "ref" && this.book.defs.get(set.name)) || set);
    const [step, seeds] = args;
    if (h.t !== "ref" || h.name !== "Closure" || args.length !== 2 || seeds.t !== "set") return undefined;
    const x = this.name("?");
    return { seeds: seeds.items, step, closed: { lhs: this.nf(app(step, ref(x))), set, sets: new Map([[x, set]]) } };
  }

  /** Whether `a IS b` follows: an Eton that the rules reach from `a` is one that they reach from `b`. The two
   * sides grow in turn, an Eton at a time. */
  private meet(a: Term, b: Term, rules: Rule[]): boolean {
    const sides = [this.reach(a, rules), this.reach(b, rules)];
    const reached: Term[][] = [[], []];
    for (let i = 0, ended = 0; ended < 2; i = 1 - i) {
      const { value, done } = sides[i].next();
      ended = done ? ended + 1 : 0;
      if (done) continue;
      if (reached[1 - i].some((x) => this.book.convert.same(value, x) === true)) return true;
      reached[i].push(value);
    }
    return false;
  }

  /** Whether `t ∈ set` follows: an Eton that the rules reach from `t` is known to be in `set`. */
  private lands(t: Term, set: Term, rules: Rule[]): boolean {
    for (const at of this.reach(t, rules)) if (this.isIn(at, set, rules)) return true;
    return false;
  }

  /** Whether `a < b` follows: it computes to `U`, or `a` is known to be in `Numerals`, and `b IS a + Next.j` once
   * `j` takes an Eton known to be in `Numerals`. */
  private less([a, b]: [Term, Term], rules: Rule[]): boolean {
    if (this.book.convert.same(app(ref("<"), a, b), PROSTON) === true) return true;
    const j = this.name("?");
    return this.lands(a, NUMERALS, rules) && this.found(j, NUMERALS, app(ref("IS"), b, above(a, ref(j))), rules);
  }

  /** Whether an `IS` law holds once its name `x` takes some Eton known to be in `set`: an Eton that the rules reach
   * from the side that names `x` is, with that Eton for `x`, one that they reach from the other side, or one that
   * a rule rewrites to that side: a supposed `A IS B` may stand as `B` rewritten to `A` (`rewrite`). The Eton
   * found does not name `x` itself. */
  private found(x: string, set: Term, law: Term, rules: Rule[]): boolean {
    const body = read(law);
    if (!("is" in body)) throw new Error(`the prover finds an Eton for a name of an \`IS\` law only: ${print(law)}`);
    const [other, pattern] = has(body.is[0], ref(x)) ? [body.is[1], body.is[0]] : body.is;
    const sets = new Map([[x, set]]);
    const forms = [...this.reach(pattern, [{ lhs: ref(x), set, sets: new Map() }, ...rules])];
    const fits = (at: Term) =>
      forms.some((s) => {
        const bound = new Map<string, Term>();
        const took = this.match(s, at, sets, bound) && [...bound.values()].every((b) => !has(b, ref(x)));
        return took && this.known(sets, bound, rules);
      });
    for (const at of this.reach(other, rules)) if (fits(at)) return true;
    const end = key(this.nf(other));
    return rules.some((r) => "rhs" in r && r.sets.size === 0 && key(r.rhs) === end && fits(r.lhs));
  }

  /** The Etons that the rules reach from `t`, `REACH` at most, each once: `t`, then each Eton along its first step
   * to the end, then the other steps, the nearest first. */
  private *reach(t: Term, rules: Rule[]): Generator<Term> {
    const todo = [this.nf(t)];
    const keys = new Set(todo.map(key));
    for (let n = 0; n < REACH; n++) {
      const at = todo.shift();
      if (!at) return;
      yield at;
      let first = true;
      for (const next of this.steps(at, rules)) {
        if (keys.has(key(next))) continue;
        keys.add(key(next));
        if (first) todo.unshift(next);
        else todo.push(next);
        first = false;
      }
    }
  }

  /** Each Eton that one rule gives from `t`, at one place of it, normalized. */
  private steps(t: Term, rules: Rule[]): Term[] {
    const places: Term[] = [];
    mapTerm(t, (x) => {
      places.push(x);
      return undefined;
    });
    return places.flatMap((x, place) =>
      this.apply(x, rules).map((out) => {
        let n = 0;
        return this.nf(mapTerm(t, () => (n++ === place ? out : undefined)));
      })
    );
  }

  /** The right side of each rule whose left side is `t`, once each of its names took an Eton of its Set. A turn is
   * taken only toward the smaller text, so two sides that differ by order meet at the smallest one. */
  private apply(t: Term, rules: Rule[]): Term[] {
    return rules.flatMap((r) => {
      const bound = new Map<string, Term>();
      if (!("rhs" in r && this.match(r.lhs, t, r.sets, bound) && this.known(r.sets, bound, rules))) return [];
      const out = this.nf(fill(r.rhs, bound));
      return r.turn && key(out) >= key(t) ? [] : [out];
    });
  }

  /** Whether each name of a rule took an Eton that is known to be in its Set. */
  private known(sets: Names, bound: Map<string, Term>, rules: Rule[], asked: string[] = []): boolean {
    return [...sets].every(([x, set]) => {
      const b = bound.get(x);
      return b !== undefined && (set === undefined || this.isIn(b, fill(set, bound), rules, asked));
    });
  }

  /** Whether `t` is known to be in `set`. A question that rests on itself (`asked`) proves nothing. Under such an open
   * question a `false` may come from that cut alone, so only a `true` is kept there. */
  private isIn(t: Term, set: Term, rules: Rule[], asked: string[] = []): boolean {
    const question = `${key(t)} ∈ ${key(set)}`;
    if (asked.includes(question)) return false;
    let answers = this.answers.get(rules);
    if (!answers) this.answers.set(rules, (answers = new Map()));
    let answer = answers.get(question);
    if (answer === undefined) {
      answer = this.decides(t, set, rules, [...asked, question]);
      if (answer || asked.length === 0) answers.set(question, answer);
    }
    return answer;
  }

  /**
   * Whether `t ∈ set` follows, with that question open (`next`):
   * - `set` is a Closure, and `t` is one of the Etons it starts from.
   * - A rule says so, that of a Closure among them.
   * - `set` is `U`, and `t` is known to be in a Closure: a Closure is a Set (docs/02-sets/020-collections.md), no
   *   Set holds `Z`, and `U` holds every other Eton (docs/02-sets/010-sets.md).
   * - `t ∈ set` computes to `U`.
   */
  private decides(t: Term, set: Term, rules: Rule[], next: string[]): boolean {
    const closure = this.closure(set);
    if (closure?.seeds.some((a) => this.book.convert.same(t, a) === true)) return true;
    const said = [...rules, ...(closure ? [closure.closed] : [])].some((r) => {
      const bound = new Map<string, Term>();
      const fits = "set" in r && this.match(r.lhs, t, r.sets, bound) && key(fill(r.set, bound)) === key(set);
      return fits && this.known(r.sets, bound, rules, next);
    });
    if (said) return true;
    const closures = new Map(rules.flatMap((r) => ("set" in r && this.closure(r.set) ? [[key(r.set), r.set]] : [])));
    if (key(set) === key(PROSTON) && [...closures.values()].some((c) => this.isIn(t, c, rules, next))) return true;
    return this.book.convert.same(app(ref("∈"), set, t), PROSTON) === true;
  }

  /**
   * Whether `t` is the `pattern`, once each name of `sets` takes the Eton it meets, the same one each time.
   * - A name inside a literal of the pattern takes only an Eton that names no Arg bound outside it: that literal
   *   binds none of it.
   * - `?f[x]`, on the Arg `x` of the literal right around it, is any Eton `e` there: `?f` takes `{ x ➔ e }`.
   * - A literal pattern is also a folded Eton `f`, read as `{ x ➔ f[x] }` (η).
   */
  private match(pattern: Term, t: Term, sets: Names, bound: Map<string, Term>, depth = 0): boolean {
    const go = (p: Term, x: Term, d = depth) => this.match(p, x, sets, bound, d);
    const named = (p: Term): p is Term & { t: "ref" } => p.t === "ref" && sets.has(p.name);
    /** The name takes `x`, which stands `d` literals inside the pattern. */
    const take = (name: string, x: Term, d: number): boolean => {
      if (d > 0 && loose(x)) return false;
      const had = bound.get(name);
      if (!had) bound.set(name, x);
      return !had || key(had) === key(x);
    };
    if (named(pattern)) return take(pattern.name, t, depth);
    switch (pattern.t) {
      case "app": {
        const before = new Map(bound);
        if (t.t === "app" && go(pattern.fn, t.fn) && go(pattern.arg, t.arg)) return true;
        bound.clear();
        for (const [name, x] of before) bound.set(name, x);
        const own = depth > 0 && pattern.arg.t === "var" && key(pattern.arg) === key(ARG);
        return own && named(pattern.fn) && take(pattern.fn.name, this.nf(lit1(t)), depth - 1);
      }
      case "tuple":
      case "set":
        return t.t === pattern.t && same(pattern.items, t.items, (p, x) => go(p, x));
      case "lit": {
        const clauses = t.t === "lit" ? t.clauses : this.unfolded(t);
        return same(pattern.clauses, clauses, (c, d) => {
          const terms = c.pat.p !== "is" || d.pat.p !== "is" || go(c.pat.term, d.pat.term);
          return samePat(c.pat, d.pat) && terms && go(c.body, d.body, depth + 1);
        });
      }
      default:
        return t.t === pattern.t && key(pattern) === key(t);
    }
  }

  /** The clauses of a folded Eton `f`, read as `{ x ➔ f[x] }` (η); none when `f[x]` never ends, as for a name that
   * only a law states. */
  private unfolded(f: Term): Clause[] {
    const id = key(f);
    let clauses = this.folded.get(id);
    if (!clauses) {
      try {
        clauses = lit1(this.nf(app(shift(f, 1), ARG))).clauses;
      } catch (e) {
        if (!(e instanceof Divergent)) throw e;
        clauses = [];
      }
      this.folded.set(id, clauses);
    }
    return clauses;
  }

  private nf(t: Term): Term {
    return this.book.convert.nf(t, new Fuel(this.book.convert.limit));
  }

  private name(prefix: "$" | "?"): string {
    return `${prefix}${this.fresh++}`;
  }
}

/** Reads a law into its form, and refuses any other formula. */
function read(t: Term): Law {
  const [h, args] = spine(t);
  const [a, b] = args;
  if (h.t === "ref" && args.length === 2) {
    if (h.name === "IS") return { is: [a, b] };
    if (h.name === "∈") return { in: [b, a] };
    if (h.name === "<") return { less: [a, b] };
    if (h.name === ";" || h.name === "∧") return { and: [a, b] };
    if (h.name === "∨") return { or: either(t) };
    if (h.name === "⟹") return { if: [a, b] };
    if ((h.name === "∀" || h.name === "∃") && b.t === "lit" && b.clauses.length === 1 && b.clauses[0].pat.p === "any") {
      const body = b.clauses[0].body;
      return h.name === "∀" ? { all: a, body } : { some: a, body };
    }
  }
  if (h.t === "ref" && h.name === "!" && args.length === 1) return { not: a };
  throw new Error(
    `the prover reads \`IS\`, \`∈\` and \`<\` laws under \`∀\`, \`∃\`, \`;\`, \`∧\`, \`∨\`, \`!\` and \`⟹\` only: ${print(t)}`
  );
}

/** Each part of `A ∨ B ∨ …`. */
function either(t: Term): Term[] {
  const [h, args] = spine(t);
  return h.t === "ref" && h.name === "∨" && args.length === 2 ? args.flatMap(either) : [t];
}

/** The kind and the two sides of a law that holds no other law. */
function atom(law: Law): { kind: "is" | "in" | "less"; sides: [Term, Term] } | undefined {
  if ("is" in law) return { kind: "is", sides: law.is };
  if ("in" in law) return { kind: "in", sides: law.in };
  if ("less" in law) return { kind: "less", sides: law.less };
  return undefined;
}

/** The two ends of a chain `A IS B ; B IS C ; …`: `A` and its last Eton. None for any other law. */
function chain(t: Term): [Term, Term] | undefined {
  const law = read(t);
  if ("is" in law) return law.is;
  if (!("and" in law)) return undefined;
  const [l, r] = law.and.map(chain);
  return l && r && key(l[1]) === key(r[0]) ? [l[0], r[1]] : undefined;
}

/** Each law among the parts of `A ∧ B ∧ …`, once every one of them is an `IS` or `∈` law. None otherwise. */
function links(t: Term): { kind: "is" | "in"; sides: [Term, Term] }[] | undefined {
  const law = read(t);
  if ("and" in law) {
    const [l, r] = law.and.map(links);
    return l && r ? [...l, ...r] : undefined;
  }
  const one = atom(law);
  return one && one.kind !== "less" ? [{ kind: one.kind, sides: one.sides }] : undefined;
}

/** The sides of each `IS`, `∈` and `<` law among the parts of `A ∧ B ∧ …`. */
function sides(t: Term): Term[] {
  const law = read(t);
  return "and" in law ? law.and.flatMap(sides) : (atom(law)?.sides ?? []);
}

/** The Arg of the literal right around a term. */
const ARG: Term = { t: "var", up: 0 };
/** `{ x ➔ body }`. */
const lit1 = (body: Term): Term & { t: "lit" } => ({ t: "lit", clauses: [{ pat: { p: "any" }, body }] });

/** Whether two lists pair up, item by item. */
function same<T>(a: T[], b: T[], pair: (x: T, y: T) => boolean): boolean {
  return a.length === b.length && a.every((x, i) => pair(x, b[i]));
}

/** Whether a part of `t` is `part`. */
function has(t: Term, part: Term): boolean {
  let found = false;
  mapTerm(t, (x) => {
    found ||= key(x) === key(part);
    return undefined;
  });
  return found;
}

/** Whether `t` names an Arg bound outside it. */
function loose(t: Term): boolean {
  let found = false;
  mapTerm(t, (x, depth) => {
    found ||= x.t === "var" && x.up >= depth;
    return undefined;
  });
  return found;
}

/** `t` with each name of `bound` replaced by its Eton. */
function fill(t: Term, bound: ReadonlyMap<string, Term>): Term {
  return mapTerm(t, (x, depth) => {
    const b = x.t === "ref" ? bound.get(x.name) : undefined;
    return b && shift(b, depth);
  });
}

/**
 * `t` with `f` tried on each subterm, outermost first: what `f` gives replaces the subterm, and on `undefined` its
 * parts are tried. `depth` counts the literals around the subterm.
 */
function mapTerm(t: Term, f: (x: Term, depth: number) => Term | undefined, depth = 0): Term {
  const hit = f(t, depth);
  if (hit) return hit;
  const go = (x: Term, d = depth) => mapTerm(x, f, d);
  switch (t.t) {
    case "app":
      return { t: "app", fn: go(t.fn), arg: go(t.arg) };
    case "tuple":
    case "set":
      return { t: t.t, items: t.items.map((x) => go(x)) };
    case "lit":
      return {
        t: "lit",
        clauses: t.clauses.map((c) => ({
          pat: c.pat.p === "is" ? { p: "is", term: go(c.pat.term) } : c.pat,
          body: go(c.body, depth + 1),
        })),
      };
    default:
      return t;
  }
}
