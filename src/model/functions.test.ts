import { describe, expect, test } from "bun:test";
import { type Aton, dot, eq, extEq, IS, intEq, TOP, U, universeOf, Z } from "./functions";

const S = universeOf([Z, U, TOP]);
const pairs = S.flatMap((A) => S.map((B) => [A, B] as const));
const triples = (pool: Aton[]) => pool.flatMap((A) => pool.flatMap((B) => pool.map((C) => [A, B, C] as const)));

describe("the page's formulas hold in the model", () => {
  test("Puston, Proston, Verum answer by their formulas", () => {
    for (const x of S) {
      expect(Z(x)).toBe(Z);
      expect(U(x)).toBe(x);
      expect(TOP(x)).toBe(U);
    }
  });

  test("IS a answers U to a alone", () => {
    for (const [a, b] of pairs) expect(IS(a)(b) === U).toBe(a === b);
  });

  test("Composition feeds one Aton's Spond to the other", () => {
    for (const [A, B] of pairs) for (const x of S) expect(dot(A, B)(x)).toBe(A(B(x)));
  });

  test("U is not Z", () => {
    expect(U).not.toBe(Z);
  });
});

describe("the page's claims", () => {
  test("Intensional Equality is Sameness", () => {
    for (const [A, B] of pairs) expect(intEq(A, B, S)).toBe(A === B);
  });

  test("Composition is associative extensionally", () => {
    for (const [A, B, C] of triples(S.slice(0, 12))) expect(extEq(dot(dot(A, B), C), dot(A, dot(B, C)), S)).toBe(true);
  });

  test("Composition is associative only extensionally: each Composition is a new Aton", () => {
    expect(eq(dot(dot(Z, U), TOP), dot(Z, dot(U, TOP)), S)).toBe(false);
  });

  test("Proston is the universal Identity: Id.A == A.Id == A", () => {
    for (const A of S) {
      expect(extEq(dot(U, A), A, S)).toBe(true);
      expect(extEq(dot(A, U), A, S)).toBe(true);
    }
  });

  test("Puston is a Nil on the left", () => {
    for (const A of S) expect(extEq(dot(Z, A), Z, S)).toBe(true);
  });

  test("Puston is not a Nil on the right: ⊤.Z answers U", () => {
    expect(extEq(dot(TOP, Z), Z, S)).toBe(false);
    expect(dot(TOP, Z)(Z)).toBe(U);
  });
});
