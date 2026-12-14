import { PLUS, tuple, U } from "../functions";
import type { Integer } from "../NumberWorld";
import { INTEGER_ZERO, ints, R, signed, W } from "./consts";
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
];
