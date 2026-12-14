import { type Aton, dot, extEq, PLUS, TOP, U, Z } from "../functions";
import { a, maps, n, points, range, S, small, W } from "./consts";
import type { Claim } from "./index";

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
];
