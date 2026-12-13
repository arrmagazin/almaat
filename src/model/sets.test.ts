import { describe, expect, test } from "bun:test";
import {
  type Aton,
  DOM,
  diff,
  dot,
  elementOf,
  extEq,
  HASH,
  isSet,
  notElementOf,
  powerSet,
  subsetOf,
  TOP,
  ton,
  U,
  Z,
} from "./functions";
import { SetWorld } from "./SetWorld";

const a: Aton = () => a;
const b: Aton = () => b;
const c: Aton = () => c;
const points = [a, b, c];
const world = new SetWorld(points);
const lists = [[], [a], [b], [c], [a, b], [a, c], [b, c], [a, b, c]];
const subsets = lists.map((members) => [world.set(...members), members] as const);
const pairs = subsets.flatMap((A) => subsets.map((B) => [A, B] as const));
const has = (members: readonly Aton[], x: Aton) => members.includes(x);
const same = (A: Aton, members: readonly Aton[]) => points.every((x) => (A(x) === x) === has(members, x));

describe("Sets answer by their formulas", () => {
  test("every literal, U and Z obey the Set law; ⊤ does not", () => {
    for (const [S] of subsets) expect(isSet(S, points)).toBe(true);
    expect(isSet(U, points)).toBe(true);
    expect(isSet(Z, points)).toBe(true);
    expect(isSet(TOP, points)).toBe(false);
  });

  test("∈ and ∉ answer U to members and non-members", () => {
    for (const [S, members] of subsets)
      for (const x of points) {
        expect(elementOf(S)(x)).toBe(has(members, x) ? U : Z);
        expect(notElementOf(S)(x)).toBe(has(members, x) ? Z : U);
      }
  });

  test("∋[x] holds the Sets that hold x", () => {
    for (const [S, members] of subsets)
      for (const x of points) expect(world.holding(x)(S)).toBe(has(members, x) ? S : Z);
  });

  test("⊆ and ∖ match the classical Sub and difference", () => {
    for (const [[A, am], [B, bm]] of pairs) {
      expect(subsetOf(A, B, points)).toBe(am.every((x) => has(bm, x)));
      expect(
        same(
          diff(A, B),
          am.filter((x) => !has(bm, x))
        )
      ).toBe(true);
    }
  });

  test("2^S holds exactly the Subs of S", () => {
    for (const [[S, sm], [Q, qm]] of pairs) expect(powerSet(S, points)(Q)).toBe(qm.every((x) => has(sm, x)) ? Q : Z);
  });

  test("a Set is its own Domain and Codomain", () => {
    for (const [S, members] of subsets) {
      expect(same(DOM(S), members)).toBe(true);
      expect(same(world.COD(S), members)).toBe(true);
    }
  });

  test("∩ and ∪ match the classical intersection and union", () => {
    for (const [[A, am], [B, bm]] of pairs) {
      expect(
        same(
          world.intersect(A, B),
          am.filter((x) => has(bm, x))
        )
      ).toBe(true);
      expect(same(world.union(A, B), [...am, ...bm])).toBe(true);
    }
  });

  test("⋂ and ⋃ of a Collection of three Sets", () => {
    const [[A], [B], [C]] = [subsets[4], subsets[5], subsets[6]];
    expect(same(world.meet(world.set(A, B, C)), [])).toBe(true);
    expect(same(world.join(world.set(A, B, C)), points)).toBe(true);
    expect(same(world.meet(world.set(A, subsets[7][0])), [a, b])).toBe(true);
  });
});

test("COD needs empty-is-Puston: read literally, it answers every Arg", () => {
  const literalCOD =
    (A: Aton): Aton =>
    (y) =>
      HASH(DOM(dot(ton(y), A)))(y);
  expect(extEq(literalCOD(world.set(a)), U, points)).toBe(true);
  expect(extEq(world.COD(world.set(a)), U, points)).toBe(false);
});
