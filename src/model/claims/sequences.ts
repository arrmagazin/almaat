import { type Aton, dot, extEq, tuplesOf, Z } from "../functions";
import { a, b, c, n, points, range, small, subsets, tiny, W } from "./consts";
import type { Claim } from "./index";

// The Sequences page, on the Numbers of `W`.

/** The entries of `t` are all different. */
const injective = (t: readonly Aton[]) => new Set(t).size === t.length;
/** A list's entry `i`, or `Z` past its end. */
const at = (xs: readonly Aton[], i: number) => xs[i] ?? Z;
/** The Tuple of `xs` reads `xs` at every Number. */
const reads = (T: Aton, xs: readonly Aton[]) => W.nums().every((i) => T(i) === at(xs, W.value(i)));

export const SEQUENCES_CLAIMS: readonly Claim[] = [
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
