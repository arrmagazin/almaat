// What the 01-math pages claim, each tied to its `Term` and checked on the model. A check runs over
// a finite universe, so a failure is a counterexample and a pass is evidence, not proof.

import {
  type Aton,
  DOM,
  diff,
  dot,
  elementOf,
  eq,
  extEq,
  HASH,
  IS,
  intEq,
  isSet,
  NOT,
  notElementOf,
  powerSet,
  subsetOf,
  TOP,
  ton,
  U,
  universeOf,
  Z,
} from "./functions";
import { SetWorld } from "./SetWorld";

export type Claim = {
  /** The `Term` the claim belongs to, by its name on the page. */
  readonly term: string;
  readonly says: string;
  readonly holds: () => boolean;
};

// The Aton page: Z, U, ⊤, their Sameness probes, and every Composition of two of them.
const S = universeOf([Z, U, TOP]);
const pairs = S.flatMap((A) => S.map((B) => [A, B] as const));
const few = S.slice(0, 12);
const triples = few.flatMap((A) => few.flatMap((B) => few.map((C) => [A, B, C] as const)));

// The Sets page: three points and their eight subsets.
const a: Aton = () => a;
const b: Aton = () => b;
const c: Aton = () => c;
const points = [a, b, c];
const world = new SetWorld(points);
const subsets = [[], [a], [b], [c], [a, b], [a, c], [b, c], [a, b, c]].map(
  (members) => [world.set(...members), members] as const
);
const setPairs = subsets.flatMap((A) => subsets.map((B) => [A, B] as const));
const has = (members: readonly Aton[], x: Aton) => members.includes(x);
const holds = (A: Aton, members: readonly Aton[]) => points.every((x) => (A(x) === x) === has(members, x));
const sub = (am: readonly Aton[], bm: readonly Aton[]) => am.every((x) => has(bm, x));

export const CLAIMS: readonly Claim[] = [
  { term: "Puston", says: "`Z { * -> Z }`", holds: () => S.every((x) => Z(x) === Z) },
  { term: "Proston", says: "`U { * -> * }`", holds: () => S.every((x) => U(x) === x) },
  { term: "Proston", says: "`Proston` is not `Puston`", holds: () => U !== Z },
  {
    term: "Sameness",
    says: "`IS a` answers `U` to `a` alone",
    holds: () => pairs.every(([x, y]) => (IS(x)(y) === U) === (x === y)),
  },
  {
    term: "Intensional Equality",
    says: "it is `Sameness`: the probe `IS A` tells `A` from every other `Aton`",
    holds: () => pairs.every(([A, B]) => intEq(A, B, S) === (A === B)),
  },
  { term: "Verum", says: "`⊤ { * -> U }`", holds: () => S.every((x) => TOP(x) === U) },
  {
    term: "Composition",
    says: "`. { A -> B -> x -> A[B[x]] }`",
    holds: () => pairs.every(([A, B]) => S.every((x) => dot(A, B)(x) === A(B(x)))),
  },
  {
    term: "Composition",
    says: "`(A.B).C == A.(B.C)`",
    holds: () => triples.every(([A, B, C]) => extEq(dot(dot(A, B), C), dot(A, dot(B, C)), S)),
  },
  {
    term: "Composition",
    says: "each `Composition` is a new `Aton`, so `=` tells `(A.B).C` from `A.(B.C)`",
    holds: () => !eq(dot(dot(Z, U), TOP), dot(Z, dot(U, TOP)), S),
  },
  {
    term: "Identity",
    says: "`Proston` is the universal `Identity`: `U.A == A.U == A`",
    holds: () => S.every((A) => extEq(dot(U, A), A, S) && extEq(dot(A, U), A, S)),
  },
  {
    term: "Nil",
    says: "`Puston` is the universal left `Nil`: `Z.A == Z`",
    holds: () => S.every((A) => extEq(dot(Z, A), Z, S)),
  },
  {
    term: "Nil",
    says: "`Puston` is no right `Nil`: `(⊤.Z)[x]` is `U`",
    holds: () => !extEq(dot(TOP, Z), Z, S) && dot(TOP, Z)(Z) === U,
  },
  {
    term: "Indicator",
    says: "`# { Z | * -> Z | U }`",
    holds: () => S.every((x) => HASH(x) === (x === Z ? Z : U)),
  },
  {
    term: "Invertor",
    says: "`! { Z | * -> U | Z }`",
    holds: () => S.every((x) => NOT(x) === (x === Z ? U : Z)),
  },
  {
    term: "Ton",
    says: "`@[p]` answers `p` to `p` alone",
    holds: () => pairs.every(([p, x]) => ton(p)(x) === (x === p ? p : Z)),
  },
  {
    term: "Set",
    says: "every literal, `U` and `Z` obey the `Set` law; `⊤` does not",
    holds: () =>
      subsets.every(([T]) => isSet(T, points)) && isSet(U, points) && isSet(Z, points) && !isSet(TOP, points),
  },
  {
    term: "belongs to",
    says: "`x ∈ S` is `U` for a member, `Z` otherwise",
    holds: () => subsets.every(([T, m]) => points.every((x) => elementOf(T)(x) === (has(m, x) ? U : Z))),
  },
  {
    term: "not belongs to",
    says: "`x ∉ S` is `Z` for a member, `U` otherwise",
    holds: () => subsets.every(([T, m]) => points.every((x) => notElementOf(T)(x) === (has(m, x) ? Z : U))),
  },
  {
    term: "contains",
    says: "`∋[x]` holds the `Sets` that hold `x`",
    holds: () => subsets.every(([T, m]) => points.every((x) => world.holding(x)(T) === (has(m, x) ? T : Z))),
  },
  {
    term: "Sub",
    says: "`⊆` is the classical subset",
    holds: () => setPairs.every(([[A, am], [B, bm]]) => subsetOf(A, B, points) === sub(am, bm)),
  },
  {
    term: "Diff",
    says: "`A ∖ B` holds the members of `A` outside `B`",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) =>
        holds(
          diff(A, B),
          am.filter((x) => !has(bm, x))
        )
      ),
  },
  {
    term: "Domain",
    says: "a `Set` is its own `Domain`",
    holds: () => subsets.every(([T, m]) => holds(DOM(T), m)),
  },
  {
    term: "Codomain",
    says: "a `Set` is its own `Codomain`",
    holds: () => subsets.every(([T, m]) => holds(world.COD(T), m)),
  },
  {
    term: "Codomain",
    says: "it needs `Puston` to be the only empty `Aton`: read without it, `COD` answers every `Arg`",
    holds: () => extEq((y) => HASH(DOM(dot(ton(y), world.set(a))))(y), U, points),
  },
  {
    term: "Intersection",
    says: "`∩` and `⋂` are the classical intersection",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) =>
        holds(
          world.intersect(A, B),
          am.filter((x) => has(bm, x))
        )
      ) && holds(world.meet(world.set(subsets[4][0], subsets[5][0], subsets[6][0])), []),
  },
  {
    term: "Union",
    says: "`∪` and `⋃` are the classical union",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) => holds(world.union(A, B), [...am, ...bm])) &&
      holds(world.join(world.set(subsets[4][0], subsets[5][0], subsets[6][0])), points),
  },
  {
    term: "PowerSet",
    says: "`2^S` holds exactly the `Subs` of `S`",
    holds: () => setPairs.every(([[T, tm], [Q, qm]]) => powerSet(T, points)(Q) === (sub(qm, tm) ? Q : Z)),
  },
];
