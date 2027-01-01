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

  test("`Numbers` compose in either order only by the law that a `Number` passes `Next` through", () => {
    expect(new Prover(book).proves(TURN)).toBe(false);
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

  test("guard: only an `IS` law, under `∀` and `;`, is read", () => {
    const p = new Prover(book);
    expect(() => p.proves("∀n ∈ Numerals: n < Next.n")).toThrow("reads `IS` laws");
    expect(() => p.proves("![U]")).toThrow("reads `IS` laws");
    expect(p.proves("U IS U ; Next^0 IS U")).toBe(true);
    expect(p.proves("U IS U ; U IS Z")).toBe(false);
  });

  test("`by` names a law of the book, or a law proved before; anything else is refused", () => {
    const p = new Prover(book);
    expect(() => p.proves(POWER, ["+"])).toThrow('"+" is no law');
    expect(() => p.proves(POWER, ["Next"])).toThrow("reads `IS` laws");
    expect(() => p.proves(ADD, [TURN])).toThrow("not proved");
    expect(p.proves("∀n ∈ Numerals: Next^n IS Next.n", ["Iterate"])).toBe(false);
    expect(() => p.proves(ADD, ["∀n ∈ Numerals: Next^n IS Next.n"])).toThrow("not proved");
  });
});
