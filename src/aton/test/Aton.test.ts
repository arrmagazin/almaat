import { describe, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { Book } from "../Book";
import { defTerm } from "../impl/defTerm";
import { key } from "../impl/key";
import { print } from "../impl/print";
import { toTerm } from "../impl/toTerm";
import { Parser } from "../Parser";

const DOCS = `${import.meta.dir}/../../../docs/01-math/`;
const CORE = ["00-aton", "01-composition", "02-predicates", "03-sets"].map((p) => `${DOCS}${p}.md`);
const ALL = [DOCS.replace("/01-math/", ""), `${import.meta.dir}/../../../../gumanitarium/docs`].flatMap((d) =>
  readdirSync(d, { recursive: true }).flatMap((f) => (String(f).endsWith(".md") ? [`${d}/${f}`] : []))
);
const book = Book.fromPages(CORE);
const nf = (src: string) => String(book.aton(src).normal());
const is = (a: string, b: string) => book.aton(a).is(book.aton(b));

describe("parser", () => {
  test("every formula of the core pages parses", () => {
    expect(book.failed).toEqual([]);
    expect(book.defs.size).toBe(54);
  });

  test("infix is `op[L][R]`, but `∈`, `∉`, `∋`, `⊆` put the Arg on the left; prefix `#P` is `#.P`; a chain reads as `;`", () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    expect(k("P ∧ Q")).toBe(k("∧[P][Q]"));
    expect(k("#A[x][x]")).toBe(k(".[#][A][x][x]"));
    expect(k("#[S[x]]")).toBe(k("#[S[x]]"));
    expect(k("Id.A == A.Id == A")).toBe(k("(Id.A == A.Id) ; (A.Id == A)"));
    expect(k("x ∈ S ⟹ T ⊆ S")).toBe(k("⟹[∈[S][x]][⊆[S][T]]"));
    expect(k("S ∋ x")).toBe(k("∋[x][S]"));
  });

  test("`|S|` is `Cardinality[S]`, `Σi ∈ S: e` is `Σ[S][{ i -> e }]`, `{i < N}` is `{ i -> (i < N)[i] }`", () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    expect(k("|S ∩ T| > 0")).toBe(k(">[Cardinality[∩[S][T]]][0]"));
    expect(k("Σi ∈ S: f[i] × g[i]")).toBe(k("Σ[S][{ i -> f[i] × g[i] }]"));
    expect(k("max j: e[j]")).toBe(k("max[{ j -> e[j] }]"));
    expect(k("{i < N} ⇒ K")).toBe(k("⇒[{ i -> (i < N)[i] }][K]"));
    expect(k("{a, b}")).toBe("{a, b}");
    expect(print(toTerm(Parser.expr("(Σi ∈ S: |f[i]|) > max j: g[j]"), new Set()))).toBe(
      "(Σx ∈ S: |f[x]|) > (max x: g[x])"
    );
    expect(k("{ U | Z -> a[i] | b[i − |DOM[a]|] }")).toBe(k("{ U | Z -> a[i] | b[−[i][Cardinality[DOM[a]]]] }"));
  });

  test("the definitions of both books print and parse back to the same term", () => {
    const all = Book.fromPages(ALL);
    const globals = new Set(all.defs.keys());
    expect(all.defs.size).toBeGreaterThan(190);
    for (const [name, term] of all.defs) {
      const again = toTerm(Parser.expr(print(term)), globals);
      expect([name, key(again)]).toEqual([name, key(term)]);
    }
  });

  test("a match pairs patterns and responses by position", () => {
    expect(() => Parser.expr("{ Z | * -> Z }")).toThrow("2 patterns, 1 responses");
  });

  test("print parses back to the same term, for every definition", () => {
    const globals = new Set(book.defs.keys());
    for (const [name, term] of book.defs) {
      const again = toTerm(Parser.expr(print(term)), globals);
      expect([name, key(again)]).toEqual([name, key(term)]);
    }
  });

  test("a law is `:=` of `::` over a literal that binds its name", () => {
    const law = defTerm(Parser.def('"LeftId" :: <A> LeftId.A == A'), new Set(["LeftId"]));
    expect(print(law)).toBe("{ x -> ::[{ * -> *.x == x }] }");
  });
});

describe("α: bound names do not count", () => {
  test("`{ a -> a }`, `{ b -> b }` and `{ * -> * }` are one Aton", () => {
    expect(book.aton("{ a -> a }")).toBe(book.aton("{ * -> * }"));
    expect(book.aton("{ b -> b }")).toBe(book.aton("{ * -> * }"));
  });
  test("a free name counts", () => {
    expect(book.aton("{ a -> b }")).not.toBe(book.aton("{ a -> c }"));
  });
});

describe("β: the first matching pattern gives its response", () => {
  test("Sameness: `{ a -> {a} }[s]` is `{s}`", () => expect(nf("{ a -> {a} }[s]")).toBe("{s}"));
  test("a bound name put under a literal is not captured", () =>
    expect(nf("{ y -> { a -> { b -> a } }[y] }")).toBe("{ x -> { * -> x } }"));
  test("HINT: `U[x]` is `x`, `Z[x]` is `Z`", () => {
    expect(nf("U[x]")).toBe("x");
    expect(nf("Z[x]")).toBe("Z");
  });
  test("HINT: `#[Z]` is `Z`, `#[x]` for any other `x` is `U`", () => {
    expect(nf("#[Z]")).toBe("Z");
    expect(nf("#[U]")).toBe("U");
    expect(nf("#[{ * -> ⊤ }]")).toBe("U");
  });
  test("an open Arg leaves the pattern undecided, so the formula stays folded", () => {
    expect(nf("#[x]")).toBe("#[x]");
    expect(nf("x IS Z")).toBe("x IS Z");
  });
  test("a tuple pattern names the parts", () => {
    expect(nf("{ (a, b) -> b[a] }[(p, q)]")).toBe("q[p]");
    expect(nf("{ (a, b) | * -> a | Z }[(p, q, r)]")).toBe("Z");
  });
  test("the Logitron tables of 02-predicates.md", () => {
    expect(nf("(⊤ ∧ ⊤)[Z]")).toBe("U");
    expect(nf("(⊤ ∧ !)[U]")).toBe("Z");
    expect(nf("(! ∨ ⊤)[U]")).toBe("U");
    expect(nf("(⊤ ⟹ !)[U]")).toBe("Z");
  });
  test("`x ∈ S` is `∈[S][x]`: `U` is in `@[U]`, `⊤` is not", () => {
    expect(nf("U ∈ @[U]")).toBe("U");
    expect(nf("⊤ ∈ @[U]")).toBe("Z");
    expect(is("@[U] ∋ U", "@[U]")).toBe(true);
    expect(nf("⊤ ∉ @[U]")).toBe("U");
    expect(nf("U ∉ @[U]")).toBe("Z");
  });
  test("Composition is associative: `(A.B).C == A.(B.C)`", () => {
    expect(nf("(A.B).C")).toBe("{ * -> A[B[C[*]]] }");
    expect(book.aton("(A.B).C").is(book.aton("A.(B.C)"))).toBe(true);
  });
});

describe("η: `{ x -> f[x] }` is `f`", () => {
  test("when `x` is not free in `f`", () => {
    expect(nf("{ x -> f[x] }")).toBe("f");
    expect(nf("{ x -> { y -> g[y] } }")).toBe("{ * -> g }");
  });
  test("not when it is", () => expect(nf("{ x -> x[x] }")).toBe("{ * -> *[*] }"));
});

describe("IS: the same text, now or after conversion", () => {
  test("decided", () => {
    expect(is("U", "U")).toBe(true);
    expect(is("U", "{ a -> a }")).toBe(true);
    expect(is("U", "Z")).toBe(false);
    expect(is("x", "x")).toBe(true);
    expect(is("#[U]", "U")).toBe(true);
    expect(is("⊤", "{ * -> U }")).toBe(true);
  });
  test("undecided on an open name", () => expect(is("x", "Z")).toBeUndefined());

  test("A30: reflexive on a `divergent` Aton", () => {
    const b = new Book([]);
    for (const line of [
      '"U" := { * -> * }',
      '"Z" := { * -> Z }',
      '"⊤" := { * -> U }',
      '"IS" := <A> { A | * -> U | Z }',
      '"==" := <A,B> { * -> A[*] IS B[*] }',
      '"===" := <A,B> { * -> *[A] IS *[B] }',
      '"W" := { * -> W[*] }',
    ])
      b.define(line);
    expect(b.aton("W[x]").normal(500)).toBeUndefined();
    expect(b.aton("W[x]").is(b.aton("W[x]"))).toBe(true);
    expect(b.aton("W == W").is(b.aton("⊤"))).toBe(true);
    expect(b.aton("W === W").is(b.aton("⊤"))).toBe(true);
    expect(b.aton("W[x]").is(b.aton("Z"))).toBeUndefined();
  });
});
