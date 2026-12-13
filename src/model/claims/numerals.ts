import { type Aton, dot, extEq, PLUS, TOP, truth, tuple, U, Z } from "../functions";
import { NumberWorld } from "../NumberWorld";
import { a, b, c, maps, points, S, subsets } from "./consts";
import type { Claim } from "./index";

// Numbers up to 24 cover the sums and products below; `R`, up to 200, the cross-products of Rational
// Arithmetic. `small` and `tiny` keep the loops short.
const W = new NumberWorld(24);
const R = new NumberWorld(200);
const n = (k: number) => W.num(k);
const range = (k: number) => Array.from({ length: k }, (_, i) => i);
const small = range(9);
const tiny = range(4);
/** Every Tuple of `length` over `xs`. */
const tuplesOf = (xs: readonly Aton[], length: number): Aton[][] =>
  length === 0 ? [[]] : tuplesOf(xs, length - 1).flatMap((t) => xs.map((x) => [...t, x]));
const injective = (t: readonly Aton[]) => new Set(t).size === t.length;
/** A list's entry `i`, or `Z` past its end. */
const at = (xs: readonly Aton[], i: number) => xs[i] ?? Z;
/** The Tuple of `xs` reads `xs` at every Number. */
const reads = (T: Aton, xs: readonly Aton[]) => W.nums().every((i) => T(i) === at(xs, W.value(i)));
/** Proportion: `≃ <r,s> { (p, q) | * -> p · s IS r · q | Z }`. */
const proportion =
  (r: Aton, s: Aton): Aton =>
  (t) =>
    truth(R.same(R.times(t(U), s), R.times(r, t(PLUS))))(t);
/** Rational: `Rational <p,q> { (r, s) -> (p · s IS r · q)[(r, s)] }`. */
const rational = (p: Aton, q: Aton) => proportion(p, q);
const ratios = tiny.flatMap((p) => tiny.slice(1).map((q) => [p, q] as const));
const equivalent = ([p, q]: readonly [number, number], [r, s]: readonly [number, number]) =>
  proportion(R.num(r), R.num(s))(tuple(R.num(p), R.num(q))) !== Z;
/** Rational Arithmetic, each formula as a Ratio of Numbers. */
const plusRatio = ([p, q]: readonly [number, number], [r, s]: readonly [number, number]) =>
  [W.value(W.add(W.times(n(p), n(s)), W.times(n(r), n(q)))), W.value(W.times(n(q), n(s)))] as const;
const timesRatio = ([p, q]: readonly [number, number], [r, s]: readonly [number, number]) =>
  [W.value(W.times(n(p), n(r))), W.value(W.times(n(q), n(s)))] as const;
const overRatio = ([p, q]: readonly [number, number], [r, s]: readonly [number, number]) =>
  [W.value(W.times(n(p), n(s))), W.value(W.times(n(q), n(r)))] as const;
const respects = (op: typeof plusRatio, ok: (y: readonly [number, number]) => boolean) =>
  ratios.every((x) =>
    ratios.every((x2) =>
      ratios.every(
        (y) => !equivalent(x, x2) || !ok(y) || equivalent(op(x, y) as [number, number], op(x2, y) as [number, number])
      )
    )
  );

export const NUMERALS_CLAIMS: readonly Claim[] = [
  {
    term: "Plus",
    says: "`Plus ∈ Injective, COD[Plus] ⊆ DOM[Plus]`, and `U`, the `0`, is in its `Domain` but not its `Codomain`",
    holds: () => {
      const args = [...S, ...points];
      const next = args.map(PLUS);
      return (
        new Set(next).size === args.length && next.every((x) => PLUS(x) !== Z) && PLUS(U) !== Z && !next.includes(U)
      );
    },
  },
  {
    term: "Induction<A>",
    says: "`Induction[Plus]` holds `U` and, with each `x`, `Plus.x`",
    holds: () => W.value(U) === 0 && small.every((k) => W.value(dot(PLUS, n(k))) === k + 1),
  },
  {
    term: "Numerals",
    says: "no two `Elements` of `Numerals` are the same",
    holds: () => new Set(W.nums().map((x) => W.value(x))).size === W.nums().length,
  },
  {
    term: "Number",
    says: "`Plus^k` is a `Number`; `⊤`, `Z` and a point are not",
    holds: () => small.every((k) => W.value(n(k)) === k) && [TOP, Z, a].every((x) => W.value(x) < 0),
  },
  {
    term: "Power",
    says: "`Plus^n IS n`, and `A^2` is `A.A`",
    holds: () =>
      small.every((k) => W.same(W.power(PLUS, n(k)), n(k))) &&
      maps.every(([A]) => extEq(W.power(A, n(2)), dot(A, A), points)),
  },
  {
    term: "less than",
    says: "`a < b` exactly when `a` counts fewer",
    holds: () => small.every((x) => small.every((y) => W.lt(n(x), n(y)) === x < y)),
  },
  {
    term: "Total Order",
    says: "for any two `Numbers` exactly one of `a < b`, `a IS b`, `b < a` holds",
    holds: () =>
      small.every((x) =>
        small.every((y) => [W.lt(n(x), n(y)), W.same(n(x), n(y)), W.lt(n(y), n(x))].filter(Boolean).length === 1)
      ),
  },
  {
    term: "Add",
    says: "`n + m` counts `n` and `m` together, in either order",
    holds: () =>
      small.every((x) =>
        small.every((y) => W.value(W.add(n(x), n(y))) === x + y && W.same(W.add(n(x), n(y)), W.add(n(y), n(x))))
      ),
  },
  {
    term: "Times",
    says: "`n · m` counts `n` taken `m` times",
    holds: () => range(5).every((x) => range(5).every((y) => W.value(W.times(n(x), n(y))) === x * y)),
  },
  {
    term: "Integer",
    says: "`Integer[p][q]` holds `(r, s)` exactly when `r − s` is `p − q`; `n` is `Integer[n][0]`",
    holds: () =>
      tiny.every((p) =>
        tiny.every((q) =>
          tiny.every((r) => tiny.every((s) => (W.integer(n(p), n(q))(tuple(n(r), n(s))) !== Z) === (r - s === p - q)))
        )
      ) && small.every((k) => W.integer(n(k), n(0))(tuple(n(k), n(0))) !== Z),
  },
  {
    term: "Negation",
    says: "`−Integer[p][q]`, that is `Integer[q][p]`, holds `(r, s)` exactly when `r − s` is `q − p`",
    holds: () =>
      tiny.every((p) =>
        tiny.every((q) =>
          tiny.every((r) => tiny.every((s) => (W.integer(n(q), n(p))(tuple(n(r), n(s))) !== Z) === (r - s === q - p)))
        )
      ),
  },
  {
    term: "Integer Arithmetic",
    says: "`+` and `·` on `Integers` give the sum and product of `p − q` and `r − s`",
    holds: () =>
      range(3).every((p) =>
        range(3).every((q) =>
          range(3).every((r) =>
            range(3).every((s) => {
              const sum = W.integer(W.add(n(p), n(r)), W.add(n(q), n(s)));
              const product = W.integer(
                W.add(W.times(n(p), n(r)), W.times(n(q), n(s))),
                W.add(W.times(n(p), n(s)), W.times(n(q), n(r)))
              );
              return small.every((x) =>
                small.every(
                  (y) =>
                    (sum(tuple(n(x), n(y))) !== Z) === (x - y === p - q + (r - s)) &&
                    (product(tuple(n(x), n(y))) !== Z) === (x - y === (p - q) * (r - s))
                )
              );
            })
          )
        )
      ),
  },
  {
    term: "Ratio",
    says: "`p / q` is the `Tuple` `(p, q)`",
    holds: () => ratios.every(([p, q]) => tuple(n(p), n(q))(U) === n(p) && tuple(n(p), n(q))(PLUS) === n(q)),
  },
  {
    term: "Proportion",
    says: "`≃` is an `Equivalence` of `Ratios`: reflexive, symmetric, transitive",
    holds: () =>
      ratios.every(
        (x) =>
          equivalent(x, x) &&
          ratios.every(
            (y) =>
              equivalent(x, y) === equivalent(y, x) &&
              ratios.every((z) => !(equivalent(x, y) && equivalent(y, z)) || equivalent(x, z))
          )
      ),
  },
  {
    term: "Rational",
    says: "`Rational[p][q]` holds `(r, s)` exactly when `r / s` and `p / q` are one fraction",
    holds: () =>
      ratios.every(([p, q]) =>
        ratios.every(([r, s]) => (rational(n(p), n(q))(tuple(n(r), n(s))) !== Z) === (r * q === p * s))
      ),
  },
  {
    term: "Rational Arithmetic",
    says: "`Proportion`-equivalent `Ratios` give `Proportion`-equivalent sums, products and quotients",
    holds: () =>
      respects(plusRatio, () => true) && respects(timesRatio, () => true) && respects(overRatio, ([r]) => r !== 0),
  },
  {
    term: "Interval",
    says: "`Interval[N]` holds the `Numbers` below `N`",
    holds: () => small.every((N) => small.every((k) => W.interval(n(N))(n(k)) === (k < N ? n(k) : Z))),
  },
  {
    term: "Ray",
    says: "`Ray[N]` holds the `Numbers` from `N` on",
    holds: () => small.every((N) => small.every((k) => W.ray(n(N))(n(k)) === (k >= N ? n(k) : Z))),
  },
  {
    term: "Range",
    says: "`Range[N][M]` holds the `Numbers` above `N` up to `M`",
    holds: () =>
      small.every((N) =>
        small.every((M) => N >= M || small.every((k) => W.range(n(N), n(M))(n(k)) === (N < k && k <= M ? n(k) : Z)))
      ),
  },
  {
    term: "Tuple",
    says: "a `Tuple` of `N` entries has `Interval[N]` as its `Domain`",
    holds: () =>
      tiny.every((N) => {
        const T = W.seq(...range(N).map(() => a));
        return W.nums().every((i) => (T(i) !== Z) === (W.interval(n(N))(i) !== Z));
      }),
  },
  {
    term: "Cardinality",
    says: "a `Set` is the `Codomain` of an `Injective` `Tuple` of length `n` exactly when it has `n` `Elements`",
    holds: () =>
      subsets.every(([T, members]) =>
        tiny.every(
          (len) =>
            tuplesOf(points, len).some((t) => injective(t) && extEq(W.cod(W.seq(...t)), T, points)) ===
            (len === members.length)
        )
      ),
  },
  {
    term: "Concatenation",
    says: "`a ⧺ b` reads `a`, then `b`; `⧺` is associative and `Puston` is its `Identity`",
    holds: () => {
      const lists = [0, 1, 2].flatMap((len) => tuplesOf([a, b], len));
      return lists.every((x) =>
        lists.every((y) => {
          const xy = W.concat(W.seq(...x), W.seq(...y));
          return (
            reads(xy, [...x, ...y]) &&
            reads(W.concat(Z, W.seq(...y)), y) &&
            reads(W.concat(W.seq(...x), Z), x) &&
            lists.every((z) => reads(W.concat(xy, W.seq(...z)), [...x, ...y, ...z]))
          );
        })
      );
    },
  },
  {
    term: "Queue",
    says: "an `Aton` that answers the `Numbers` from `N` on has `Ray[N]` as its `Domain`",
    holds: () =>
      small.every((N) => {
        const queue: Aton = (k) => (W.value(k) >= N ? a : Z);
        return W.nums().every((k) => (queue(k) !== Z) === (W.ray(n(N))(k) !== Z));
      }),
  },
  {
    term: "Scoring",
    says: "a `Tuple` of `Numbers` has its `Codomain` in `Numerals`; one holding a point does not",
    holds: () => {
      const inNumerals = (T: Aton) => [...W.nums(), ...points].every((y) => W.cod(T)(y) === Z || W.value(y) >= 0);
      return inNumerals(W.seq(n(2), n(0), n(2))) && !inNumerals(W.seq(n(1), b));
    },
  },
  {
    term: "Vector",
    says: "a `Scoring` `Tuple[N]`: `N` `Numbers` in a row",
    holds: () =>
      tiny.every((N) => {
        const V = W.seq(...range(N).map((k) => n(k * 2)));
        return W.length(V) === N && W.nums().every((i) => V(i) === Z || W.value(V(i)) >= 0);
      }),
  },
  {
    term: "Mask",
    says: "an `Injective` `Tuple[n]` into `Interval[m]` exists exactly when `m ≥ n`",
    holds: () =>
      tiny.every((len) => tiny.every((m) => tuplesOf(W.nums(m), len).some((t) => injective(t)) === m >= len)),
  },
  {
    term: "Slice",
    says: "`T.M` reads `T` at the places `M` picks, and is a `Tuple` as long as `M`",
    holds: () => {
      const T = W.seq(a, b, c);
      return tuplesOf(W.nums(3), 2)
        .filter(injective)
        .every((m) => {
          const slice = dot(T, W.seq(...m));
          return (
            reads(
              slice,
              m.map((i) => T(i))
            ) && W.length(slice) === 2
          );
        });
    },
  },
  {
    term: "Matrix",
    says: "a `Tuple` of `Tuples`: each row has `Interval` of its length as `Domain`",
    holds: () => {
      const rows = [[a, b], [c], []];
      const M = W.seq(...rows.map((row) => W.seq(...row)));
      return rows.every((row, i) => W.length(M(n(i))) === row.length && reads(M(n(i)), row));
    },
  },
  {
    term: "Flat",
    says: "`⊕[M]` joins the rows of `M` end to end",
    holds: () => {
      const rows = [[a, b], [c], [], [b]];
      const flat = rows.map((row) => W.seq(...row)).reduce((x, y) => W.concat(x, y), Z);
      return reads(flat, rows.flat());
    },
  },
];
