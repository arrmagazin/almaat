import { type Aton, diff, elementOf, literal, setOf, subsetOf, TOP, truth, tuplesOf, U, Z } from "../functions";
import { NumberWorld } from "../NumberWorld";
import { SetWorld } from "../SetWorld";
import {
  cluster,
  cmp,
  collections,
  eq,
  fr,
  fractionOf,
  type Measure,
  measureOn,
  membersOf,
  nonIntersecting,
  ONE,
  over,
  plus,
  points,
  probability,
  q,
  subsetList,
  sum,
  times,
  world,
  ZERO,
} from "./consts";
import type { Claim } from "./index";

// The Probability page on the three points as Outcomes: the SampleSpace `Ω = {a, b, c}`, its 8
// Events (the world's subsets), and every Probability Measure that weighs the Outcomes by 0, 1 or 2.
// A Probability is an Aton, one per reduced fraction: `ℚ`'s arithmetic is checked on 06-arithmetic.

// The SampleSpace, its Events and the Set algebra on them, every result read back as a world literal.
const Ω = subsetList[subsetList.length - 1];
const events = subsetList;
const ev = (A: Aton) => world.set(...points.filter((x) => elementOf(A)(x) === U));
const and = (A: Aton, B: Aton) => ev(world.intersect(A, B));
const or = (A: Aton, B: Aton) => ev(world.union(A, B));
const not = (A: Aton) => ev(diff(Ω, A));
const clusters = collections.filter((K) => cluster(K, Ω));

const measureOf = (w: readonly number[]) => measureOn(points, w);
const weights = tuplesOf([0, 1, 2], 3).filter((w) => w.some(Boolean));
const measures = weights.map(measureOf);
/** Conditional Probability: `Pc <B> { A -> P[A ∩ B] / P[B] }, P[B] > 0`. */
const Pc =
  (P: Measure, B: Aton): Measure =>
  (A) =>
    over(P(and(A, B)), P(B));
const positive = (P: Measure) => events.filter((B) => cmp(P(B), ZERO) > 0);
const each2 = (f: (A: Aton, B: Aton) => boolean) => events.every((A) => events.every((B) => f(A, B)));
/** The four axioms and their consequences, on `P`. */
const axioms = (P: Measure) =>
  events.every((A) => cmp(P(A), ZERO) >= 0 && probability(q(P(A))) !== Z) &&
  eq(P(Ω), ONE) &&
  each2((A, B) => and(A, B) !== Z || eq(P(or(A, B)), plus(P(A), P(B)))) &&
  collections.filter((K) => nonIntersecting(K)).every((K) => eq(P(ev(world.join(world.set(...K)))), sum(K.map(P))));

// Tuples of Probabilities.
const W = new NumberWorld(8);
const halves = [ZERO, fr(1, 2), ONE].map(q);
/** Stochastic Vector: `StochasticVector ∈ Tuple[n], COD ⊆ Probability, Σi ∈ Interval[n]: SV[i] = 1`. */
const isStochastic = (V: Aton, len: number) =>
  W.isTuple(V, len) &&
  subsetOf(W.cod(V), probability, [...halves, ...W.nums()]) &&
  eq(sum(W.nums(len).map((i) => fractionOf(V(i)) ?? fr(-1))), ONE);
/** Point Mass: `δ <a> { A -> { U | Z -> 1 | 0 }[a ∈ A] }`. */
const delta =
  (a: Aton): Aton =>
  (A) =>
    truth(subsetOf(A, Ω, points))(literal([U, () => q(ONE)], [Z, () => q(ZERO)])(elementOf(A)(a)));
/** Support: `Support <D,K> { A -> (A ∈ K ∧ D[A] > 0)[A] }`, as its Events. */
const support = (P: Measure, K: readonly Aton[]) => {
  const KS = setOf(...K);
  const S: Aton = (A) => truth(KS(A) !== Z && cmp(P(A), ZERO) > 0)(A);
  return events.filter((A) => S(A) !== Z);
};

export const PROBABILITY_CLAIMS: readonly Claim[] = [
  {
    term: "SampleSpace",
    says: "the `Outcomes` of a `SampleSpace` are mutually exclusive: their `Tons` are a `Cluster` of it",
    holds: () =>
      cluster(
        points.map((x) => world.set(x)),
        Ω
      ),
  },
  {
    term: "Outcome",
    says: "an `Outcome` is an `Element` of the `SampleSpace`; another point is not",
    holds: () => {
      const d: Aton = () => d;
      return points.every((x) => elementOf(Ω)(x) === U) && elementOf(Ω)(d) === Z;
    },
  },
  {
    term: "Event",
    says: "`Events` are closed under `∩`, `∪` and `∁`; mutually exclusive is `A ∩ B IS Z`, a complete group is a `Cluster`",
    holds: () =>
      each2(
        (A, B) =>
          [and(A, B), or(A, B), not(A)].every((E) => subsetOf(E, Ω, points)) &&
          (and(A, B) === Z) === !membersOf(A).some((x) => membersOf(B).includes(x))
      ) && clusters.every((K) => points.every((x) => K.filter((A) => elementOf(A)(x) === U).length === 1)),
  },
  {
    term: "Context",
    says: "a `Tuple` of `Outcomes` or `Z` is a `Context`; a `Tuple` holding another point is not",
    holds: () => {
      const d: Aton = () => d;
      const isContext = (c: Aton) => c === Z || (W.isTuple(c, W.length(c)) && subsetOf(W.cod(c), Ω, [...points, d]));
      return (
        [1, 2].every((k) => tuplesOf(points, k).every((t) => isContext(W.seq(...t)))) &&
        isContext(Z) &&
        !isContext(W.seq(points[0], d))
      );
    },
  },
  {
    term: "Conditional Event",
    says: "`(c, A)` reads back its `Context` at `0` and its `Event` at `1`",
    holds: () =>
      tuplesOf(points, 2).every((t) =>
        events
          .filter((A) => A !== Z)
          .every((A) => {
            const c = W.seq(...t);
            const ce = W.seq(c, A);
            return ce(W.num(0)) === c && ce(W.num(1)) === A;
          })
      ),
  },
  {
    term: "CompleteGroup",
    says: "`CompleteGroup[c][K]` holds exactly the `(c, A)` for `A ∈ K`, and each `Outcome` is in exactly one of its `Events`",
    holds: () => {
      const c = W.seq(points[0]);
      return clusters.every((K) => {
        const pairs = events.filter((A) => A !== Z).map((A) => W.seq(c, A));
        const cw = new SetWorld([...pairs, ...events]);
        const KS = setOf(...K);
        const G = cw.COD((A) => (KS(A) === Z ? Z : W.seq(c, A)));
        return (
          pairs.every((p) => (G(p) !== Z) === K.includes(p(W.num(1)))) &&
          points.every((x) => K.filter((A) => elementOf(A)(x) === U).length === 1)
        );
      });
    },
  },
  {
    term: "Probability",
    says: "`Probability` holds exactly the `Rationals` from `0` to `1`",
    holds: () =>
      [-2, -1, 0, 1, 2, 3].every((n) =>
        [1, 2, 3].every((d) => (probability(q(fr(n, d))) !== Z) === (n >= 0 && n <= d))
      ),
  },
  {
    term: "Probability Measure / P",
    says: "a measure by `Outcome` weights meets the four axioms and every rule derived from them",
    holds: () =>
      measures.every(
        (P) =>
          axioms(P) &&
          eq(P(Z), ZERO) &&
          events.every((A) => eq(P(not(A)), plus(ONE, times(fr(-1), P(A))))) &&
          each2(
            (A, B) =>
              (!subsetOf(A, B, points) || cmp(P(A), P(B)) <= 0) &&
              eq(P(or(A, B)), plus(plus(P(A), P(B)), times(fr(-1), P(and(A, B)))))
          ) &&
          events.every((A) => eq(P(A), sum(membersOf(A).map((x) => P(world.set(x))))))
      ) && events.every((A) => eq(measureOf([1, 1, 1])(A), fr(membersOf(A).length, 3))),
  },
  {
    term: "Probability Space",
    says: "`(SampleSpace, P)` reads back `Ω` and `P`",
    holds: () => {
      const P: Aton = (A) => q(measures[0](A));
      const space = W.seq(Ω, P);
      return space(W.num(0)) === Ω && space(W.num(1)) === P;
    },
  },
  {
    term: "Normalization",
    says: "the `Probabilities` over a `Cluster` of `Ω` sum to `1`; over two overlapping `Events` they need not",
    holds: () => {
      const [ab, bc] = [world.set(points[0], points[1]), world.set(points[1], points[2])];
      return (
        measures.every((P) => clusters.every((K) => eq(sum(K.map(P)), ONE))) &&
        !eq(sum([ab, bc].map(measureOf([1, 1, 1]))), ONE)
      );
    },
  },
  {
    term: "Probability Distribution / PD",
    says: "`P` cut to a `Cluster` is a `PD`; a `PD` over the `Tons` gives `P` by summation",
    holds: () =>
      measures.every(
        (P) =>
          clusters.every((K) => K.every((A) => probability(q(P(A))) !== Z) && eq(sum(K.map(P)), ONE)) &&
          events.every((A) => eq(P(A), sum(membersOf(A).map((x) => P(world.set(x))))))
      ),
  },
  {
    term: "Stochastic Vector",
    says: "a `Tuple` of `Probabilities` is a `Stochastic Vector` exactly when its entries sum to `1`",
    holds: () =>
      [1, 2, 3].every((len) =>
        tuplesOf(halves, len).every(
          (t) => isStochastic(W.seq(...t), len) === eq(sum(t.map((x) => fractionOf(x) ?? ZERO)), ONE)
        )
      ),
  },
  {
    term: "Stochastic Matrix",
    says: "every row of a `Stochastic Matrix` is a `Stochastic Vector`, and `π · M` is one again",
    holds: () => {
      const rows = tuplesOf(halves, 2).filter((t) => isStochastic(W.seq(...t), 2));
      return tuplesOf(rows, 2).every((M) =>
        rows.every((pi) => {
          const v = (r: readonly Aton[], i: number) => fractionOf(r[i]) ?? ZERO;
          const next = [0, 1].map((j) => q(sum([0, 1].map((i) => times(v(pi, i), v(M[i], j))))));
          return M.every((row) => isStochastic(W.seq(...row), 2)) && isStochastic(W.seq(...next), 2);
        })
      );
    },
  },
  {
    term: "Support",
    says: "`Support[P][K]` holds exactly the `Events` of `K` with non-zero `Probability`",
    holds: () =>
      measures.every((P) =>
        clusters.every((K) => events.every((A) => support(P, K).includes(A) === (K.includes(A) && cmp(P(A), ZERO) > 0)))
      ),
  },
  {
    term: "Point Mass / δ",
    says: "`δ[a]` is a `PD` over every `Cluster`, its `Support` is one `Event`, the one holding `a`, and it answers `Z` to an `Aton` that is no `Event`",
    holds: () =>
      points.every((a) => {
        const d: Aton = () => d;
        return delta(a)(TOP) === Z && delta(a)(d) === Z;
      }) &&
      points.every((a) =>
        clusters.every((K) => {
          const P = (A: Aton) => fractionOf(delta(a)(A)) ?? fr(-1);
          return eq(sum(K.map(P)), ONE) && K.filter((A) => cmp(P(A), ZERO) > 0).length === 1;
        })
      ),
  },
  {
    term: "Conditional Probability",
    says: "`Pc[B]` is a `Probability Measure` with `B` as the certain `Event`",
    holds: () => measures.every((P) => positive(P).every((B) => axioms(Pc(P, B)) && eq(Pc(P, B)(B), ONE))),
  },
  {
    term: "Chain Rule / Multiplication Rule",
    says: "`P[A₁ ∩ A₂ ∩ A₃] = P[A₁] · Pc[A₁][A₂] · Pc[A₁ ∩ A₂][A₃]` where the conditions have non-zero `Probability`",
    holds: () =>
      measures.every((P) =>
        positive(P).every((A1) =>
          events.every(
            (A2) =>
              cmp(P(and(A1, A2)), ZERO) === 0 ||
              events.every((A3) =>
                eq(P(and(and(A1, A2), A3)), times(times(P(A1), Pc(P, A1)(A2)), Pc(P, and(A1, A2))(A3)))
              )
          )
        )
      ),
  },
  {
    term: "Law of Total Probability / LTP",
    says: "`P[A] = ΣB ∈ Support[P][K]: Pc[B][A] · P[B]` over every `Cluster`",
    holds: () =>
      measures.every((P) =>
        clusters.every((K) => events.every((A) => eq(P(A), sum(support(P, K).map((B) => times(Pc(P, B)(A), P(B)))))))
      ),
  },
  {
    term: "Bayes' Theorem",
    says: "`Pc[B][A] = Pc[A][B] · P[A] / P[B]` where `P[A]` and `P[B]` are not zero, with `P[B] = ΣH ∈ Support[P][K]: Pc[H][B] · P[H]`",
    holds: () =>
      measures.every(
        (P) =>
          positive(P).every((A) => positive(P).every((B) => eq(Pc(P, B)(A), over(times(Pc(P, A)(B), P(A)), P(B))))) &&
          clusters.every((K) => events.every((B) => eq(P(B), sum(support(P, K).map((H) => times(Pc(P, H)(B), P(H)))))))
      ),
  },
  {
    term: "Independent Events / Independent",
    says: "`P[A ∩ B] = P[A] · P[B]` exactly when `Pc[B][A] = P[A]`; `non-intersecting` `Events` of non-zero `Probability` never are",
    holds: () =>
      measures.every((P) =>
        each2((A, B) => {
          const independent = eq(P(and(A, B)), times(P(A), P(B)));
          const apart = and(A, B) === Z && cmp(P(A), ZERO) > 0 && cmp(P(B), ZERO) > 0;
          return (cmp(P(B), ZERO) === 0 || independent === eq(Pc(P, B)(A), P(A))) && (!apart || !independent);
        })
      ),
  },
  {
    term: "Conditional Distribution / Kernel",
    says: "`Kernel[c] := Pc[c]` cut to `K` is a `PD` for every condition `c`, and meets the `Kernel` law",
    holds: () =>
      measures.every((P) =>
        clusters.every((K) =>
          positive(P).every((c) => eq(sum(K.map(Pc(P, c))), ONE) && K.every((A) => probability(q(Pc(P, c)(A))) !== Z))
        )
      ),
  },
];
