import { describe, expect, test } from "bun:test";
import { CLAIMS } from "./claims/index";
import { readPages } from "./readPages";

describe("every claim holds on the model", () => {
  for (const claim of CLAIMS) test(`${claim.term}: ${claim.says}`, () => expect(claim.holds()).toBe(true));
});

test("every claim names a term of 01-math", () => {
  const terms = new Set(readPages().flatMap(([, page]) => page.terms.map((t) => t.name)));
  expect(CLAIMS.map((c) => c.term).filter((t) => !terms.has(t))).toEqual([]);
});
