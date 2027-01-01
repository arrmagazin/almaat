import type { Term } from "../types";

/** `F[a][b]` as `F` and `[a, b]`. */
export function spine(t: Term): [Term, Term[]] {
  const args: Term[] = [];
  while (t.t === "app") {
    args.unshift(t.arg);
    t = t.fn;
  }
  return [t, args];
}
