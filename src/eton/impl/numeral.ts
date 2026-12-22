// The `Number` `k` as the model writes it: `Next` composed `k` times (docs/03-numbers/010-numerals.md).

import type { Term } from "../types";

const NEXT: Term = { t: "ref", name: "Next" };

/** `U` for 0, `Next` for 1, else `{ x ➔ Next[…Next[x]] }` with `k` calls of `Next`. */
export function numeral(k: number): Term {
  if (k === 0) return { t: "ref", name: "U" };
  if (k === 1) return NEXT;
  let body: Term = { t: "var", up: 0 };
  for (let n = 0; n < k; n++) body = { t: "app", fn: NEXT, arg: body };
  return { t: "lit", clauses: [{ pat: { p: "any" }, body }] };
}
