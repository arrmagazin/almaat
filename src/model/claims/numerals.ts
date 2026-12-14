import { type Aton, dot, extEq, PLUS, TOP, tuple, U, Z } from "../functions";
import { a, ints, maps, n, points, R, range, S, signed, small, tiny, W } from "./consts";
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
];
