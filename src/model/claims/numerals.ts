import { type Aton, dot, extEq, PLUS, TOP, tuple, tuplesOf, U, Z } from "../functions";
import { type Integer, NumberWorld } from "../NumberWorld";
import { a, b, c, maps, points, S, subsets } from "./consts";
import type { Claim } from "./index";

// Numbers up to 24 cover the sums and products below; `R`, up to 200, the cross-products of Rational
// Arithmetic over Integers. A Number reads by its value in either world, so the order `<`, whose formula
// tries every Number below the limit, runs in `W`. `small` and `tiny` keep the loops short.
const W = new NumberWorld(24);
const R = new NumberWorld(200);
const n = (k: number) => W.num(k);
const range = (k: number) => Array.from({ length: k }, (_, i) => i);
const small = range(9);
const tiny = range(4);
/** Every Tuple of `length` over `xs`. */
const injective = (t: readonly Aton[]) => new Set(t).size === t.length;
/** A list's entry `i`, or `Z` past its end. */
const at = (xs: readonly Aton[], i: number) => xs[i] ?? Z;
/** The Tuple of `xs` reads `xs` at every Number. */
const reads = (T: Aton, xs: readonly Aton[]) => W.nums().every((i) => T(i) === at(xs, W.value(i)));
/** Integers `Integer[p][q]` for `p`, `q` up to 2, so the values −2 to 2, most by several pairs. */
const ints: Integer[] = range(3).flatMap((p) => range(3).map((q) => [R.num(p), R.num(q)] as const));
const ZERO: Integer = [U, U];
const signed = ([p, q]: Integer) => R.value(p) - R.value(q);
type Ratio = readonly [Integer, Integer];
/** Ratio: `(p, q), ![q IS 0]`, of the Integers `xs`. */
const ratiosOf = (xs: readonly Integer[]): Ratio[] =>
  xs.flatMap((p) => xs.filter((q) => !R.integerSame(q, ZERO)).map((q) => [p, q] as const));
const ratios = ratiosOf(ints);
/** The Ratios of `−1`, `0` and `1`: the second operand of Rational Arithmetic, to keep the products small. */
const units = ratiosOf(ints.filter(([p, q]) => R.value(p) < 2 && R.value(q) < 2));
/** `p / q` holds the fraction `n / d`: `p · d` and `n · q` agree as signed values. */
const isFraction = ([p, q]: Ratio, n: number, d: number) => signed(p) * d === n * signed(q);
const known = new Map<string, boolean>();
/** Proportion: `≃ <r,s> { (p, q) | * -> p · s IS r · q | Z }`, by Integer Arithmetic. */
const equivalent = (x: Ratio, y: Ratio) => {
  const key = [...x, ...y].flatMap((i) => i.map((k) => R.value(k))).join();
  const hit = known.get(key);
  if (hit !== undefined) return hit;
  const holds = R.integerSame(R.integerTimes(x[0], y[1]), R.integerTimes(y[0], x[1]));
  known.set(key, holds);
  return holds;
};
/** `p / q < r / s ⟺ p · s < r · q` for `q`, `s` above `0`; a Ratio with a negative second is first read as `(−p) / (−q)`. */
const below = (x: Ratio, y: Ratio) => {
  const up = ([p, q]: Ratio): Ratio =>
    W.integerLt(q, ZERO)
      ? [
          [p[1], p[0]],
          [q[1], q[0]],
        ]
      : [p, q];
  const [[p, q], [r, s]] = [up(x), up(y)];
  return W.integerLt(W.integerTimes(p, s), W.integerTimes(r, q));
};
/** Rational Arithmetic, each formula over Integers. */
const plusRatio = ([p, q]: Ratio, [r, s]: Ratio): Ratio => [
  R.integerAdd(R.integerTimes(p, s), R.integerTimes(r, q)),
  R.integerTimes(q, s),
];
const timesRatio = ([p, q]: Ratio, [r, s]: Ratio): Ratio => [R.integerTimes(p, r), R.integerTimes(q, s)];
const overRatio = ([p, q]: Ratio, [r, s]: Ratio): Ratio => [R.integerTimes(p, s), R.integerTimes(q, r)];
/** `op` keeps `Proportion` and gives the fraction `exact` asks for, on every `y` that `ok` lets in. */
const respects = (
  op: (x: Ratio, y: Ratio) => Ratio,
  exact: (a: number, b: number, c: number, d: number) => readonly [number, number],
  ok: (y: Ratio) => boolean
) =>
  ratios.every((x) =>
    units
      .filter(ok)
      .every(
        (y) =>
          isFraction(op(x, y), ...exact(signed(x[0]), signed(x[1]), signed(y[0]), signed(y[1]))) &&
          ratios.every((x2) => !equivalent(x, x2) || equivalent(op(x, y), op(x2, y)))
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
    term: "less than",
    says: "with `c` over every `Aton`, `Z` too, the image gains `a.Z`, which is no `Number`: `<` on `Numbers` is unchanged",
    holds: () =>
      small.every((x) =>
        small.every((y) => {
          /** `(Numerals ∖ @[U])[k]`: `k` for a `Number` other than `0`, else `Z`. */
          const kept = (k: Aton) => (W.value(k) > 0 ? k : Z);
          const image = [...W.nums(), Z, ...points].map((k) => dot(n(x), kept(k)));
          return image.some((v) => W.same(v, n(y))) === x < y && W.value(dot(n(x), Z)) < 0;
        })
      ),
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
    term: "Integer",
    says: "`Integer[p][q] < Integer[r][s] ⟺ p + s < r + q` is the order of `p − q` and `r − s`, and total",
    holds: () =>
      ints.every((x) =>
        ints.every(
          (y) =>
            W.integerLt(x, y) === signed(x) < signed(y) &&
            [W.integerLt(x, y), R.integerSame(x, y), W.integerLt(y, x)].filter(Boolean).length === 1
        )
      ),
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
              const sum = W.integer(...W.integerAdd([n(p), n(q)], [n(r), n(s)]));
              const product = W.integer(...W.integerTimes([n(p), n(q)], [n(r), n(s)]));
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
    says: "`p / q` is the `Tuple` `(p, q)` of two `Integers`, and `q IS 0` picks out exactly the `Integers` of value `0`",
    holds: () =>
      ratios.every(([p, q]) => {
        const [P, Q] = [R.integer(...p), R.integer(...q)];
        return tuple(P, Q)(U) === P && tuple(P, Q)(PLUS) === Q;
      }) && ints.every((q) => R.integerSame(q, ZERO) === (signed(q) === 0)),
  },
  {
    term: "Proportion",
    says: "`≃` is an `Equivalence` of `Ratios` of `Integers`: reflexive, symmetric, transitive",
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
    says: "`Rational[p][q]` holds `(r, s)` exactly when `r / s` and `p / q` are one fraction, signs included",
    holds: () =>
      ratios.every((x) => ratios.every((y) => equivalent(x, y) === isFraction(y, signed(x[0]), signed(x[1])))),
  },
  {
    term: "Rational",
    says: "`Integer` `n` is `Rational[n][1]`, and the order of `Rationals`, negative seconds first turned, is the order of fractions and total",
    holds: () =>
      ints.every((i) => ratios.every((y) => equivalent([i, [R.num(1), U]], y) === isFraction(y, signed(i), 1))) &&
      ratios.every((x) =>
        ratios.every(
          (y) =>
            below(x, y) === signed(x[0]) / signed(x[1]) < signed(y[0]) / signed(y[1]) &&
            [below(x, y), equivalent(x, y), below(y, x)].filter(Boolean).length === 1
        )
      ),
  },
  {
    term: "Rational Arithmetic",
    says: "on `Ratios` of `Integers`, `+`, `·` and `/` give the sum, product and quotient, and keep `Proportion`",
    holds: () =>
      respects(
        plusRatio,
        (a, b, c, d) => [a * d + c * b, b * d],
        () => true
      ) &&
      respects(
        timesRatio,
        (a, b, c, d) => [a * c, b * d],
        () => true
      ) &&
      respects(
        overRatio,
        (a, b, c, d) => [a * d, b * c],
        ([r]) => !R.integerSame(r, ZERO)
      ),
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
