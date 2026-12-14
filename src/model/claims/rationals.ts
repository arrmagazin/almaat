import { PLUS, tuple, U } from "../functions";
import type { Integer } from "../NumberWorld";
import {
  cmp,
  eq,
  type Fraction,
  fr,
  INTEGER_ZERO,
  ints,
  over,
  plus,
  points,
  R,
  signed,
  times,
  W,
  ZERO,
} from "./consts";
import type { Claim } from "./index";

// The Rational Numbers page: Ratios of the Integers `ints`, multiplied out in `R`.

type Ratio = readonly [Integer, Integer];
/** Ratio: `(p, q), ![q IS 0]`, of the Integers `xs`. */
const ratiosOf = (xs: readonly Integer[]): Ratio[] =>
  xs.flatMap((p) => xs.filter((q) => !R.integerSame(q, INTEGER_ZERO)).map((q) => [p, q] as const));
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
    W.integerLt(q, INTEGER_ZERO)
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

/** A Complex `(a, b)` over exact fractions, and Complex Arithmetic part by part. */
type Complex = readonly [Fraction, Fraction];
const neg = ([n, d]: Fraction) => fr(-n, d);
const real = (r: Fraction): Complex => [r, ZERO];
const I: Complex = [ZERO, fr(1)];
const cEq = (x: Complex, y: Complex) => eq(x[0], y[0]) && eq(x[1], y[1]);
const cAdd = ([a, b]: Complex, [c, d]: Complex): Complex => [plus(a, c), plus(b, d)];
const cTimes = ([a, b]: Complex, [c, d]: Complex): Complex => [
  plus(times(a, c), neg(times(b, d))),
  plus(times(a, d), times(b, c)),
];
const conjugate = ([a, b]: Complex): Complex => [a, neg(b)];
const cOver = ([a, b]: Complex, [c, d]: Complex): Complex => {
  const m = plus(times(c, c), times(d, d));
  return [over(plus(times(a, c), times(b, d)), m), over(plus(times(b, c), neg(times(a, d))), m)];
};
const parts = [fr(-1), ZERO, fr(1, 2), fr(2)];
const complexes: Complex[] = parts.flatMap((a) => parts.map((b) => [a, b] as const));

export const RATIONALS_CLAIMS: readonly Claim[] = [
  {
    term: "Ratio",
    says: "`p / q` is the `Tuple` `(p, q)` of two `Integers`, and `q IS 0` picks out exactly the `Integers` of value `0`",
    holds: () =>
      ratios.every(([p, q]) => {
        const [P, Q] = [R.integer(...p), R.integer(...q)];
        return tuple(P, Q)(U) === P && tuple(P, Q)(PLUS) === Q;
      }) && ints.every((q) => R.integerSame(q, INTEGER_ZERO) === (signed(q) === 0)),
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
        ([r]) => !R.integerSame(r, INTEGER_ZERO)
      ),
  },
  {
    term: "Complex",
    says: "`(a, b)` answers its `Re` `a` at `0` and its `Im` `b` at `1`",
    holds: () => points.every((x) => points.every((y) => tuple(x, y)(U) === x && tuple(x, y)(PLUS) === y)),
  },
  {
    term: "Imaginary Unit",
    says: "`i · i IS (−1, 0)`, and no `Rational` squares to a negative",
    holds: () => cEq(cTimes(I, I), real(fr(-1))) && parts.every((r) => cmp(times(r, r), ZERO) >= 0),
  },
  {
    term: "Conjugate",
    says: "`z · z*` is a `Rational` not below `0`, and `0` only for `(0, 0)`",
    holds: () =>
      complexes.every((z) => {
        const [m, im] = cTimes(z, conjugate(z));
        return eq(im, ZERO) && cmp(m, ZERO) >= 0 && eq(m, ZERO) === cEq(z, real(ZERO));
      }),
  },
  {
    term: "Complex Arithmetic",
    says: "on `(r, 0)` it is `Rational Arithmetic`; `+` and `·` are associative and commutative, `·` distributes over `+`, and `(z / w) · w IS z`",
    holds: () =>
      parts.every((r) =>
        parts.every(
          (s) =>
            cEq(cAdd(real(r), real(s)), real(plus(r, s))) &&
            cEq(cTimes(real(r), real(s)), real(times(r, s))) &&
            (eq(s, ZERO) || cEq(cOver(real(r), real(s)), real(over(r, s))))
        )
      ) &&
      complexes.every((x) =>
        complexes.every(
          (y) =>
            cEq(cAdd(x, y), cAdd(y, x)) &&
            cEq(cTimes(x, y), cTimes(y, x)) &&
            (cEq(y, real(ZERO)) || cEq(cTimes(cOver(x, y), y), x)) &&
            complexes.every(
              (z) =>
                cEq(cAdd(cAdd(x, y), z), cAdd(x, cAdd(y, z))) &&
                cEq(cTimes(cTimes(x, y), z), cTimes(x, cTimes(y, z))) &&
                cEq(cTimes(x, cAdd(y, z)), cAdd(cTimes(x, y), cTimes(x, z)))
            )
        )
      ),
  },
];
