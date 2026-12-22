// Reads a normal form back as a `Number`: the inverse of `numeral`.

import type { Term } from "../types";

/** How many times a normal form composes `Next`: `U` or `{ x ➔ x }` is 0, a digit is itself; `undefined` for any other text. */
export function countOf(t: Term): number | undefined {
  if (t.t === "ref")
    return t.name === "U" ? 0 : t.name === "Next" ? 1 : /^\d+$/.test(t.name) ? Number(t.name) : undefined;
  if (t.t !== "lit" || t.clauses.length !== 1 || t.clauses[0].pat.p !== "any") return undefined;
  let k = 0;
  let b = t.clauses[0].body;
  for (; b.t === "app" && b.fn.t === "ref" && b.fn.name === "Next"; b = b.arg) k++;
  return b.t === "var" && b.up === 0 && b.part === undefined ? k : undefined;
}
