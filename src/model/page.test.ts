import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Formula, Formulas, Heading, Note, Page, Rule, Term } from "./page";
import { parsePage } from "./parsePage";

const DIR = join(import.meta.dir, "../../docs/01-math");
const pages = readdirSync(DIR, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".md"))
  .map((f) => [f, readFileSync(join(DIR, f), "utf8")] as const);

describe("every 01-math page round-trips through its entities", () => {
  for (const [file, markdown] of pages) {
    test(file, () => {
      const page = parsePage(markdown);
      expect(String(page)).toBe(markdown);
      expect(page.terms.length).toBe(markdown.match(/^: /gm)?.length ?? 0);
    });
  }
});

describe("the entities of the Aton page", () => {
  const page = parsePage(readFileSync(join(DIR, "00-aton.md"), "utf8"));
  const term = (name: string) => page.terms.find((t) => t.name === name);

  test("a term holds its gloss, definition and formula", () => {
    expect(term("Puston")?.gloss).toBe(" (short `Z`)");
    expect(term("Puston")?.definition).toBe("`Aton` that *always* responds with itself.");
    expect(term("Puston")?.formulas.map((f) => f.code)).toEqual(["Z { * -> Z }"]);
  });

  test("a formula keeps its tail, a term its notes", () => {
    expect(term("Law")?.formulas.map((f) => f.tail)).toEqual([" — infix `D :: E<D>`", " — infix `D<p> :: E<D<p>>`"]);
    expect(term("Nil")?.notes).toHaveLength(1);
  });
});

test("a page built in code renders as markdown", () => {
  const page = new Page(
    "Demo",
    "A demo page.",
    ["math", "demo"],
    [
      new Heading(2, "Start"),
      new Term("Proston", " (short `U`)", "`Aton` that *always* responds with `Arg`.", [
        new Formulas([new Formula("U { * -> * }")]),
        new Note("the universal `Identity`."),
      ]),
      new Rule(),
    ]
  );
  expect(String(page)).toBe(
    '---\ntitle: "Demo"\ndescription: "A demo page."\nkeywords: [math, demo]\n---\n## Start\n\nProston (short `U`)\n: `Aton` that *always* responds with `Arg`.\n\n> `U { * -> * }`\n\n*NOTE*: the universal `Identity`.\n\n---\n'
  );
  expect(String(parsePage(String(page)))).toBe(String(page));
});
