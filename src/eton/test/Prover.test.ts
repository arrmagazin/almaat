import { describe, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { Book } from "../Book";
import { Parser } from "../Parser";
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
/** A `Number` is less than its `Successor`. */
const ABOVE = "∀a ∈ Numerals: a < Next.a";
/** `LessThan` is transitive. */
const CHAIN = "∀a, b, c ∈ Numerals: (a < b ∧ b < c) ⟹ a < c";

/** `Add` cancels on the left. */
const CANCEL = "∀a ∈ Numerals: ∀b, c ∈ Numerals: a + b IS a + c ⟹ b IS c";
/** No `Number` is less than itself. */
const STRICT = "∀a ∈ Numerals: ![a < a]";
/** No `Number` is its own `Successor`. */
const MOVES = "∀n ∈ Numerals: ![Next.n IS n]";
/** Two `Numbers` are never each less than the other. */
const ONEWAY = "∀a, b ∈ Numerals: ![a < b ∧ b < a]";
/** Of two `Numbers`, one is less than the other, or they are the same. */
const COMPARES = "∀a, b ∈ Numerals: a < b ∨ a IS b ∨ b < a";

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

/** A law and the steps of its Proof, as terms: `∀a ∈ S: law ∵ step ∵ step`. */
function proofOf(text: string) {
  const def = Parser.def(`"Law" :: ${text}`);
  if (def.kind !== "law") throw new Error("no law");
  return book.proof(def);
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

  test("guard: only an `IS`, `∈` or `<` law, under `∀`, `∃`, `;`, `∧`, `∨`, `!` and `⟹`, is read", () => {
    const p = new Prover(book);
    expect(() => p.proves("∀a, b ∈ Numerals: a ∣ b")).toThrow("the prover reads");
    expect(() => p.proves("![U]")).toThrow("the prover reads");
    expect(() => p.proves("∀a ∈ Numerals: ∃b ∈ Numerals: a < b")).toThrow("for a name of an `IS` law only");
    expect(p.proves("U IS U ; Next^0 IS U")).toBe(true);
    expect(p.proves("U IS U ; U IS Z")).toBe(false);
    expect(p.proves("U IS U ∧ Next^0 IS U")).toBe(true);
    expect(p.proves("U IS U ∧ U IS Z")).toBe(false);
  });

  test("`by` names a law of the book, or a law proved before; anything else is refused", () => {
    const p = new Prover(book);
    expect(() => p.proves(POWER, ["+"])).toThrow('"+" is no law');
    expect(() => p.proves(POWER, ["Next"])).toThrow("the prover reads");
    expect(() => p.proves(ADD, [TURN])).toThrow("not proved");
    expect(p.proves("∀n ∈ Numerals: Next^n IS Next.n", ["Iterate"])).toBe(false);
    expect(() => p.proves(ADD, ["∀n ∈ Numerals: Next^n IS Next.n"])).toThrow("not proved");
  });

  test("`follows` takes no induction of its own, so a step names the law that gives each link", () => {
    const p = new Prover(book);
    expect(p.proves(TURN)).toBe(true);
    expect(p.follows(TURN)).toBe(false);
    expect(p.follows(TURN, ["NumbersCommute"])).toBe(true);
    expect(p.follows("∀G, H, K ∈ U: (G.H).K IS G.(H.K)")).toBe(true);
    expect(p.follows(POWER, ["Iterate"])).toBe(false);
    expect(p.proves(POWER, ["Iterate"])).toBe(true);
  });

  test("a law is given as its text or as its term: a step of a Proof is a term (`Book.proof`)", () => {
    const { law, steps } = proofOf(`${ADD} ∵ j + m IS j.m ∵ j.m IS m.j`);
    const p = new Prover(book);
    expect(() => p.proves(law, steps)).toThrow("not proved yet: ∀x, y ∈ Numerals: x + y IS x.y");
    expect(p.proves(steps[0], ["NextIterate"])).toBe(true);
    expect(p.proves(steps[1], ["NumbersCommute"])).toBe(true);
    expect(p.proves(law, steps)).toBe(true);
    expect(new Prover(book).proves(law)).toBe(false);
  });
});

describe("Prover: the order of `Numbers`, and a law under a premise (03-numbers/010-numerals.md)", () => {
  /** The laws that a false law below may reuse, so that it fails for no missing one. */
  const ALL_BY = [POWER, PASS, TURN, INSIDE];
  const prover = () => proverWith([POWER, ["Iterate"]], [PASS, []], [TURN, [PASS]], [INSIDE, []]);

  test("`a < b` is read as `b IS a + Next.j`: an `Eton` is found for `j`", () => {
    const p = prover();
    expect(p.proves("∀a, b ∈ Numerals: a < a + Next.b")).toBe(true);
    expect(p.proves(ABOVE, [POWER, PASS])).toBe(true);
    expect(p.proves("∀a ∈ Numerals: U < Next.a", [POWER])).toBe(true);
    expect(p.proves("∀a ∈ Numerals: a < a", ALL_BY)).toBe(false);
    expect(p.proves("∀a ∈ Numerals: Next.a < a", ALL_BY)).toBe(false);
    expect(p.proves("∀a ∈ Numerals: a < U", ALL_BY)).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a < b", ALL_BY)).toBe(false);
  });

  test("the `Eton` found for `j` is known to be a `Number`", () => {
    const p = prover();
    expect(p.proves("∀a, b ∈ Numerals: a < a.Next.b", [POWER])).toBe(true);
    expect(p.proves("∀a ∈ Numerals: ∀f ∈ U: a < a.Next.f", ALL_BY)).toBe(false);
  });

  test("`a` is known to be a `Number` too: else `a + Next.j` may be `Z`, which is in no `Set`", () => {
    const p = prover();
    expect(p.proves("∀a, b ∈ Numerals: a < a + Next.b")).toBe(true);
    expect(p.proves("∀f ∈ U: ∀b ∈ Numerals: f < f + Next.b", ALL_BY)).toBe(false);
  });

  test("a `<` law that conversion settles holds with no law to reuse", () => {
    const p = prover();
    expect(p.proves("3 < 5")).toBe(true);
    expect(p.proves("5 < 3", ALL_BY)).toBe(false);
    expect(p.proves("3 < 3", ALL_BY)).toBe(false);
  });

  test("`P ⟹ Q`: `Q` is shown with `P` as a rule", () => {
    const p = prover();
    expect(p.proves("∀a, b ∈ Numerals: a IS b ⟹ Next.a IS Next.b")).toBe(true);
    expect(p.proves("∀a, b ∈ Numerals: Next.a IS Next.b", ALL_BY)).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a IS b ⟹ a IS Next.b", ALL_BY)).toBe(false);
  });

  test("`LessThan` is transitive: each premise names its `Number`, and their sum is found", () => {
    const p = prover();
    expect(p.proves(CHAIN, [POWER, INSIDE])).toBe(true);
    expect(p.proves("∀a, b, c ∈ Numerals: a < b ⟹ b < c ⟹ a < c", [POWER, INSIDE])).toBe(true);
    expect(p.proves(CHAIN, [POWER])).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: (a < b ∧ c < b) ⟹ a < c", ALL_BY)).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: a < b ⟹ a < c", ALL_BY)).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a < b ⟹ a IS b", ALL_BY)).toBe(false);
  });

  test("by induction: what the law says of a `Number` is a rule for its `Successor`, with a `Number` of its own", () => {
    const p = prover();
    expect(p.proves(ABOVE, [POWER])).toBe(true);
    expect(p.proves(ABOVE)).toBe(false);
  });

  test("`Add` and `Times` keep the order (03-numbers/010-numerals.md)", () => {
    const p = prover();
    expect(p.proves("∀a, b, c ∈ Numerals: a < b ⟹ a + c < b + c", [POWER, TURN, INSIDE])).toBe(true);
    expect(p.proves("∀a, b, c ∈ Numerals: a < b ⟹ a + c < b", ALL_BY)).toBe(false);
    for (const law of [POWERS, PARTS]) expect(p.proves(law, ["Iterate", INSIDE])).toBe(true);
    const KEEPS = "∀a, b, c ∈ Numerals: a < b ⟹ Next.c × a < Next.c × b";
    expect(p.proves(KEEPS, [POWER, PARTS, POWERS, INSIDE])).toBe(true);
    expect(p.proves(KEEPS, [POWER, POWERS, INSIDE])).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: a < b ⟹ c × a < c × b", [POWER, PARTS, POWERS, INSIDE])).toBe(false);
  });

  test("a law under `⟹`, or a `<` law under `∀`, is a step: a law follows through it once each `P` holds", () => {
    const p = prover();
    expect(p.proves(CHAIN, [POWER, INSIDE])).toBe(true);
    expect(p.proves(ABOVE, [POWER, PASS])).toBe(true);
    const LATER = "∀a, b ∈ Numerals: a < b ⟹ a < Next.b";
    expect(p.proves(LATER, [CHAIN, ABOVE])).toBe(true);
    expect(p.proves(LATER, [CHAIN])).toBe(false);
    expect(p.proves(LATER, [ABOVE])).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a < Next.b", [CHAIN, ABOVE])).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a < b ⟹ b < a", [CHAIN, ABOVE, POWER, INSIDE])).toBe(false);
    expect(p.proves("∀a ∈ Numerals: a IS Next.a", [ABOVE])).toBe(false);
    const each = "∀f ∈ U: (∀n ∈ Numerals: n < f[n]) ⟹ (∀m ∈ Numerals: f[Next.m] IS Next.f[m])";
    expect(p.proves(each, ALL_BY)).toBe(false);
    expect(p.proves("∀a ∈ Numerals: (a IS Next.a ⟹ a IS U) ⟹ a IS U", ALL_BY)).toBe(false);
  });

  test("a step that ends in a chain `A IS B ; B IS C` ends in `A IS C` too", () => {
    /** Whether `PARTS` follows from a step for `U`, and a step from `k` to `Next.k` that ends in `end`. */
    const shown = (end: string) => {
      const from = `∵ a^(U.n) IS a^n IS a^U.a^n ∵ ∀k ∈ Numerals: a^(k.n) IS a^k.a^n ⟹ ${end}`;
      const { law, steps } = proofOf(`${PARTS} ${from}`);
      const p = new Prover(book);
      for (const step of steps) expect(p.follows(step, ["Iterate", "NumbersCompose"])).toBe(true);
      return p.proves(law, steps);
    };
    expect(shown("a^((Next.k).n) IS a.a^(k.n) IS a.a^k.a^n IS a^(Next.k).a^n")).toBe(true);
    expect(shown("a^((Next.k).n) IS a.a^(k.n) ∧ a.a^k.a^n IS a^(Next.k).a^n")).toBe(false);
  });

  test("onward: a step `P ⟹ Q` gives `Q` once `P` is supposed, so a `<` law follows from a step that ends in `IS`", () => {
    const SUM = "∀j, k ∈ Numerals: (b IS a + Next.j ∧ c IS b + Next.k) ⟹ c IS a + Next.(j.Next.k)";
    const NUMBER = "∀j, k ∈ Numerals: j.Next.k ∈ Numerals";
    const { law, steps } = proofOf(`${CHAIN} ∵ ${SUM} ∵ ${NUMBER}`);
    const p = new Prover(book);
    for (const step of steps) expect(p.follows(step, ["NextIterate", "NumbersCompose"])).toBe(true);
    expect(p.proves(law, steps)).toBe(true);
    expect(p.proves(law, steps.slice(0, 1))).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: a < c", steps)).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: (a < b ∧ c < b) ⟹ a < c", steps)).toBe(false);
  });

  test("onward: a supposed `∈` law is a `P` too, and each part of `Q` is a rule", () => {
    const NEXT = "∀j ∈ Numerals: k^j ∈ Numerals ⟹ k^(Next.j) IS k.k^j ∧ k.k^j ∈ Numerals";
    const { law, steps } = proofOf(`${POWERS} ∵ k^U IS U ∵ ${NEXT}`);
    const p = new Prover(book);
    for (const step of steps) expect(p.follows(step, ["Iterate", "NumbersCompose"])).toBe(true);
    expect(p.proves(law, steps)).toBe(true);
    expect(p.proves(law, steps.slice(0, 1))).toBe(false);
  });

  test("a name that the end of a step leaves open takes each name supposed so far", () => {
    const p = prover();
    expect(p.proves(CHAIN, [POWER, INSIDE])).toBe(true);
    const FOUR = "∀a, b, c, d ∈ Numerals: (a < b ∧ b < c ∧ c < d) ⟹ a < d";
    expect(p.proves(FOUR, [CHAIN])).toBe(true);
    expect(p.proves(FOUR)).toBe(false);
    expect(p.proves("∀a, b, c, d ∈ Numerals: (a < b ∧ b < c ∧ c < d) ⟹ d < a", [CHAIN])).toBe(false);
  });

  test("each name of a step takes only an `Eton` known to be in its `Set`", () => {
    const p = prover();
    expect(p.proves(CHAIN, [POWER, INSIDE])).toBe(true);
    expect(p.proves(ABOVE, [POWER, PASS])).toBe(true);
    expect(p.proves("∀a ∈ Numerals: a < Next.a", [ABOVE])).toBe(true);
    expect(p.proves("∀f ∈ U: f < Next.f", [ABOVE])).toBe(false);
    expect(p.proves("∀a, c ∈ Numerals: ∀f ∈ U: (a < f ∧ f < c) ⟹ a < c", [CHAIN])).toBe(false);
  });
});

describe("Prover: `∃`, `![…]`, `∨` and a proof by cases (03-numbers/010-numerals.md)", () => {
  /** The laws of the chains of `Next` (03-numbers/proofs.md). */
  const CHAINS = ["NextIterate", "NextPasses", "NumbersCommute", "NumbersCompose"];
  const SUMS = ["NextIterate", "NumbersCompose"];

  test("`∃x ∈ S: A IS B`: an `Eton` is found for `x`, and it is known to be in `S`", () => {
    const p = new Prover(book);
    expect(p.proves("∀a ∈ Numerals: ∃b ∈ Numerals: b IS Next.a")).toBe(true);
    expect(p.proves("∀a ∈ Numerals: ∃b ∈ Numerals: a IS Next.b", CHAINS)).toBe(false);
    expect(p.proves("∀a ∈ U: ∃b ∈ Numerals: b IS Next.a")).toBe(false);
  });

  test("a supposed `∃x ∈ S: A` gives a fresh name for `x`, known to be in `S`", () => {
    const p = new Prover(book);
    expect(p.proves("∀a, b ∈ Numerals: a < b ⟹ ∃j ∈ Numerals: b IS a + Next.j")).toBe(true);
    expect(p.proves("∀a, b ∈ Numerals: (∃j ∈ Numerals: b IS a + Next.j) ⟹ a < b")).toBe(true);
    expect(p.proves("∀a, b ∈ Numerals: (∃j ∈ U: b IS a + Next.j) ⟹ a < b", CHAINS)).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: (∃j ∈ Numerals: b IS a + j) ⟹ a < b", CHAINS)).toBe(false);
  });

  test("each supposed `∃` names its own `Eton`: `a` divides `c` once it divides `b`, and `b` divides `c`", () => {
    const p = new Prover(book);
    const parts = "(∃m ∈ Numerals: b IS a × m) ∧ (∃n ∈ Numerals: c IS b × n)";
    const divides = `∀a, b, c ∈ Numerals: (${parts}) ⟹ ∃k ∈ Numerals: c IS a × k`;
    const by = ["NextIterate", "IteratesNest", "IterateClosed"];
    expect(p.proves(divides, by)).toBe(true);
    expect(p.proves(divides, ["NextIterate", "IterateClosed"])).toBe(false);
    expect(p.proves(`∀a, b, c ∈ Numerals: (${parts}) ⟹ ∃k ∈ Numerals: a IS c × k`, by)).toBe(false);
  });

  test("a supposed `A IS B` also holds between the `Etons` that the rules settle `A` and `B` at", () => {
    const p = new Prover(book);
    expect(p.proves(CANCEL, [...SUMS, "NextCancels"])).toBe(true);
    expect(p.proves(CANCEL, SUMS)).toBe(false);
    expect(p.proves(CANCEL, ["NextCancels"])).toBe(false);
  });

  test("a supposed `a IS a + Next.j` rewrites its right side to `a`: the `Eton` found for `j` is met there too", () => {
    const p = new Prover(book);
    expect(p.proves("∀a, j ∈ Numerals: a IS a + Next.j ⟹ a < a")).toBe(true);
    expect(p.follows(STRICT, ["LessThanStrict"])).toBe(true);
    expect(p.proves("∀a, b, j ∈ Numerals: a IS a + Next.j ⟹ b < b")).toBe(false);
    expect(p.proves("∀a, j ∈ Numerals: a IS a + j ⟹ a < a")).toBe(false);
  });

  test("`![P]`: `P` is supposed, and a law that says `![Q]` has its `Q` shown", () => {
    const p = proverWith([CANCEL, [...SUMS, "NextCancels"]]);
    expect(p.proves(STRICT, ["NextIterate", "NextMissesProston", CANCEL])).toBe(true);
    expect(p.proves(STRICT, ["NextIterate", CANCEL])).toBe(false);
    expect(p.proves(STRICT, ["NextIterate", "NextMissesProston"])).toBe(false);
    expect(p.proves("∀a ∈ Numerals: ![a < Next.a]", ["NextIterate", "NextMissesProston", CANCEL])).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a < b ⟹ ![a IS b]", [STRICT])).toBe(true);
    expect(p.proves("∀a, b ∈ Numerals: a IS b ⟹ ![a < b]", [STRICT])).toBe(true);
    expect(p.proves("∀a, b ∈ Numerals: ![a IS b]", [STRICT])).toBe(false);
    expect(p.proves("∀a ∈ Numerals: ![a IS a]", [STRICT])).toBe(false);
  });

  test("a law that says `![Q]` takes each name supposed so far, and its `Q` follows through a step", () => {
    const p = proverWith(
      [CANCEL, [...SUMS, "NextCancels"]],
      [STRICT, ["NextIterate", "NextMissesProston", CANCEL]],
      [CHAIN, SUMS]
    );
    expect(p.proves(ONEWAY, [STRICT, CHAIN])).toBe(true);
    expect(p.proves(ONEWAY, [STRICT])).toBe(false);
    expect(p.proves(ONEWAY, [CHAIN])).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: ![a < b]", [STRICT, CHAIN])).toBe(false);
  });

  test("a name of a law that says `![Q]` also takes the `Eton` that a side of `Q` meets in a supposed law", () => {
    const p = new Prover(book);
    expect(p.proves("![Next.U IS U]", ["NextMissesProston"])).toBe(true);
    expect(p.proves("![U IS Next.U]", ["NextMissesProston"])).toBe(true);
    expect(p.proves("![Next.U IS U]")).toBe(false);
    expect(p.proves("![U IS U]", ["NextMissesProston"])).toBe(false);
    expect(p.proves("∀n ∈ Numerals: ![Next.(Next.n) IS U]", ["NextMissesProston"])).toBe(true);
    expect(p.proves("∀n ∈ U: ![Next.(Next.n) IS U]", ["NextMissesProston"])).toBe(false);
  });

  test("a side that is one name meets every `Eton`, so it is not tried: that name takes supposed names only", () => {
    const p = proverWith([CANCEL, [...SUMS, "NextCancels"]], [STRICT, ["NextIterate", "NextMissesProston", CANCEL]]);
    expect(p.proves("∀a ∈ Numerals: ![Next.a < Next.a]", [STRICT])).toBe(false);
  });

  test("no `Number` is its own `Successor`: a law denies it for `U`, and `Next` cancels from `Next.k` to `k`", () => {
    const p = new Prover(book);
    expect(p.proves(MOVES, ["NextMissesProston", "NextCancels"])).toBe(true);
    expect(p.proves(MOVES, ["NextMissesProston"])).toBe(false);
    expect(p.proves(MOVES, ["NextCancels"])).toBe(false);
  });

  test("`A ∨ B`: one part holds", () => {
    const p = new Prover(book);
    expect(p.proves("∀n ∈ Numerals: n IS U ∨ ∃i ∈ Numerals: n IS Next.i")).toBe(true);
    expect(p.proves("∀n ∈ Numerals: n IS U ∨ ∃i ∈ Numerals: n IS Next.Next.i", CHAINS)).toBe(false);
  });

  test("by cases: a supposed `A ∨ B` is split, and the law holds with each part supposed in turn", () => {
    const p = new Prover(book);
    expect(p.proves("∀a, b, c ∈ Numerals: ((a < b ∨ a IS b) ∧ b < c) ⟹ a < c", SUMS)).toBe(true);
    expect(p.proves("∀a, b, c ∈ Numerals: ((a < b ∨ a IS b) ∧ b < c) ⟹ a < c")).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: ((a < b ∨ a IS b) ∧ b < c) ⟹ c < a", SUMS)).toBe(false);
    expect(p.proves("∀a, b, c ∈ Numerals: ((a < b ∨ c IS b) ∧ b < c) ⟹ a < c", SUMS)).toBe(false);
  });

  test("by cases on what the law says of `k`: of two `Numbers`, one is less, or they are the same", () => {
    const p = new Prover(book);
    expect(p.proves(COMPARES, SUMS)).toBe(true);
    expect(p.proves(COMPARES)).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a < b ∨ b < a", CHAINS)).toBe(false);
    expect(p.proves("∀a, b ∈ Numerals: a < b ∨ a IS b", CHAINS)).toBe(false);
  });

  test("one split at most lies on each way to a law: a case inside a case is not tried", () => {
    const p = new Prover(book);
    const both = "((a < b ∨ a IS b) ∧ (b < c ∨ b IS c)) ⟹ (a < c ∨ a IS c)";
    expect(p.proves(`∀a, b, c ∈ Numerals: ${both}`, SUMS)).toBe(false);
  });
});

describe("Prover: a step over a small book, where `Keeps` keeps an `Eton` in each `Set` that holds it", () => {
  const small = new Book([
    '"U" := { x ➔ x }',
    '"Z" := { * ➔ Z }',
    '"⊤" := { * ➔ U }',
    '"#" := { Z ➔ Z | * ➔ U }',
    '"∈" := <S> { x ➔ #[S[x]] }',
    '"@" := <A> { A ➔ A | * ➔ Z }',
    '"Keeps" :: ∀a, s ∈ ⊤: a ∈ s ⟹ Keeps[a] ∈ s',
    '"Wrap" :: ∀a ∈ ⊤: Wrap[a] IS Keeps[a]',
    '"Apart" :: ∀a, b ∈ ⊤: Wrap[a] IS Wrap[b] ⟹ a IS b',
    '"Stays" :: ∀s ∈ ⊤: ∀a ∈ s: U ∈ s ⟹ Keeps[a] ∈ s',
    '"Pair" :: ∀a ∈ @[U]: ∃b ∈ ⊤: a IS Wrap[b]',
    '"Kind" :: ∀a ∈ ⊤: Keeps[a] IS U ∨ Keeps[a] IS Z',
    '"Never" :: ∀a ∈ ⊤: ![Keeps[a] IS Z]',
    '"Unless" :: ∀a ∈ ⊤: a ∈ @[U] ⟹ ![Wrap[a] IS Z]',
    '"Only" :: ∀a ∈ @[U]: ![Keeps[a] IS Z]',
    '"Both" :: ∀a ∈ ⊤: ![Keeps[a] IS U ∧ Wrap[a] IS Z]',
    '"Split" :: ∀a, b ∈ ⊤: ![Wrap[a] IS Keeps[b]]',
    '"Shut" :: ∀a, s ∈ ⊤: ![Keeps[a] ∈ Keeps[s]]',
    '"Flat" :: ∀a ∈ ⊤: Keeps[a] IS Z',
    '"Lest" :: ∀a ∈ ⊤: Wrap[a] IS Z ⟹ ![a ∈ @[U]]',
  ]);

  test("the small book reads", () => {
    expect(small.failed).toEqual([]);
  });

  test("a step that ends in `∈`: its `P` holds, so its end does", () => {
    const p = new Prover(small);
    expect(p.proves("U ∈ @[U]")).toBe(true);
    expect(p.proves("Keeps[U] ∈ @[U]", ["Keeps"])).toBe(true);
    expect(p.proves("Keeps[U] ∈ @[U]")).toBe(false);
    expect(p.proves("Keeps[Z] ∈ @[U]", ["Keeps"])).toBe(false);
  });

  test("`STEPS` steps at most follow one another", () => {
    const p = new Prover(small);
    expect(p.proves("Keeps[Keeps[U]] ∈ @[U]", ["Keeps"])).toBe(true);
    expect(p.proves("Keeps[Keeps[Keeps[U]]] ∈ @[U]", ["Keeps"])).toBe(false);
  });

  test("a `Set` of a step that names an earlier name is read with the `Eton` that name took", () => {
    const p = new Prover(small);
    expect(p.proves("Keeps[U] ∈ @[U]", ["Stays"])).toBe(true);
    expect(p.proves("Keeps[Z] ∈ @[U]", ["Stays"])).toBe(false);
  });

  test("the end of a step is tried on each `Eton` reached from a side of the law", () => {
    const p = new Prover(small);
    expect(p.proves("Wrap[U] ∈ @[U]", ["Keeps", "Wrap"])).toBe(true);
    expect(p.proves("Wrap[U] ∈ @[U]", ["Keeps"])).toBe(false);
  });

  test("a step that ends in `IS`: two `Etons` are the same once their `P` holds", () => {
    const p = new Prover(small);
    expect(p.proves("Wrap[Z] IS Wrap[U] ⟹ Z IS U", ["Apart"])).toBe(true);
    expect(p.proves("Wrap[Z] IS Wrap[U] ⟹ Z IS U")).toBe(false);
    expect(p.proves("Z IS U", ["Apart"])).toBe(false);
  });

  test("the `Eton` found for the name of a `∃` does not name that name itself", () => {
    const p = new Prover(small);
    expect(p.proves("∃x ∈ ⊤: x IS Keeps[U]")).toBe(true);
    expect(p.proves("∃x ∈ ⊤: x IS Keeps[x]")).toBe(false);
  });

  test("a `∃` law under `∀` is a step: it names its `Eton` for each name supposed so far", () => {
    const p = new Prover(small);
    expect(p.proves("∀a ∈ @[U]: ∃c ∈ ⊤: a IS Keeps[c]", ["Pair", "Wrap"])).toBe(true);
    expect(p.proves("∀a ∈ @[U]: ∃c ∈ ⊤: a IS Keeps[c]", ["Pair"])).toBe(false);
    expect(p.proves("∀a ∈ @[U]: ∃c ∈ ⊤: a IS Keeps[c]", ["Wrap"])).toBe(false);
    expect(p.proves("∀a ∈ ⊤: ∃c ∈ ⊤: a IS Keeps[c]", ["Pair", "Wrap"])).toBe(false);
  });

  test("an `∨` law under `∀` is a step: a law holds once it holds in each case", () => {
    const p = new Prover(small);
    expect(p.proves("∀a ∈ ⊤: Wrap[a] IS U ∨ Wrap[a] IS Z", ["Kind", "Wrap"])).toBe(true);
    expect(p.proves("∀a ∈ ⊤: Wrap[a] IS U ∨ Wrap[a] IS Z", ["Kind"])).toBe(false);
    expect(p.proves("∀a ∈ ⊤: Wrap[a] IS U", ["Kind", "Wrap"])).toBe(false);
  });

  test("a case that a law denies never comes, so the law needs no proof there", () => {
    const p = new Prover(small);
    expect(p.proves("∀a ∈ ⊤: Wrap[a] IS U", ["Kind", "Wrap", "Never"])).toBe(true);
    expect(p.proves("∀a ∈ ⊤: Wrap[a] IS U", ["Kind", "Never"])).toBe(false);
    expect(p.proves("∀a ∈ ⊤: Wrap[a] IS Z", ["Kind", "Wrap", "Never"])).toBe(false);
  });

  test("`![P]` by a law of `by` that denies what `P` rewrites to", () => {
    const p = new Prover(small);
    expect(p.proves("∀a ∈ ⊤: ![Wrap[a] IS Z]", ["Wrap", "Never"])).toBe(true);
    expect(p.proves("∀a ∈ ⊤: ![Wrap[a] IS Z]", ["Wrap"])).toBe(false);
    expect(p.proves("∀a ∈ ⊤: ![Wrap[a] IS U]", ["Wrap", "Never"])).toBe(false);
  });

  test("`Q ⟹ ![P]` denies `P` only once `Q` holds", () => {
    const p = new Prover(small);
    expect(p.proves("∀a ∈ @[U]: ![Wrap[a] IS Z]", ["Unless"])).toBe(true);
    expect(p.proves("∀a ∈ ⊤: ![Wrap[a] IS Z]", ["Unless"])).toBe(false);
    expect(p.proves("∀a ∈ @[U]: ![Wrap[a] IS Z]")).toBe(false);
  });

  test("a law that says `![Q]` costs a step: `STEPS` at most follow one another", () => {
    const p = new Prover(small);
    expect(p.proves("∀a ∈ ⊤: ![![![Keeps[a] IS Z]]]", ["Never"])).toBe(true);
    expect(p.proves("∀a ∈ ⊤: ![![![Keeps[a] IS Z]]]")).toBe(false);
    expect(p.proves("∀a ∈ ⊤: ![![![![![Keeps[a] IS Z]]]]]", ["Never"])).toBe(false);
  });

  test("`P ⟹ ∃x ∈ S: A` names its `Eton` only once `P` holds", () => {
    const p = new Prover(small);
    expect(p.proves("(U IS U ⟹ ∃x ∈ ⊤: Z IS Keeps[x]) ⟹ ∃y ∈ ⊤: Keeps[y] IS Z")).toBe(true);
    expect(p.proves("(U IS Z ⟹ ∃x ∈ ⊤: Z IS Keeps[x]) ⟹ ∃y ∈ ⊤: Keeps[y] IS Z")).toBe(false);
  });

  test("a name of a denying law takes the `Eton` that a side of the law meets in a supposed law", () => {
    const p = new Prover(small);
    expect(p.proves("![Keeps[U] IS Z]", ["Never"])).toBe(true);
    expect(p.proves("![Z IS Keeps[U]]", ["Never"])).toBe(true);
    expect(p.proves("![Keeps[U] IS Z]")).toBe(false);
    expect(p.proves("![Keeps[U] IS U]", ["Never"])).toBe(false);
  });

  test("the `Eton` met may be a part of a side: `Keeps[U]` in `Wrap[Keeps[U]]`", () => {
    const p = new Prover(small);
    expect(p.proves("![Wrap[Keeps[U]] IS Wrap[Z]]", ["Apart", "Never"])).toBe(true);
    expect(p.proves("![Wrap[Keeps[U]] IS Wrap[Z]]", ["Never"])).toBe(false);
    expect(p.proves("![Wrap[Keeps[U]] IS Wrap[U]]", ["Apart", "Never"])).toBe(false);
  });

  test("the `Eton` met may name a supposed name, and may be a part of what a supposed law settles at", () => {
    const p = new Prover(small);
    expect(p.proves("∀a ∈ ⊤: ![Keeps[Keeps[a]] IS Z]", ["Never"])).toBe(true);
    expect(p.proves("![Wrap[Keeps[U]] IS Z]", ["Wrap", "Never"])).toBe(true);
    expect(p.proves("![Wrap[Keeps[U]] IS Z]", ["Never"])).toBe(false);
  });

  test("the `Eton` that a name of a denying law takes is known to be in the `Set` of that name", () => {
    const p = new Prover(small);
    expect(p.proves("![Keeps[U] IS Z]", ["Only"])).toBe(true);
    expect(p.proves("![Keeps[Z] IS Z]", ["Only"])).toBe(false);
  });

  test("`Q ⟹ ![P]` at the `Eton` that `P` meets: `Q` holds for that `Eton`", () => {
    const p = new Prover(small);
    expect(p.proves("![Wrap[U] IS Z]", ["Unless"])).toBe(true);
    expect(p.proves("![Wrap[Z] IS Z]", ["Unless"])).toBe(false);
  });

  test("`Q ⟹ ![P]`: a side of `Q` meets an `Eton` too", () => {
    const p = new Prover(small);
    expect(p.proves("Wrap[Keeps[U]] IS Z ⟹ ![Keeps[U] ∈ @[U]]", ["Lest"])).toBe(true);
    expect(p.proves("Wrap[Keeps[Z]] IS Z ⟹ ![Keeps[U] ∈ @[U]]", ["Lest"])).toBe(false);
  });

  test("each law of `![A ∧ B]` gives its sides, and each name takes the `Eton` that its own side meets", () => {
    const p = new Prover(small);
    expect(p.proves("![Keeps[U] IS U ∧ Wrap[U] IS Z]", ["Both"])).toBe(true);
    expect(p.proves("![Keeps[U] IS U ∧ Wrap[Z] IS Z]", ["Both"])).toBe(false);
    expect(p.proves("![Wrap[U] IS Keeps[Z]]", ["Split"])).toBe(true);
    expect(p.proves("∀c ∈ ⊤: ![Wrap[U] IS Keeps[c]]", ["Split"])).toBe(true);
    expect(p.proves("![Wrap[U] IS Wrap[Z]]", ["Split"])).toBe(false);
  });

  test("a supposed `A ∈ S` puts the parts of `A` and of `S` in sight", () => {
    const p = new Prover(small);
    expect(p.proves("![Keeps[U] ∈ Keeps[Z]]", ["Shut"])).toBe(true);
    expect(p.proves("![Keeps[U] ∈ Keeps[Z]]")).toBe(false);
  });

  test("a name that meets an `Eton` still takes each supposed name", () => {
    const p = new Prover(small);
    const both = "∀a ∈ @[U]: ![Keeps[a] IS Z ∧ Wrap[U] IS U]";
    expect(p.proves(both, ["Wrap", "Unless"])).toBe(true);
    expect(p.proves(both, ["Unless"])).toBe(false);
  });

  test("an `Eton` that names the `Arg` of a literal around it is not taken", () => {
    const p = new Prover(small);
    expect(p.proves("![{ x ➔ Keeps[Keeps[x]] } IS { x ➔ Z }]", ["Never"])).toBe(false);
  });

  test("a name of a law of `by` is no `Eton` in sight: two such laws alone deny nothing", () => {
    const p = new Prover(small);
    expect(p.proves("![U IS U]", ["Flat", "Never"])).toBe(false);
    expect(p.proves("![Keeps[U] IS U]", ["Flat", "Never"])).toBe(true);
  });

  test("an arg of a law stands for any Eton, and never for the defined Eton of its name", () => {
    const named = new Book(['"Z" := { * ➔ Z }', '"." := <A, B> { x ➔ A[B[x]] }', '"A" := { * ➔ U }']);
    const shown = (text: string) => {
      const def = Parser.def(`"Law" :: ${text}`);
      if (def.kind !== "law") throw new Error("no law");
      return new Prover(named).proves(named.proof(def).law);
    };
    expect(shown("<A> Z.A IS Z")).toBe(true);
    expect(shown("<A, B> A.B IS B.A")).toBe(false);
    expect(new Prover(named).proves("A[Z] IS U")).toBe(true);
    expect(shown("<A> A[Z] IS U")).toBe(false);
  });

  test("a law with args is reused for any Eton in place of each arg, and said of the Eton that its args give", () => {
    const args = new Book([
      '"Fix" :: <A> Fix[U] IS A',
      '"Pair" :: <A, B> A[B] IS B[A]',
      '"In" :: <A ∈ S> A[U] IS U',
      '"F" := U',
    ]);
    const p = new Prover(args);
    expect(p.proves("Fix[Q][U] IS Q", ["Fix"])).toBe(true);
    expect(p.proves("∀q ∈ S: Fix[q][U] IS q", ["Fix"])).toBe(true);
    expect(p.proves("Fix[Q][U] IS Q")).toBe(false);
    expect(p.proves("Fix[U] IS Q", ["Fix"])).toBe(false);
    expect(p.proves("G[H] IS H[G]", ["Pair"])).toBe(true);
    // `<A ∈ S>` leads the law with `A ∈ S`: as a rule for any `A`, it would put every Eton in `S`.
    expect(() => p.proves("Q ∈ S", ["In"])).toThrow("an arg of it carries a law");
    expect(() => p.proves("Q IS Q", ["F"])).toThrow("no law to reuse");
  });
});
