import { type Aton, DOM, dot, elementOf, literal, ton, truth, tuplesOf, U, Z } from "../functions";
import { NumberWorld } from "../NumberWorld";
import {
  cluster,
  cmp,
  eq,
  type Fraction,
  fr,
  fractionOf,
  type Measure,
  measureOn,
  ONE,
  over,
  plus,
  points,
  q,
  subsetList,
  sum,
  times,
  world,
  ZERO,
} from "./consts";
import type { Claim } from "./index";

// The Randomness page on the three points as Outcomes and on their products `Ω²`, `Ω³` (a Sample).
// A Random Variable answers each Outcome with a Rational, one Aton per fraction; `{X = x}` is
// `DOM[@[x].X]`, read as the page writes it.

const W = new NumberWorld(8);
type Space = { readonly outcomes: readonly Aton[]; readonly P: Measure };
const spaceOf = (w: readonly number[]): Space => ({ outcomes: points, P: measureOn(points, w) });
const weights = tuplesOf([0, 1, 2], 3).filter((w) => w.some(Boolean));
const spaces = weights.map(spaceOf);
const minus = (x: Fraction, y: Fraction) => plus(x, times(fr(-1), y));
const Ω = subsetList[subsetList.length - 1];

/** The Random Variable answering `outcomes[i]` with `vals[i]`, and `Z` outside them. */
const rv = (outcomes: readonly Aton[], vals: readonly Fraction[]): Aton =>
  literal(...outcomes.map((x, i) => [x, () => q(vals[i])] as const), ["*", () => Z]);
const at = (X: Aton, ω: Aton) => fractionOf(X(ω)) ?? ZERO;
/** A Random Variable built pointwise from others, on the Outcomes of `S`. */
const map = (S: Space, f: (ω: Aton) => Fraction) => rv(S.outcomes, S.outcomes.map(f));
/** `COD[X]` over the Outcomes. */
const cod = (S: Space, X: Aton) => [...new Set(S.outcomes.map((ω) => X(ω)))].filter((x) => x !== Z);
/** `{X = x}`: `DOM[@[x].X]`. */
const level = (X: Aton, x: Aton) => DOM(dot(ton(x), X));
/** Expected Value: `E { X -> Σx ∈ COD[X]: x · P[{X = x}] }`. */
const E = (S: Space, X: Aton) => sum(cod(S, X).map((x) => times(fractionOf(x) ?? ZERO, S.P(level(X, x)))));
/** Variance: `Var { X -> E[(X − E[X])²] }`. */
const Var = (S: Space, X: Aton) => {
  const m = E(S, X);
  return E(
    S,
    map(S, (ω) => times(minus(at(X, ω), m), minus(at(X, ω), m)))
  );
};
/** Covariance: `Cov { (X, Y) -> E[(X − E[X]) · (Y − E[Y])] }`. */
const Cov = (S: Space, X: Aton, Y: Aton) => {
  const [mx, my] = [E(S, X), E(S, Y)];
  return E(
    S,
    map(S, (ω) => times(minus(at(X, ω), mx), minus(at(Y, ω), my)))
  );
};
const and = (A: Aton, B: Aton) => dot(A, B);
/** Every cell `{X = x} ∩ {Y = y}` has the product `Probability`. */
const independent = (S: Space, X: Aton, Y: Aton) =>
  cod(S, X).every((x) =>
    cod(S, Y).every((y) => eq(S.P(and(level(X, x), level(Y, y))), times(S.P(level(X, x)), S.P(level(Y, y)))))
  );

const rvs = (S: Space, vals: readonly number[]) =>
  tuplesOf(vals, S.outcomes.length).map((v) =>
    rv(
      S.outcomes,
      v.map((k) => fr(k))
    )
  );
const singles = (S: Space) => rvs(S, [0, 1, 2]);
const bits = (S: Space) => rvs(S, [0, 1]);

/** `Ωⁿ` with product weights, and the Sample `S[i] { ω -> X[ω[i]] }` of `X` on it. */
const power = (w: readonly number[], n: number): Space => {
  const tuples = tuplesOf(
    points.map((_, i) => i),
    n
  );
  const outcomes = tuples.map((t) => W.seq(...t.map((i) => points[i])));
  return {
    outcomes,
    P: measureOn(
      outcomes,
      tuples.map((t) => t.reduce((p, i) => p * w[i], 1))
    ),
  };
};
const sample = (Sn: Space, X: Aton, n: number) =>
  Array.from({ length: n }, (_, i) => map(Sn, (ω) => at(X, ω(W.num(i)))));
/** Sample Mean: `X̄ₙ := (1 / n) · Σi ∈ Interval[n]: S[i]`. */
const mean = (Sn: Space, S: readonly Aton[]) => map(Sn, (ω) => times(fr(1, S.length), sum(S.map((X) => at(X, ω)))));
const SAMPLE_WEIGHTS = [
  [1, 1, 1],
  [1, 2, 0],
  [2, 1, 1],
];
/** `n / d` as a square of a fraction with numerator and denominator up to 60, if any. */
const root = (x: Fraction) => {
  for (let d = 1; d <= 60; d++) for (let n = 0; n <= 60; n++) if (eq(times(fr(n, d), fr(n, d)), x)) return fr(n, d);
  return undefined;
};

export const RANDOMNESS_CLAIMS: readonly Claim[] = [
  {
    term: "Random Variable / RV",
    says: "an `Aton` from `Ω` into `ℚ` is a `Random Variable`, and its `Taxon` `{X = x}` is a `Cluster` of `Ω`",
    holds: () => {
      const d: Aton = () => d;
      const S = spaces[0];
      return singles(S).every((X) => {
        const intoQ = points.every((ω) => fractionOf(X(ω)) !== undefined) && X(d) === Z;
        const taxon = cod(S, X).map((x) => world.set(...points.filter((ω) => level(X, x)(ω) !== Z)));
        return intoQ && cluster(taxon, Ω);
      });
    },
  },
  {
    term: "Indicator Variable",
    says: "`E[1[A]] = P[A]` for every `Event` and measure, and `1[A]` answers `Z` outside `Ω`",
    holds: () =>
      spaces.every((S) =>
        subsetList.every((A) => {
          /** Indicator: `1 <A> { ω -> (ω ∈ SampleSpace)[{ U | Z -> 1 | 0 }[ω ∈ A]] }`. */
          const indicator: Aton = (ω) =>
            truth(elementOf(Ω)(ω) === U)(literal([U, () => q(ONE)], [Z, () => q(ZERO)])(elementOf(A)(ω)));
          const d: Aton = () => d;
          return (
            indicator(d) === Z &&
            eq(
              E(
                S,
                map(S, (ω) => at(indicator, ω))
              ),
              S.P(A)
            )
          );
        })
      ),
  },
  {
    term: "Distribution",
    says: "`Dist[X]` sums to `1` over `COD[X]`, each `x` taking the `Probability` of the `Outcomes` read as `x`",
    holds: () =>
      spaces.every((S) =>
        singles(S).every(
          (X) =>
            eq(sum(cod(S, X).map((x) => S.P(level(X, x)))), ONE) &&
            cod(S, X).every((x) => eq(S.P(level(X, x)), S.P(world.set(...points.filter((ω) => X(ω) === x)))))
        )
      ),
  },
  {
    term: "Joint Distribution",
    says: "summing `JointDist[X][Y]` over `y` gives `Dist[X]`; the two `Sample` entries of `Ω²` are `Independent`, an `X` with two values of non-zero `Probability` and itself are not",
    holds: () =>
      spaces.every((S) =>
        bits(S).every((X) =>
          bits(S).every((Y) =>
            cod(S, X).every((x) => eq(S.P(level(X, x)), sum(cod(S, Y).map((y) => S.P(and(level(X, x), level(Y, y)))))))
          )
        )
      ) &&
      SAMPLE_WEIGHTS.every((w) => {
        const S2 = power(w, 2);
        return singles(spaceOf(w)).every((X) => {
          const [X0, X1] = sample(S2, X, 2);
          return (
            independent(S2, X0, X1) &&
            (cod(S2, X0).filter((x) => cmp(S2.P(level(X0, x)), ZERO) > 0).length < 2 || !independent(S2, X0, X0))
          );
        });
      }),
  },
  {
    term: "Expected Value / Mean",
    says: "`E[X] = Σω: X[ω] · P[{ω}]`, linear, `E[X · Y] = E[X] · E[Y]` for `Independent` ones, and the table's Uniform, Bernoulli and Binomial",
    holds: () =>
      spaces.every(
        (S) =>
          bits(S).every((X) =>
            bits(S).every((Y) =>
              [0, 1, 2].every((a) =>
                [0, 1, 2].every((b) =>
                  eq(
                    E(
                      S,
                      map(S, (ω) => plus(times(fr(a), at(X, ω)), times(fr(b), at(Y, ω))))
                    ),
                    plus(times(fr(a), E(S, X)), times(fr(b), E(S, Y)))
                  )
                )
              )
            )
          ) && singles(S).every((X) => eq(E(S, X), sum(points.map((ω) => times(at(X, ω), S.P(world.set(ω)))))))
      ) &&
      SAMPLE_WEIGHTS.every((w) => {
        const S2 = power(w, 2);
        return singles(spaceOf(w)).every((X) => {
          const [X0, X1] = sample(S2, X, 2);
          return eq(
            E(
              S2,
              map(S2, (ω) => times(at(X0, ω), at(X1, ω)))
            ),
            times(E(S2, X0), E(S2, X1))
          );
        });
      }) &&
      eq(
        E(
          spaceOf([1, 1, 1]),
          rv(
            points,
            [1, 2, 3].map((k) => fr(k))
          )
        ),
        fr(2)
      ) &&
      SAMPLE_WEIGHTS.every((w) => {
        const p = spaceOf(w).P(world.set(points[0]));
        const X = rv(points, [ONE, ZERO, ZERO]);
        const S3 = power(w, 3);
        const binomial = map(S3, (ω) => sum(sample(S3, X, 3).map((Xi) => at(Xi, ω))));
        return eq(E(spaceOf(w), X), p) && eq(E(S3, binomial), times(fr(3), p));
      }),
  },
  {
    term: "Variance",
    says: "`Var[X] = E[X²] − E[X]²`, `Var[a · X + b] = a² · Var[X]`, `Var[X + Y] = Var[X] + Var[Y] + 2 · Cov`, and the table's Uniform, Bernoulli and Binomial",
    holds: () =>
      spaces.every(
        (S) =>
          singles(S).every(
            (X) =>
              eq(
                Var(S, X),
                minus(
                  E(
                    S,
                    map(S, (ω) => times(at(X, ω), at(X, ω)))
                  ),
                  times(E(S, X), E(S, X))
                )
              ) &&
              [0, 1, 2].every((a) =>
                eq(
                  Var(
                    S,
                    map(S, (ω) => plus(times(fr(a), at(X, ω)), fr(1)))
                  ),
                  times(fr(a * a), Var(S, X))
                )
              )
          ) &&
          bits(S).every((X) =>
            bits(S).every((Y) =>
              eq(
                Var(
                  S,
                  map(S, (ω) => plus(at(X, ω), at(Y, ω)))
                ),
                plus(plus(Var(S, X), Var(S, Y)), times(fr(2), Cov(S, X, Y)))
              )
            )
          )
      ) &&
      eq(
        Var(
          spaceOf([1, 1, 1]),
          rv(
            points,
            [1, 2, 3].map((k) => fr(k))
          )
        ),
        fr(8, 12)
      ) &&
      SAMPLE_WEIGHTS.every((w) => {
        const p = spaceOf(w).P(world.set(points[0]));
        const X = rv(points, [ONE, ZERO, ZERO]);
        const S3 = power(w, 3);
        const binomial = map(S3, (ω) => sum(sample(S3, X, 3).map((Xi) => at(Xi, ω))));
        const pq = times(p, minus(ONE, p));
        return eq(Var(spaceOf(w), X), pq) && eq(Var(S3, binomial), times(fr(3), pq));
      }),
  },
  {
    term: "Standard Deviation",
    says: "`SD[X]² = Var[X]` where the root is rational; `1[{a}]` under equal weights has `Var` `2/9`, which has none",
    holds: () =>
      spaces.every((S) =>
        singles(S).every((X) => {
          const sd = root(Var(S, X));
          return sd === undefined || eq(times(sd, sd), Var(S, X));
        })
      ) &&
      eq(Var(spaceOf([1, 1, 1]), rv(points, [ONE, ZERO, ZERO])), fr(2, 9)) &&
      root(fr(2, 9)) === undefined &&
      root(fr(1, 4)) !== undefined,
  },
  {
    term: "Covariance",
    says: "`Cov = E[X · Y] − E[X] · E[Y]`, `0` for `Independent` ones, `Cov² ≤ Var[X] · Var[Y]`; `X` and `X²` on `{−1, 0, 1}` have `Cov` `0` yet are not `Independent`",
    holds: () => {
      const S = spaceOf([1, 1, 1]);
      const X = rv(points, [fr(-1), ZERO, ONE]);
      const X2 = rv(points, [ONE, ZERO, ONE]);
      return (
        spaces.every((T) =>
          bits(T).every((A) =>
            bits(T).every(
              (B) =>
                eq(
                  Cov(T, A, B),
                  minus(
                    E(
                      T,
                      map(T, (ω) => times(at(A, ω), at(B, ω)))
                    ),
                    times(E(T, A), E(T, B))
                  )
                ) &&
                (!independent(T, A, B) || eq(Cov(T, A, B), ZERO)) &&
                cmp(times(Cov(T, A, B), Cov(T, A, B)), times(Var(T, A), Var(T, B))) <= 0
            )
          )
        ) &&
        eq(Cov(S, X, X2), ZERO) &&
        !independent(S, X, X2)
      );
    },
  },
  {
    term: "Sample",
    says: "the entries of a `Sample` on `Ωⁿ` share `Dist[X]` and are mutually `Independent`",
    holds: () =>
      SAMPLE_WEIGHTS.every((w) =>
        [2, 3].every((n) => {
          const Sn = power(w, n);
          const S1 = spaceOf(w);
          return singles(S1).every((X) => {
            const S = sample(Sn, X, n);
            const sameDist = S.every((Xi) => cod(S1, X).every((x) => eq(Sn.P(level(Xi, x)), S1.P(level(X, x)))));
            const cells = tuplesOf(cod(S1, X), n);
            const mutual = cells.every((xs) => {
              const joint = xs.reduce<Aton>(
                (A, x, i) => and(A, level(S[i], x)),
                (ω) => ω
              );
              return eq(
                Sn.P(joint),
                xs.reduce((p, x, i) => times(p, Sn.P(level(S[i], x))), ONE)
              );
            });
            return sameDist && mutual;
          });
        })
      ),
  },
  {
    term: "Sample Mean",
    says: "`E[X̄ₙ] = E[X]` and `Var[X̄ₙ] = Var[X] / n`",
    holds: () =>
      SAMPLE_WEIGHTS.every((w) =>
        [1, 2, 3].every((n) => {
          const Sn = power(w, n);
          const S1 = spaceOf(w);
          return singles(S1).every((X) => {
            const Xn = mean(Sn, sample(Sn, X, n));
            return eq(E(Sn, Xn), E(S1, X)) && eq(Var(Sn, Xn), over(Var(S1, X), fr(n)));
          });
        })
      ),
  },
  {
    term: "Law of Large Numbers / LLN",
    says: "`Var[X̄ₙ]` falls with `n`, and `P[|X̄ₙ − E[X]| ≥ ε] ≤ Var[X] / (n · ε²)` at `ε = 1/2`",
    holds: () =>
      SAMPLE_WEIGHTS.every((w) => {
        const S1 = spaceOf(w);
        return singles(S1).every((X) => {
          const vars = [1, 2, 3].map((n) => {
            const Sn = power(w, n);
            const Xn = mean(Sn, sample(Sn, X, n));
            const far = map(Sn, (ω) =>
              cmp(times(minus(at(Xn, ω), E(S1, X)), minus(at(Xn, ω), E(S1, X))), fr(1, 4)) >= 0 ? ONE : ZERO
            );
            const bound = over(Var(S1, X), times(fr(n), fr(1, 4)));
            return { v: Var(Sn, Xn), ok: cmp(E(Sn, far), bound) <= 0 };
          });
          const falls = eq(Var(S1, X), ZERO) || (cmp(vars[1].v, vars[0].v) < 0 && cmp(vars[2].v, vars[1].v) < 0);
          return falls && vars.every((x) => x.ok);
        });
      }),
  },
  {
    term: "Central Limit Theorem / CLT",
    says: "the standardized `Sample Mean` has `E` `0` and `Var` `1` at every `n`: `n · Var[X̄ₙ] = Var[X]`",
    holds: () =>
      SAMPLE_WEIGHTS.every((w) =>
        [1, 2, 3].every((n) => {
          const Sn = power(w, n);
          const S1 = spaceOf(w);
          return singles(S1).every((X) => {
            const Xn = mean(Sn, sample(Sn, X, n));
            return eq(minus(E(Sn, Xn), E(S1, X)), ZERO) && eq(times(fr(n), Var(Sn, Xn)), Var(S1, X));
          });
        })
      ),
  },
];
