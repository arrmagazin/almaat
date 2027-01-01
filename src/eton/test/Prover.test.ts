import { describe, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { Book } from "../Book";
import { Prover } from "../Prover";

const DOCS = `${import.meta.dir}/../../../docs`;
const ALL = readdirSync(DOCS, { recursive: true }).flatMap((f) => (String(f).endsWith(".md") ? [`${DOCS}/${f}`] : []));
const book = Book.fromPages(ALL);

/** `Next` composed `n` times is the `Number` `n`. */
const POWER = "∀n ∈ Numerals: Next^n IS n";
/** A `Number` passes `Next` through. */
const PASS = "∀m ∈ Numerals: m.Next IS Next.m";
/** Two `Numbers` compose in either order. */
const TURN = "∀j, m ∈ Numerals: j.m IS m.j";
/** `Add` commutes. */
const ADD = "∀j, m ∈ Numerals: j + m IS m + j";

/** Two `Numbers` compose into a `Number`. */
const INSIDE = "∀a, b ∈ Numerals: a.b ∈ Numerals";
/** `Add` is associative. */
const ASSOC = "∀a, b, c ∈ Numerals: (a + b) + c IS a + (b + c)";

/** `Proston` composed with itself any number of times is `Proston`. */
const ONE = "∀n ∈ Numerals: U^n IS U";
/** An `Iterate` of a `Number` by a `Number` is a `Number`. */
const POWERS = "∀k, n ∈ Numerals: k^n ∈ Numerals";
/** An `Iterate` of a `Successor` splits into the `Number` and the `Iterate` below. */
const SPLIT = "∀k, n ∈ Numerals: (Next.k)^n IS n.(k^n)";
/** Two `Numbers` iterate each other into one `Number`. */
const GRID = "∀a, b ∈ Numerals: a^b IS b^a";
/** `Times` commutes. */
const TIMES = "∀a, b ∈ Numerals: a × b IS b × a";

/** An `Iterate` by a `Composition` of two `Numbers` is the `Composition` of the two `Iterates`. */
const PARTS = "∀a, m, n ∈ Numerals: a^(m.n) IS a^m.a^n";
/** An `Iterate` of an `Iterate` is one `Iterate`. */
const NEST = "∀a, b, c ∈ Numerals: (a^b)^c IS a^(b^c)";
/** `Times` distributes over `Add`. */
const SPREAD = "∀a, b, c ∈ Numerals: a × (b + c) IS (a × b) + (a × c)";
/** `Times` is associative. */
const GROUP = "∀a, b, c ∈ Numerals: (a × b) × c IS a × (b × c)";

/** A prover that has proved each law of `steps`, in order. */
function proverWith(...steps: [law: string, by: string[]][]): Prover {
  const p = new Prover(book);
  for (const [law, by] of steps) expect([law, p.proves(law, by)]).toEqual([law, true]);
  return p;
}

describe("Prover: a law for every `Number`, past what conversion settles (01-eton/others.md)", () => {
  test("suppose: a fresh name stands for any `Number`, and conversion settles the law", () => {
    const p = new Prover(book);
    expect(p.proves("∀k ∈ Numerals: k + 0 IS 0 + k")).toBe(true);
    expect(p.proves("∀G, H, K ∈ U: (G.H).K IS G.(H.K)")).toBe(true);
    expect(p.proves("∀k ∈ Numerals: k + 0 IS k")).toBe(false);
    expect(p.proves("∀G, H ∈ U: G.H IS H.G")).toBe(false);
  });

  test("induction over `Numerals`, with the `Iterate` law of the book as a step", () => {
    expect(new Prover(book).proves(POWER, ["Iterate"])).toBe(true);
  });

  test("not proved: a false law, and a true one without the law its step needs", () => {
    const p = new Prover(book);
    expect(p.proves("∀n ∈ Numerals: Next^n IS Next.n", ["Iterate"])).toBe(false);
    expect(p.proves(POWER)).toBe(false);
  });

  test("reuse: a proved law is a step of the next proof", () => {
    const p = proverWith([POWER, ["Iterate"]]);
    expect(p.proves("∀k ∈ Numerals: k + 0 IS k", [POWER])).toBe(true);
    expect(p.proves("∀k ∈ Numerals: 0 + k IS k", [POWER])).toBe(true);
    expect(p.proves("∀k, j ∈ Numerals: k + 0 IS j", [POWER])).toBe(false);
  });

  test("a law that conversion settles is no rule, so it stands in the way of none", () => {
    const settled = "∀k ∈ Numerals: k + 0 IS 0 + k";
    const p = proverWith([POWER, ["Iterate"]], [settled, []]);
    expect(p.proves("∀k ∈ Numerals: k + 0 IS k", [settled, POWER])).toBe(true);
  });

  test("a rule that gives an `Eton` back leads nowhere, so the next rule takes its place", () => {
    const p = proverWith([POWER, ["Iterate"]], [PASS, []]);
    expect(p.proves("∀n ∈ Numerals: Next.Next.Next^n IS Next.Next.n", [PASS, POWER])).toBe(true);
    expect(p.proves("∀n ∈ Numerals: Next.Next.Next^n IS Next.n", [PASS, POWER])).toBe(false);
  });

  test("a law over `Numerals` rewrites only what is known to be a `Number`", () => {
    const p = proverWith([POWER, ["Iterate"]]);
    expect(p.proves("Next^q IS q", [POWER])).toBe(false);
    expect(p.proves("∀q ∈ U: Next^q IS q", [POWER])).toBe(false);
  });

  test("`Add` commutes for every pair of `Numbers` (03-numbers/010-numerals.md)", () => {
    const p = proverWith([POWER, ["Iterate"]], [PASS, []], [TURN, [PASS]]);
    expect(p.proves(ADD, [POWER, TURN])).toBe(true);
    expect(p.proves(ADD, [POWER])).toBe(false);
    expect(p.proves("∀j, m ∈ Numerals: j + m IS m", [POWER, TURN])).toBe(false);
  });

  test("`Next` is known to be a `Number`, so a law for every `Number` holds at `Next` too", () => {
    const p = new Prover(book);
    expect(p.proves(TURN)).toBe(true);
    expect(p.proves("∀j ∈ Numerals: ∀m ∈ U: j.m IS m.j")).toBe(false);
  });

  test("a name of a rule inside a literal takes no Arg that the literal binds", () => {
    const small = new Book([
      '"U" := { x ➔ x }',
      '"Z" := { * ➔ Z }',
      '"⊤" := { * ➔ U }',
      '"#" := { Z ➔ Z | * ➔ U }',
      '"∈" := <S> { x ➔ #[S[x]] }',
      '"Peel" :: ∀a ∈ ⊤: Peel[{ y ➔ a }] IS a',
    ]);
    expect(small.failed).toEqual([]);
    const p = new Prover(small);
    expect(p.proves("Peel[{ y ➔ Z }] IS Z", ["Peel"])).toBe(true);
    expect(p.proves("{ z ➔ Peel[{ y ➔ y }] } IS { z ➔ z }", ["Peel"])).toBe(false);
  });

  test("known to be in a `Closure`: what it starts from, the step of a known one, and what a rule says", () => {
    const p = new Prover(book);
    expect(p.proves("U ∈ Numerals")).toBe(true);
    expect(p.proves("Next ∈ Numerals")).toBe(true);
    expect(p.proves("∀k ∈ Numerals: Next.k ∈ Numerals")).toBe(true);
    expect(p.proves("Next ∈ U")).toBe(true);
    expect(p.proves("3 ∈ Numerals")).toBe(true);
    expect(p.proves("12 ∈ Numerals")).toBe(true);
    expect(p.proves("⊤ ∈ Numerals")).toBe(false);
    expect(p.proves("{ x ➔ Next[⊤[x]] } ∈ Numerals")).toBe(false);
    expect(p.proves("∀q ∈ U: q ∈ Numerals")).toBe(false);
    expect(p.proves("∀k ∈ Numerals: k ∈ {U}")).toBe(false);
  });

  test("a membership law, by induction: two `Numbers` compose into a `Number`", () => {
    const p = new Prover(book);
    expect(p.proves(INSIDE)).toBe(true);
    expect(p.proves("∀a, b ∈ Numerals: a.b ∈ {U}")).toBe(false);
    expect(p.proves("∀a ∈ Numerals: ∀b ∈ U: a.b ∈ Numerals")).toBe(false);
  });

  test("a membership that rests on itself proves nothing, and ends", () => {
    const p = proverWith([INSIDE, []]);
    expect(p.proves("Next ∈ Numerals", [INSIDE])).toBe(true);
    expect(p.proves("⊤ ∈ Numerals", [INSIDE])).toBe(false);
  });

  test("`Add` is associative, once a sum of two `Numbers` is known to be a `Number`", () => {
    const p = proverWith([POWER, ["Iterate"]], [INSIDE, []]);
    expect(p.proves("∀a, b ∈ Numerals: a + b ∈ Numerals", [POWER, INSIDE])).toBe(true);
    expect(p.proves(ASSOC, [POWER, INSIDE])).toBe(true);
    expect(p.proves(ASSOC, [POWER])).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: (a + b) + c IS a + b", [POWER, INSIDE])).toBe(false);
  });

  test("an `Element` of a `Closure` is in `U`, as no `Set` holds `Z` (02-sets/010-sets.md)", () => {
    const p = new Prover(book);
    expect(p.proves("∀n ∈ Numerals: n ∈ U")).toBe(true);
    expect(p.proves("∀n ∈ Numerals: Next.n ∈ U")).toBe(true);
    expect(p.proves("Z ∈ U")).toBe(false);
    expect(p.proves("∀G ∈ ⊤: G ∈ U")).toBe(false);
    expect(p.proves("∀n ∈ Numerals: n ∈ {U}")).toBe(false);
  });

  test("a law that only turns its names around is a step toward the smaller text, so it ends", () => {
    const p = proverWith([POWER, ["Iterate"]], [PASS, []], [TURN, []]);
    expect(p.proves("∀n ∈ Numerals: n + 1 IS Next.n", [POWER, TURN])).toBe(true);
    expect(p.proves("∀n ∈ Numerals: n + 12 IS 12 + n", [POWER, TURN])).toBe(true);
    expect(p.proves("∀n ∈ Numerals: n + 1 IS Next.n", [POWER, PASS, TURN])).toBe(true);
    expect(p.proves("∀n ∈ Numerals: n + 1 IS n", [POWER, PASS, TURN])).toBe(false);
  });

  test("`Times` commutes for every pair of `Numbers` (03-numbers/010-numerals.md)", () => {
    const p = proverWith(
      [TURN, []],
      [INSIDE, []],
      [ONE, ["Iterate"]],
      [POWERS, ["Iterate", INSIDE]],
      [SPLIT, ["Iterate", TURN]],
      [GRID, ["Iterate", SPLIT]]
    );
    expect(p.proves(TIMES, [GRID])).toBe(true);
    expect(p.proves("∀a, b ∈ Numerals: a × b ∈ Numerals", [POWERS])).toBe(true);
    expect(p.proves(TIMES)).toBe(false);
    expect(p.proves(SPLIT, ["Iterate"])).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a × b IS a", [GRID])).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a^b IS a.b", ["Iterate", SPLIT])).toBe(false);
    expect(p.proves("∀a ∈ Numerals: ∀b ∈ U: a × b IS b × a", [GRID])).toBe(false);
  });

  test("each rule is tried at each place, so no law of `by` stands in the way of another", () => {
    const p = proverWith([POWER, ["Iterate"]], [TURN, []], [SPLIT, ["Iterate", TURN]]);
    expect(p.proves("∀n ∈ Numerals: n + 1 IS Next.n", [SPLIT, POWER, TURN])).toBe(true);
    expect(p.proves("∀n ∈ Numerals: n + 1 IS n", [SPLIT, POWER, TURN])).toBe(false);
  });

  test("a long proof: each `Eton` is followed along its first step, and the other steps wait", () => {
    const p = proverWith([POWER, ["Iterate"]], [TURN, []], [INSIDE, []], [POWERS, ["Iterate", INSIDE]]);
    const by = [POWER, POWERS, "Iterate", TURN, INSIDE];
    expect(p.proves("∀a, b, c ∈ Numerals: (a + b) × c IS (a × c) + (b × c)", by)).toBe(true);
    expect(p.proves("∀a, b, c ∈ Numerals: (a + b) × c IS (a × c) + b", by)).toBe(false);
  });

  test("a law that would only grow an `Eton` rewrites the other way (`n IS Next^n`)", () => {
    const grow = "∀n ∈ Numerals: n IS Next^n";
    const p = proverWith([grow, ["Iterate"]]);
    expect(p.proves("∀k ∈ Numerals: k + 0 IS k", [grow])).toBe(true);
    expect(p.proves("∀k ∈ Numerals: Next^k ∈ Numerals", [grow])).toBe(true);
    expect(p.proves("∀k ∈ Numerals: Next^k ∈ Numerals")).toBe(false);
    expect(p.proves("∀k ∈ Numerals: k IS Next.k", [grow])).toBe(false);
  });

  test("a law that grows an `Eton` at each step is cut off, so the search ends", () => {
    const small = new Book([
      '"U" := { x ➔ x }',
      '"Z" := { * ➔ Z }',
      '"⊤" := { * ➔ U }',
      '"#" := { Z ➔ Z | * ➔ U }',
      '"∈" := <S> { x ➔ #[S[x]] }',
      '"Grow" :: ∀a ∈ ⊤: Grow[{ y ➔ a }] IS Grow[{ y ➔ { z ➔ a } }]',
    ]);
    expect(small.failed).toEqual([]);
    const p = new Prover(small);
    expect(p.proves("Grow[{ y ➔ Z }] IS Grow[{ y ➔ { z ➔ { w ➔ Z } } }]", ["Grow"])).toBe(true);
    expect(p.proves("Grow[{ y ➔ Z }] IS Z", ["Grow"])).toBe(false);
  });

  test("a turn is a step toward the smaller text only, so a turning law among six leaves room for the proof", () => {
    const p = proverWith(
      [POWER, ["Iterate"]],
      [TURN, []],
      [INSIDE, []],
      [POWERS, ["Iterate", INSIDE]],
      [SPLIT, ["Iterate", TURN]]
    );
    expect(p.proves(SPREAD, [POWER, POWERS, "Iterate", TURN, INSIDE, SPLIT])).toBe(true);
  });

  test("the two sides meet at any `Eton` that either has reached, not only at the newest one", () => {
    const p = proverWith([TURN, []], [INSIDE, []], [POWERS, ["Iterate", INSIDE]]);
    expect(p.proves(SPLIT, ["Iterate", TURN, INSIDE, POWERS])).toBe(true);
    expect(p.proves("∀k, n ∈ Numerals: (Next.k)^n IS k^n", ["Iterate", TURN, INSIDE, POWERS])).toBe(false);
  });

  test("a `no` found while another question is open is asked again, as the open one may have hidden the way", () => {
    const chain = "Closure[.[Next]][{U}]";
    const into = `∀x ∈ Numerals: x ∈ ${chain}`;
    const back = `∀x ∈ ${chain}: x ∈ Numerals`;
    const p = proverWith([into, []], [back, []]);
    expect(p.proves(`Number ∈ Numerals ; Number ∈ ${chain}`, [back, into, "Number"])).toBe(true);
    expect(p.proves(`Number ∈ Numerals ; Number ∈ ${chain}`, [back, into])).toBe(false);
    expect(p.proves(`⊤ ∈ Numerals ; ⊤ ∈ ${chain}`, [back, into, "Number"])).toBe(false);
  });

  test("an answer holds for the laws it was found with, so another `by` asks again", () => {
    const p = new Prover(book);
    expect(p.proves("Number ∈ Numerals")).toBe(false);
    expect(p.proves("Number ∈ Numerals", ["Number"])).toBe(true);
    const q = new Prover(book);
    expect(q.proves("Number ∈ Numerals", ["Number"])).toBe(true);
    expect(q.proves("Number ∈ Numerals")).toBe(false);
  });

  test("`Times` distributes over `Add`, and is associative (03-numbers/010-numerals.md)", () => {
    const p = proverWith(
      [POWER, ["Iterate"]],
      [INSIDE, []],
      [POWERS, ["Iterate", INSIDE]],
      [PARTS, ["Iterate", INSIDE]],
      [NEST, ["Iterate", PARTS, POWERS]]
    );
    expect(p.proves(SPREAD, [POWER, PARTS, POWERS])).toBe(true);
    expect(p.proves(GROUP, [POWER, NEST, POWERS])).toBe(true);
    expect(p.proves(PARTS, ["Iterate"])).toBe(false);
    expect(p.proves(NEST, ["Iterate", POWERS])).toBe(false);
    expect(p.proves(SPREAD, [POWER, POWERS])).toBe(false);
    expect(p.proves(GROUP, [POWER, POWERS])).toBe(false);
    expect(p.proves("∀a, m, n ∈ Numerals: a^(m.n) IS a^m.a", ["Iterate", INSIDE])).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: (a^b)^c IS a^(b.c)", ["Iterate", PARTS, POWERS])).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: a × (b + c) IS (a × b) + c", [POWER, PARTS, POWERS])).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: (a × b) × c IS a × b", [POWER, NEST, POWERS])).toBe(false);
  });

  test("guard: only an `IS` or `∈` law, under `∀` and `;`, is read", () => {
    const p = new Prover(book);
    expect(() => p.proves("∀n ∈ Numerals: n < Next.n")).toThrow("reads `IS` and `∈` laws");
    expect(() => p.proves("![U]")).toThrow("reads `IS` and `∈` laws");
    expect(p.proves("U IS U ; Next^0 IS U")).toBe(true);
    expect(p.proves("U IS U ; U IS Z")).toBe(false);
  });

  test("`by` names a law of the book, or a law proved before; anything else is refused", () => {
    const p = new Prover(book);
    expect(() => p.proves(POWER, ["+"])).toThrow('"+" is no law');
    expect(() => p.proves(POWER, ["Next"])).toThrow("reads `IS` and `∈` laws");
    expect(() => p.proves(ADD, [TURN])).toThrow("not proved");
    expect(p.proves("∀n ∈ Numerals: Next^n IS Next.n", ["Iterate"])).toBe(false);
    expect(() => p.proves(ADD, ["∀n ∈ Numerals: Next^n IS Next.n"])).toThrow("not proved");
  });
});
