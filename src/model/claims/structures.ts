import { type Aton, literal, truth, tuplesOf, Z } from "../functions";
import { NumberWorld } from "../NumberWorld";
import { maskOf, points, sliceOf } from "./consts";
import type { Claim } from "./index";

// The Structures page. Dependencies and Keys run over every Origin of the 9 Points of the Space
// `(full, full)` on the three points, under every Mask of it; Operations and the laws of the table
// over the Numbers 0, 1, 2 with arithmetic mod 3, Jacobi over the vectors of Z₂³. Tuples are `W.seq`, one Aton per entry list.

const W = new NumberWorld(8);
const n = (k: number) => W.num(k);
const pair = (x: Aton, y: Aton) => W.seq(x, y);
const at = (t: Aton, i: number) => t(n(i));
const slice = (p: Aton, M: Aton) => W.entries(sliceOf(W, M, p));
const volume = points.flatMap((x) => points.map((y) => pair(x, y)));
const origins = Array.from({ length: 2 ** volume.length }, (_, k) => volume.filter((_, i) => (k >> i) & 1));
const masks = [[0], [1], [0, 1]].map((m) => maskOf(W, m));
const ID = masks[2];

/** The `D` an Origin gives: each Slice under `SM` to the Slice under `TM` of the first Point read with it. */
const readOff = (origin: readonly Aton[], SM: Aton, TM: Aton): Aton => {
  const map = new Map<Aton, Aton>();
  for (const p of origin) if (!map.has(slice(p, SM))) map.set(slice(p, SM), slice(p, TM));
  return (x) => map.get(x) ?? Z;
};
/** Dependency: `{ p -> p ∈ Origin ⟹ Dependency[Slice[SourceMask][p]] IS Slice[TargetMask][p] }`. */
const isDependency = (D: Aton, origin: readonly Aton[], SM: Aton, TM: Aton) =>
  origin.every((p) => D(slice(p, SM)) === slice(p, TM));
/** KeyMask: `|{ D -> (|Origin ∖ { p -> (D[Slice[KeyMask][p]] IS p)[p] }| < 1)[D] }| > 0`, tried on the `D` read off. */
const isKeyMask = (M: Aton, origin: readonly Aton[]) => {
  const D = readOff(origin, M, ID);
  return origin.filter((p) => D(slice(p, M)) !== p).length < 1;
};
const sameUnder = (p: Aton, q: Aton, M: Aton) => slice(p, M) === slice(q, M);

// The Numbers mod 3, a binary Operation as an Aton on pairs, and a relation as one into `U` or `Z`.
const S3 = [0, 1, 2].map(n);
const value = (x: Aton) => W.value(x);
const inS = (x: Aton) => S3.includes(x);
const op =
  (f: (x: number, y: number) => number): Aton =>
  (t) =>
    W.length(t) === 2 && inS(at(t, 0)) && inS(at(t, 1)) ? n(f(value(at(t, 0)), value(at(t, 1)))) : Z;
const rel = (f: (x: number, y: number) => boolean): Aton => op((x, y) => (f(x, y) ? 1 : 0));
const holds = (O: Aton, a: Aton, b: Aton) => O(pair(a, b)) === n(1);
const add = op((x, y) => (x + y) % 3);
const mul = op((x, y) => (x * y) % 3);
const sub = op((x, y) => (x - y + 3) % 3);
const max = op(Math.max);
const min = op(Math.min);
const leq = rel((x, y) => x <= y);
const lt = rel((x, y) => x < y);
const same = rel((x, y) => x === y);
const O2 = (O: Aton, a: Aton, b: Aton) => O(pair(a, b));
const every = (f: (a: Aton, b: Aton, c: Aton) => boolean) =>
  S3.every((a) => S3.every((b) => S3.every((c) => f(a, b, c))));

/** The laws of the table, each as its formula reads, `a`, `b`, `c` ranging over `S`. */
const neutral = (O: Aton) => S3.find((e) => S3.filter((a) => !(O2(O, e, a) === a && O2(O, a, e) === a)).length < 1);
const LAWS: Record<string, (O: Aton, P: Aton) => boolean> = {
  Neutral: (O) => neutral(O) !== undefined,
  Inverse: (O) => {
    const e = neutral(O);
    return e !== undefined && S3.every((a) => S3.some((b) => O2(O, a, b) === e && O2(O, b, a) === e));
  },
  Idempotent: (O) => S3.every((a) => O2(O, a, a) === a),
  Reflexive: (O) => S3.every((a) => holds(O, a, a)),
  Symmetric: (O) => every((a, b) => !holds(O, a, b) || holds(O, b, a)),
  Antisymmetric: (O) => every((a, b) => !(holds(O, a, b) && holds(O, b, a)) || a === b),
  Transitive: (O) => every((a, b, c) => !(holds(O, a, b) && holds(O, b, c)) || holds(O, a, c)),
  Equivalence: (O, P) => LAWS.Reflexive(O, P) && LAWS.Symmetric(O, P) && LAWS.Transitive(O, P),
  PartialOrder: (O, P) => LAWS.Reflexive(O, P) && LAWS.Antisymmetric(O, P) && LAWS.Transitive(O, P),
  Associative: (O) => every((a, b, c) => O2(O, O2(O, a, b), c) === O2(O, a, O2(O, b, c))),
  Commutative: (O) => every((a, b) => O2(O, a, b) === O2(O, b, a)),
  Distributive: (O, P) => every((a, b, c) => O2(O, a, O2(P, b, c)) === O2(P, O2(O, a, b), O2(O, a, c))),
  Absorption: (O, P) => every((a, b) => O2(O, a, O2(P, a, b)) === a && O2(P, a, O2(O, a, b)) === a),
  LatinSquare: (O) =>
    every(
      (a, b) => S3.filter((x) => O2(O, a, x) === b).length === 1 && S3.filter((y) => O2(O, y, a) === b).length === 1
    ),
};
// Jacobi needs a `+` and a `0` of its own: over the vectors of Z₂³, `+` adds by place and `0` is
// `(0, 0, 0)`. Mod 3 would not do, as a cyclic sum of three equal terms is 0 there for any `O`.
const vec = (v: readonly number[]) => W.seq(...v.map(n));
const V = Array.from({ length: 8 }, (_, k) => vec([k & 1, (k >> 1) & 1, (k >> 2) & 1]));
const coords = (x: Aton) => [0, 1, 2].map((i) => value(at(x, i)));
const vop =
  (f: (x: number[], y: number[]) => number[]): Aton =>
  (t) =>
    W.length(t) === 2 && V.includes(at(t, 0)) && V.includes(at(t, 1))
      ? vec(f(coords(at(t, 0)), coords(at(t, 1))).map((c) => ((c % 2) + 2) % 2))
      : Z;
const vadd = vop((x, y) => x.map((c, i) => c + y[i]));
const cross = vop(([a1, a2, a3], [b1, b2, b3]) => [a2 * b3 - a3 * b2, a3 * b1 - a1 * b3, a1 * b2 - a2 * b1]);
const byPlace = vop((x, y) => x.map((c, i) => c * y[i]));
/** Jacobi: `O[(a, O[(b, c)])] + O[(b, O[(c, a)])] + O[(c, O[(a, b)])] = 0`, `a`, `b`, `c` ranging over `V`. */
const jacobi = (O: Aton) =>
  V.every((a) =>
    V.every((b) =>
      V.every(
        (c) =>
          O2(vadd, O2(vadd, O2(O, a, O2(O, b, c)), O2(O, b, O2(O, c, a))), O2(O, c, O2(O, a, b))) === vec([0, 0, 0])
      )
    )
  );

/** Each law with an Operation it holds on and one it fails on, both over `S3`. */
const EXAMPLES: [string, [Aton, Aton], [Aton, Aton]][] = [
  ["Neutral", [add, add], [sub, sub]],
  ["Inverse", [add, add], [mul, mul]],
  ["Idempotent", [max, max], [add, add]],
  ["Reflexive", [leq, leq], [lt, lt]],
  ["Symmetric", [same, same], [leq, leq]],
  ["Antisymmetric", [leq, leq], [rel(() => true), rel(() => true)]],
  ["Transitive", [lt, lt], [rel((x, y) => x !== y), rel((x, y) => x !== y)]],
  ["Equivalence", [same, same], [leq, leq]],
  ["PartialOrder", [leq, leq], [lt, lt]],
  ["Associative", [add, add], [sub, sub]],
  ["Commutative", [mul, mul], [sub, sub]],
  ["Distributive", [mul, add], [add, mul]],
  ["Absorption", [max, min], [add, mul]],
  ["LatinSquare", [add, add], [mul, mul]],
];

export const STRUCTURES_CLAIMS: readonly Claim[] = [
  {
    term: "Dependency",
    says: "the `Origin` holds a `Dependency` exactly when `Points` sharing a `Slice` under `SourceMask` share it under `TargetMask`",
    holds: () =>
      origins.every((origin) =>
        masks.every((SM) =>
          masks.every(
            (TM) =>
              isDependency(readOff(origin, SM, TM), origin, SM, TM) ===
              origin.every((p) => origin.every((q) => !sameUnder(p, q, SM) || sameUnder(p, q, TM)))
          )
        )
      ),
  },
  {
    term: "KeyMask",
    says: "`M` is a `KeyMask` of the `Origin` exactly when no two of its `Points` share a `Slice` under `M`, that is, `Dependency[Origin][M][Id]` holds",
    holds: () =>
      origins.every((origin) =>
        masks.every(
          (M) =>
            isKeyMask(M, origin) === origin.every((p) => origin.every((q) => p === q || !sameUnder(p, q, M))) &&
            isKeyMask(M, origin) === isDependency(readOff(origin, M, ID), origin, M, ID)
        )
      ),
  },
  {
    term: "Key",
    says: "under a `KeyMask` the `Keys` of the `Origin` are as many as its `Points`",
    holds: () =>
      origins.every((origin) =>
        masks
          .filter((M) => isKeyMask(M, origin))
          .every((M) => new Set(origin.map((p) => slice(p, M))).size === origin.length)
      ),
  },
  {
    term: "Operation",
    says: "`O: S×² ⇒ S`: `add` and `mul` mod 3 have their `Domain` in `S×²` and `Codomain` in `S`; `+` cut to `S×²` leaves `S`; the table's examples answer `Z` outside `S`",
    holds: () => {
      const args = tuplesOf([...S3, n(3), ...points], 2).map(([x, y]) => pair(x, y));
      const square = tuplesOf(S3, 2).map(([x, y]) => pair(x, y));
      const isOperation = (O: Aton) =>
        args.every((t) => O(t) === Z || square.includes(t)) && square.every((t) => inS(O(t)));
      // The table's examples on S = the Numbers 0 to 7: `inc { a -> (a ∈ S)[a + 1] }`,
      // `add { (a, b) -> ({a, b} ⊆ S)[a + b] }`, and `unit { Z | * -> 1 | Z }` on the empty Tuple alone.
      const inN = (a: Aton) => W.value(a) >= 0 && W.value(a) < 8;
      const inc: Aton = (a) => truth(inN(a))(W.add(a, n(1)));
      const plus: Aton = (t) => truth(W.length(t) === 2 && inN(at(t, 0)) && inN(at(t, 1)))(W.add(at(t, 0), at(t, 1)));
      const unit = literal([Z, () => n(1)], ["*", () => Z]);
      const nums = W.nums(8);
      const examples =
        [...nums, ...points].every(
          (a) => (inc(a) === Z) === !inN(a) && (!inN(a) || W.value(inc(a)) === W.value(a) + 1)
        ) &&
        args.every((t) => (plus(t) === Z) === !(inN(at(t, 0)) && inN(at(t, 1)))) &&
        unit(Z) === n(1) &&
        [...nums, ...points].every((a) => unit(a) === Z);
      return isOperation(add) && isOperation(mul) && !isOperation(op((x, y) => x + y)) && examples;
    },
  },
  {
    term: "Structure",
    says: "each law of the table holds on its classical example and fails on a counterexample, over the Numbers mod 3; Jacobi holds on the cross product over Z₂³ and fails on the product by place",
    holds: () =>
      EXAMPLES.every(([law, [O, P], [Q, R]]) => LAWS[law](O, P) && !LAWS[law](Q, R)) &&
      jacobi(cross) &&
      !jacobi(byPlace),
  },
];
