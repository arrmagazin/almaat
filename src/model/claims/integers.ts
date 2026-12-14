import { tuple, Z } from "../functions";
import { ints, n, R, range, signed, small, tiny, W } from "./consts";
import type { Claim } from "./index";

// The Integers page: pairs of Numbers of `W`, and the Integers `ints` of `R`.

export const INTEGERS_CLAIMS: readonly Claim[] = [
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
