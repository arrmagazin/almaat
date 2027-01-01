// Proofs over the Converter: a law for every Element of a Set, where conversion alone stays undecided.
// - Law: `A IS B`, under `∀x ∈ S:` and `;`. Any other formula is refused: one that may never end is no step
//   of a proof.
// - Suppose: under `∀x ∈ S:` the law is shown for a fresh name, which stands for any Element of `S`.
// - Reuse: each law of `by` is a rule, so `A` rewrites to `B` wherever an Eton is `A`. A name that `∀x ∈ S:`
//   binds takes any Eton known to be in `S`: a fresh name supposed in it, or one whose `∈ S` computes to `U`.
// - Induction: `Closure[F][{a, …}]` is the least Set that holds each `a` and is closed under `F`
//   (docs/02-sets/020-collections.md). So a law that holds for each `a`, and for `F[k]` once it holds for `k`,
//   holds for every Element. `Numerals` is `Closure[.[Next]][{U}]` (docs/03-numbers/010-numerals.md).
// - `proves` gives `true` only for a law it proved. `false` is "not proved", never "refuted".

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
import type { Term } from "./types";

/** `lhs` rewrites to `rhs`. Each name of `sets` takes any Eton of its Set; with no Set, any Eton at all. */
type Rule = { lhs: Term; rhs: Term; sets: ReadonlyMap<string, Term | undefined> };

/** What a proof rests on: its rules, and the Set of each fresh name it supposed. */
type Given = { rules: Rule[]; names: ReadonlyMap<string, string> };

/** The three forms of a law. */
type Law = { is: [Term, Term] } | { and: [Term, Term] } | { all: Term; body: Term };

/** How many rewrites one side of a law may take. */
const STEPS = 32;
const ref = (name: string): Term => ({ t: "ref", name });

export class Prover {
  /** The keys of the laws proved so far. */
  private readonly proved = new Set<string>();
  /** Counts the fresh names: `$n` is supposed in a Set, `?n` is a name of a rule. The notation reads neither. */
  private fresh = 0;

  constructor(readonly book: Book) {}

  /** Whether `law` follows from the formulas of the book and the laws of `by`: each a law of the book by its name
   * (`"Iterate"`), or the text of a law proved before. */
  proves(law: string, by: string[] = []): boolean {
    const term = this.book.eton(law).term;
    const laws = by.map((b) => this.lawOf(b));
    try {
      const rules = laws.flatMap((l) => this.rulesOf(l));
      if (!this.holds(term, { rules, names: new Map() })) return false;
    } catch (e) {
      if (e instanceof Divergent) return false;
      throw e;
    }
    this.proved.add(key(term));
    return true;
  }

  /** The law a `by` entry names: `"N" :: law` of the book, said of `N` itself, or a law proved before. */
  private lawOf(by: string): Term {
    const def = this.book.defs.get(by);
    if (!def) {
      const term = this.book.eton(by).term;
      if (!this.proved.has(key(term))) throw new Error(`not proved yet: ${by}`);
      return term;
    }
    const [h, [lit]] = spine(def);
    if (h.t === "ref" && h.name === "::" && lit?.t === "lit") return subst(lit.clauses[0].body, ref(by));
    throw new Error(`"${by}" is no law of the book: it is defined with \`:=\`, or it takes args`);
  }

  /** The rules of a law: one per `IS`, with a fresh name for each `∀` around it. */
  private rulesOf(t: Term, sets: Rule["sets"] = new Map()): Rule[] {
    const law = read(t);
    if ("and" in law) return law.and.flatMap((x) => this.rulesOf(x, sets));
    if ("all" in law) {
      const x = this.name("?");
      return this.rulesOf(subst(law.body, ref(x)), new Map([...sets, [x, law.all]]));
    }
    const [lhs, rhs] = law.is.map((x) => this.nf(x));
    if (lhs.t !== "lit") return rule(lhs, rhs, sets);
    // Two literals that are the same give the same response to each Arg.
    const x = this.name("?");
    const at = (f: Term) => this.nf(app(f, ref(x)));
    return [...rule(lhs, rhs, sets), ...rule(at(lhs), at(rhs), new Map([...sets, [x, undefined]]))];
  }

  /** Whether a law holds, given the rules and the fresh names so far. */
  private holds(t: Term, given: Given): boolean {
    const law = read(t);
    if ("is" in law) return this.meet(law.is[0], law.is[1], given);
    if ("and" in law) return law.and.every((x) => this.holds(x, given));
    const at = (x: Term) => subst(law.body, x);
    const suppose = (name: string): Given => ({ ...given, names: new Map([...given.names, [name, key(law.all)]]) });
    const any = this.name("$");
    if (this.holds(at(ref(any)), suppose(any))) return true;
    const closure = this.closure(law.all);
    if (!closure) return false;
    const k = this.name("$");
    const step = { ...suppose(k), rules: [...this.rulesOf(at(ref(k))), ...given.rules] };
    return closure.seeds.every((a) => this.holds(at(a), given)) && this.holds(at(app(closure.step, ref(k))), step);
  }

  /** `Closure[F][{a, …}]`, as the Set is written or as its name is defined: the step `F` and the seeds. */
  private closure(set: Term): { step: Term; seeds: Term[] } | undefined {
    const [h, args] = spine((set.t === "ref" && this.book.defs.get(set.name)) || set);
    const [step, seeds] = args;
    const is = h.t === "ref" && h.name === "Closure" && args.length === 2 && seeds.t === "set";
    return is ? { step, seeds: seeds.items } : undefined;
  }

  /** Whether `a IS b` follows: the two sides are rewritten a step at a time, in turn, until they are the same. */
  private meet(a: Term, b: Term, given: Given): boolean {
    const sides = [this.nf(a), this.nf(b)];
    const same = () => this.book.convert.same(sides[0], sides[1]) === true;
    if (same()) return true;
    for (let n = 0; n < STEPS; n++) {
      let moved = false;
      for (const i of [0, 1]) {
        const next = this.step(sides[i], given);
        if (!next) continue;
        sides[i] = next;
        moved = true;
        if (same()) return true;
      }
      if (!moved) return false;
    }
    return false;
  }

  /** One rule applied at the outermost place that takes one, then normalized; `undefined` when none fits. */
  private step(t: Term, given: Given): Term | undefined {
    let done = false;
    const next = mapTerm(t, (x) => {
      if (done) return x;
      const y = this.apply(x, given);
      done = y !== undefined;
      return y;
    });
    return done ? this.nf(next) : undefined;
  }

  /** The right side of the first rule whose left side is `t`, once each of its names took an Eton of its Set. */
  private apply(t: Term, given: Given): Term | undefined {
    for (const { lhs, rhs, sets } of given.rules) {
      const bound = new Map<string, Term>();
      if (!match(lhs, t, sets, bound)) continue;
      const known = [...sets].every(([x, set]) => {
        const b = bound.get(x);
        return b !== undefined && (set === undefined || this.isIn(b, fill(set, bound), given));
      });
      if (known) return fill(rhs, bound);
    }
    return undefined;
  }

  /** Whether `t` is known to be in `set`: a fresh name supposed in it, or an Eton whose `∈` computes to `U`. */
  private isIn(t: Term, set: Term, given: Given): boolean {
    if (t.t === "ref" && given.names.get(t.name) === key(set)) return true;
    return this.book.convert.same(app(ref("∈"), set, t), ref("U")) === true;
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
    if (h.name === ";") return { and: [a, b] };
    if (h.name === "∀" && b.t === "lit" && b.clauses.length === 1 && b.clauses[0].pat.p === "any")
      return { all: a, body: b.clauses[0].body };
  }
  throw new Error(`the prover reads \`IS\` laws under \`∀\` and \`;\` only: ${print(t)}`);
}

/** The rule `lhs` to `rhs`; none when both are one text, which conversion settles. */
function rule(lhs: Term, rhs: Term, sets: Rule["sets"]): Rule[] {
  return key(lhs) === key(rhs) ? [] : [{ lhs, rhs, sets }];
}

/**
 * Whether `t` is the `pattern`, once each name of `sets` takes the Eton it meets, the same one each time. A name
 * inside a literal of the pattern takes only an Eton that names no Arg bound outside it: that literal binds none of it.
 */
function match(pattern: Term, t: Term, sets: Rule["sets"], bound: Map<string, Term>, depth = 0): boolean {
  if (pattern.t === "ref" && sets.has(pattern.name)) {
    if (depth > 0 && loose(t)) return false;
    const had = bound.get(pattern.name);
    if (!had) bound.set(pattern.name, t);
    return !had || key(had) === key(t);
  }
  const go = (p: Term, x: Term, d = depth) => match(p, x, sets, bound, d);
  switch (pattern.t) {
    case "app":
      return t.t === "app" && go(pattern.fn, t.fn) && go(pattern.arg, t.arg);
    case "tuple":
    case "set":
      return t.t === pattern.t && same(pattern.items, t.items, (p, x) => go(p, x));
    case "lit":
      return (
        t.t === "lit" &&
        same(pattern.clauses, t.clauses, (c, d) => {
          const terms = c.pat.p !== "is" || d.pat.p !== "is" || go(c.pat.term, d.pat.term);
          return samePat(c.pat, d.pat) && terms && go(c.body, d.body, depth + 1);
        })
      );
    default:
      return key(pattern) === key(t);
  }
}

/** Whether two lists pair up, item by item. */
function same<T>(a: T[], b: T[], pair: (x: T, y: T) => boolean): boolean {
  return a.length === b.length && a.every((x, i) => pair(x, b[i]));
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
