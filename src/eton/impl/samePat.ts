import type { Pat } from "../types";

/** Whether two patterns are of one kind: the terms of two `is` patterns are compared apart. */
export function samePat(p: Pat, q: Pat): boolean {
  return p.p === q.p && (p.p !== "parts" || p.n === (q as { n: number }).n);
}
