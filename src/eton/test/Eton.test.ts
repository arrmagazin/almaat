import { describe, expect, spyOn, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { Book } from "../Book";
import { formulasOf } from "../formulasOf";
import { defTerm } from "../impl/defTerm";
import { key } from "../impl/key";
import { print } from "../impl/print";
import { shift } from "../impl/shift";
import { subst } from "../impl/subst";
import { toTerm } from "../impl/toTerm";
import { Parser } from "../Parser";
import type { Term } from "../types";

const DOCS = `${import.meta.dir}/../../../docs`;
const CORE = [
  "01-eton/010-eton",
  "01-eton/015-compare",
  "01-eton/020-compose",
  "01-eton/030-predicates",
  "02-sets/010-sets",
  "02-sets/012-subsets",
  "02-sets/013-domains",
  "02-sets/014-properties",
  "02-sets/016-presence",
].map((p) => `${DOCS}/${p}.md`);
const ALL = readdirSync(DOCS, { recursive: true }).flatMap((f) => (String(f).endsWith(".md") ? [`${DOCS}/${f}`] : []));
const book = Book.fromPages(CORE);
const nf = (src: string) => String(book.eton(src).normal());
const is = (a: string, b: string) => book.eton(a).is(book.eton(b));

describe("parser", () => {
  test("every formula of the core pages parses", () => {
    expect(book.failed).toEqual([]);
    expect(book.defs.size).toBe(63);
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

  test("`|S|` is `Cardinality[S]`, `Σi ∈ S: e` is `Σ[S][{ i ➔ e }]`, `{i < N}` is `{ i ➔ (i < N)[i] }`", () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    expect(k("|S ∩ T| > 0")).toBe(k(">[Cardinality[∩[S][T]]][0]"));
    expect(k("Σi ∈ S: f[i] × g[i]")).toBe(k("Σ[S][{ i ➔ f[i] × g[i] }]"));
    expect(k("max j ∈ T: e[j]")).toBe(k("max[T][{ j ➔ e[j] }]"));
    expect(() => Parser.expr("max j: e[j]")).toThrow("binds over no Set");
    expect(() => Parser.expr("∃a, b: f[a][b]")).toThrow("binds over no Set");
    expect(k("{i < N} ⇒ K")).toBe(k("⇒[{ i ➔ (i < N)[i] }][K]"));
    expect(k("{a, b}")).toBe("{a, b}");
    expect(print(toTerm(Parser.expr("(Σi ∈ S: |f[i]|) > max j ∈ T: g[j]"), new Set()))).toBe(
      "(Σx ∈ S: |f[x]|) > (max x ∈ T: g[x])"
    );
    expect(print(toTerm(Parser.expr("max[{ j ➔ g[j] }]"), new Set()))).toBe("max[{ x ➔ g[x] }]");
    expect(k("{ U ➔ a[i] | * ➔ b[i − |DOM[a]|] }")).toBe(k("{ U ➔ a[i] | * ➔ b[−[i][Cardinality[DOM[a]]]] }"));
    expect(k("∀a, b ∈ S: f[a][b]")).toBe(k("∀a ∈ S: ∀b ∈ S: f[a][b]"));
    const p = (s: string) => print(toTerm(Parser.expr(s), new Set()));
    expect(p("∀a ∈ S: ∀b ∈ S: f[a][b]")).toBe("∀x, y ∈ S: f[x][y]");
    expect(p("∀a ∈ {i < n}: ∀b ∈ {i < n}: f[a][b]")).toBe("∀x, y ∈ { x ➔ (x < n)[x] }: f[x][y]");
    expect(p("∀c ∈ T: ∀a ∈ f[c]: ∀b ∈ f[a]: g[a][b]")).toBe("∀x ∈ T: ∀y ∈ f[x]: ∀z ∈ f[y]: g[y][z]");
    expect(p("∀a ∈ S: ∃b ∈ S: g[a][b]")).toBe("∀x ∈ S: ∃y ∈ S: g[x][y]");
  });

  test("`C ? A : B` is `?:[C][A][B]`: looser than a relation, tighter than `X: T`, and it prints back", () => {
    const t = (s: string) => toTerm(Parser.expr(s), new Set());
    const k = (s: string) => key(t(s));
    const ref = (name: string): Term => ({ t: "ref", name });
    const app = (fn: Term, arg: Term): Term => ({ t: "app", fn, arg });
    expect(k("C ? A : B")).toBe(key(app(app(app(ref("?:"), ref("C")), ref("A")), ref("B"))));
    expect(k("x ∈ S ? A : B")).toBe(k("(x ∈ S) ? A : B"));
    expect(k("F: C ? A : B")).toBe(k("F: (C ? A : B)"));
    expect(k("C ? A : D ? E : B")).toBe(k("C ? A : (D ? E : B)"));
    expect(print(t("(C ? A : B)[x]"))).toBe("(C ? A : B)[x]");
    for (const s of ["C ? (D ? E : F) : B", "x ∈ S ? A ∪ B : B", "F: C ? A : B"]) expect(k(print(t(s)))).toBe(k(s));
  });

  test("every definition of the book prints and parses back to the same term", () => {
    const all = Book.fromPages(ALL);
    const globals = new Set(all.defs.keys());
    expect(all.defs.size).toBeGreaterThan(200);
    expect(all.failed).toEqual([]);
    for (const [name, term] of all.defs) {
      const again = toTerm(Parser.expr(print(term)), globals);
      expect([name, key(again)]).toEqual([name, key(term)]);
    }
  });

  test("an eton fence holds formulas split by blank lines, each line continuing one, with `//` comments dropped", () => {
    const page = [
      "```sh",
      '"X" := U',
      "```",
      "```eton",
      '"A" := <x> // gloss',
      "  x",
      "// note",
      "",
      '"B" := Z',
      "```",
    ];
    expect(formulasOf(page.join("\n"))).toEqual([
      { line: 5, text: '"A" := <x>\n  x' },
      { line: 9, text: '"B" := Z' },
    ]);
    expect(new Book(formulasOf(page.join("\n")).map((f) => f.text)).failed).toEqual([]);
  });

  test("a line with no head is refused: a signature `X: T`, an equation `L := R`, or any expression", () => {
    for (const line of ["P: PowerSet[SampleSpace] ⇒ Probability", "(a, b) + (c, d) := (a + c, b + d)", "U[x]"])
      expect(() => Parser.def(line)).toThrow("no head");
    expect(new Book(["U[x]"]).failed).toEqual([{ line: "U[x]", error: expect.stringContaining("no head") }]);
    expect(Parser.def('"Unary" :: <S> Unary: S ⇒ S').kind).toBe("law");
    expect(Parser.def("E { X ➔ X }")).toMatchObject({ kind: "define", name: "E" });
  });

  test("top-level commas join as `;`; `−b`, `√x`, `x²` and `x⁻¹`", () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    const body = (line: string) => {
      const def = Parser.def(line);
      return def.kind === "define" ? key(toTerm(def.formula.body, new Set(), [new Map(), new Map()])) : def.kind;
    };
    expect(body('"Eq" := <O, S> R[O][S], T[O][S]')).toBe(body('"Eq" := <O, S> R[O][S] ; T[O][S]'));
    expect(k("(a, −b)")).toBe(k("(a, 0 − b)"));
    expect(k("√n × (x − m)²")).toBe(k("×[√[n]][↑[−[x][m]][2]]"));
    expect(k("W[u]⁻¹")).toBe(k("⁻¹[W[u]]"));
    expect(k("Aₙ₋₁")).toBe("Aₙ₋₁");
  });

  test("a match pairs each pattern with its response by `➔`; a split one leads its first arm with `|` too", () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    expect(k("{\n  | Z ➔ U\n  | x ➔ x\n}")).toBe(k("{ Z ➔ U | x ➔ x }"));
    expect(() => Parser.expr("{ Z ➔ U | * }")).toThrow("expected '➔'");
    expect(() => Parser.expr("{ x -> x }")).toThrow();
  });

  test("a match ends with `*` or a new name, so every Arg gets a response", () => {
    expect(() => book.eton("{ Z ➔ U | U ➔ Z }")).toThrow("a Match ends with `*`");
    expect(() => book.eton("{ (a, b) ➔ a }")).toThrow("a Match ends with `*`");
    expect(String(book.eton("{ (a, b) ➔ a | * ➔ Z }[U]").normal())).toBe("Z");
  });

  test("a pattern name binds the Arg; a defined one matches its Eton, unless it is the one pattern", () => {
    const b = new Book(['"U" := { x ➔ x }', '"Z" := { x ➔ Z }', '"i" := (0, 1)']);
    expect(String(b.eton("{ i ➔ i }[Z]").normal())).toBe("Z");
    expect(String(b.eton("{ i ➔ U | * ➔ Z }[i]").normal())).toBe("U");
    expect(String(b.eton("{ Z ➔ U | * ➔ Z }[U]").normal())).toBe("Z");
    expect(String(b.eton("{ Z ➔ { Z ➔ U | * ➔ Z } }[i][i]").normal())).toBe("U");
    expect(String(b.eton("{i < N}"))).toBe(String(b.eton("{ i ➔ (i < N)[i] }")));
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
    expect(print(law)).toBe("{ x ➔ ::[{ y ➔ y.x == x }] }");
  });

  test('an operator head names its operand: `"A⁻¹" :: law` is `"⁻¹" :: <A> law`, and `A⁻¹` is its bound name', () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    const law = Parser.def('"A⁻¹" :: A⁻¹.A == DOM[A] ; A.A⁻¹ == COD[A]');
    expect(law.name).toBe("⁻¹");
    expect(print(defTerm(law, new Set(["⁻¹"])))).toBe("{ x ➔ ::[{ y ➔ y.x == DOM[x] ; x.y == COD[x] }] }");
    expect(k("Next⁻¹.n")).toBe(k("⁻¹[Next].n"));
    expect(book.defs.has("⁻¹")).toBe(true);
  });

  test('a law binds its name in short use too: `A^U` under `"Iterate" ::` applies the bound name', () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    const law = defTerm(Parser.def('"Iterate" :: A^U IS U'), new Set(["Iterate"]));
    expect(print(law)).toBe("::[{ x ➔ x[A][U] IS U }]");
    expect(k("A^n")).toBe(k("Iterate[A][n]"));
  });

  test("an arg with a law `<a ∈ T>` guards a `:=` and joins a `::`; any other form is refused", () => {
    const k = (s: string) => {
      const d = Parser.def(s);
      return key(defTerm(d, new Set([d.name])));
    };
    expect(k('"F" := <a ∈ T> e')).toBe(k('"F" := <a> (a ∈ T)[e]')); // the example of 000-notation.md
    expect(k('"F" := <a ∈ T, b ⊆ a> b')).toBe(k('"F" := <a, b> (a ∈ T ; b ⊆ a)[b]'));
    expect(k('"F" := <a ∈ T, b> b')).not.toBe(k('"F" := <a, b ∈ T> b'));
    expect(k('"M" :: <S ⊆ U> M ∈ S')).toBe(k('"M" :: <S> S ⊆ U ; M ∈ S'));
    expect(k('"F" := <b ∉ T, a ∋ b> a')).toBe(k('"F" := <b, a> (b ∉ T ; b ∈ a)[a]'));
    expect(k('"M" :: <O :: Associative> M ∈ O')).toBe(k('"M" :: <O> Hold[Associative][O] ; M ∈ O'));
    expect(k('"F" := <b, a ∈ T[b] ∪ (V > W)> a')).toBe(k('"F" := <b, a> (a ∈ T[b] ∪ (V > W))[a]'));
    for (const line of [
      '"F" := <a: T, b> b',
      '"F" := <a ∈ > a',
      '"F" := <a ∈ T[b], b> a',
      '"F" := <a ⊄ T> a',
      '"M" :: <O> ',
    ])
      expect(() => Parser.def(line)).toThrow();
    const call = (line: string, arg: string) =>
      nf(`(${print(defTerm(Parser.def(line), new Set(book.defs.keys())))})[${arg}]`);
    expect(call('"F" := <a ∈ U> a', "U")).toBe("U");
    expect(call('"F" := <a ⊆ Z> a', "U")).toBe("Z");
    expect(call('"F" := <a :: U> a', "(Z, U)")).toBe("(Z, U)");
    expect(call('"F" := <a :: Z> a', "(Z, U)")).toBe("Z");
  });

  test("a law carries its Proof after `∵`: first the laws it reuses, by name, then its steps", () => {
    const def = Parser.def(
      ['"L" :: ∀n ∈ S: F[n] IS n', '  ∵ "A", "B"', "  ∵ F[U] IS U", "  ∵ ∀k ∈ S: F[k] IS k ⟹ F[N.k] IS  N.k"].join("\n")
    );
    if (def.kind !== "law") throw new Error("no law");
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    expect(key(toTerm(def.law, new Set()))).toBe(k("∀n ∈ S: F[n] IS n"));
    expect(def.proof.laws).toEqual(["A", "B"]);
    expect(def.proof.steps.map((step) => step.text)).toEqual(["F[U] IS U", "∀k ∈ S: F[k] IS k ⟹ F[N.k] IS N.k"]);
    // A binder of a step ends at the next `∵`: the second step is no part of the first.
    const two = Parser.def('"L" :: U IS U ∵ ∀k ∈ S: k IS k ∵ Z IS Z');
    expect(two.kind === "law" && two.proof.steps.map((step) => key(toTerm(step.law, new Set())))).toEqual([
      k("∀k ∈ S: k IS k"),
      k("Z IS Z"),
    ]);
    expect(Parser.def('"L" :: U IS U')).toMatchObject({ proof: { laws: [], steps: [] } });
  });

  test("a Proof is refused after `:=`, after an arg with a law, with its laws not in the lead, and `∵` as a name", () => {
    expect(() => Parser.def('"F" := U ∵ U IS U')).toThrow("unexpected '∵'");
    expect(() => Parser.def('"L" :: <n ∈ S> n IS n ∵ n IS n')).toThrow("each arg is a bare name");
    expect(() => Parser.def('"A⁻¹" :: A⁻¹ IS A ∵ U IS U')).toThrow("each arg is a bare name");
    expect(() => Parser.def('"L" :: U IS U ∵ Z IS Z ∵ "A"')).toThrow("lead it");
    expect(() => Parser.def('"L" :: U IS U ∵ "A" ∵ "B"')).toThrow("lead it");
    expect(() => Parser.def('"L" :: U IS U ∵ "A", B')).toThrow("in quotes");
    expect(() => Parser.def('"L" :: U IS U ∵ "A" Z IS Z')).toThrow("unexpected 'Z'");
    expect(() => Parser.def('"L" :: U IS U ∵')).toThrow("unexpected end");
    expect(() => Parser.expr("U IS ∵")).toThrow("unexpected '∵'");
  });

  test("every step of a Proof of the book converts, prints and parses back to the same term", () => {
    const all = Book.fromPages(ALL);
    const globals = new Set(all.defs.keys());
    // The notation reads no `A$`, the name of an arg: `A'` stands in for it.
    const readable = (s: string) => s.replaceAll("$", "'");
    const steps = ALL.flatMap((page) =>
      formulasOf(readFileSync(page, "utf8")).flatMap((f) => {
        const def = Parser.def(f.text);
        return def.kind === "law" ? all.proof(def).steps : [];
      })
    );
    expect(steps.length).toBeGreaterThan(50);
    for (const step of steps)
      expect(key(toTerm(Parser.expr(readable(print(step))), globals))).toBe(readable(key(step)));
  });

  test("an arg of a law is one free name in the law and its steps, and no defined name", () => {
    const def = Parser.def('"L" :: <A, B> ∀n ∈ B: A[n] IS n ∵ A[n] IS { x ➔ x }[n] ∵ A IS B');
    if (def.kind !== "law") throw new Error("no law");
    const { law, steps } = new Book(['"A" := { * ➔ U }']).proof(def);
    expect([law, ...steps].map((t) => print(t))).toEqual([
      "∀x ∈ B$: A$[x] IS x",
      "∀x ∈ B$: A$[x] IS { y ➔ y }[x]",
      "A$ IS B$",
    ]);
  });

  test("a step stands under each `∀` at the head of its law that it needs, and under no other", () => {
    const steps = (line: string) => {
      const def = Parser.def(line);
      if (def.kind !== "law") throw new Error("no law");
      return new Book().proof(def).steps.map(key);
    };
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    // `b` is needed, `a` and `c` are not.
    expect(steps('"L" :: ∀a, b, c ∈ S: a.b IS c ∵ F[b] IS b')).toEqual([k("∀b ∈ S: F[b] IS b")]);
    // The Set of a needed `∀` names `s`, so `s` is needed too, in the order of the law.
    expect(steps('"L" :: ∀s ∈ T: ∀a ∈ s: a IS a ∵ F[a] IS a')).toEqual([k("∀s ∈ T: ∀a ∈ s: F[a] IS a")]);
    // A step binds its own names, and may bind a name of the head again.
    expect(steps('"L" :: ∀a ∈ S: a IS a ∵ ∀k ∈ S: k IS k ∵ ∀a ∈ T: a IS a')).toEqual([
      k("∀k ∈ S: k IS k"),
      k("∀a ∈ T: a IS a"),
    ]);
    // Only the `∀`s at the head count: `i` of a later `∃` stays a free name in the step.
    expect(steps('"L" :: ∀n ∈ S: n IS U ∨ ∃i ∈ S: n IS N.i ∵ N.i IS n')).toEqual([k("∀n ∈ S: N.i IS n")]);
  });
});

describe("α: bound names do not count", () => {
  test("`{ a ➔ a }` and `{ b ➔ b }` are one Eton", () => {
    expect(book.eton("{ a ➔ a }")).toBe(book.eton("{ b ➔ b }"));
  });
  test("`*` names no Arg: a response that uses it is refused", () => {
    expect(() => book.eton("{ * ➔ * }")).toThrow("`*` in a response");
  });
  test("a free name counts", () => {
    expect(book.eton("{ a ➔ b }")).not.toBe(book.eton("{ a ➔ c }"));
  });
});

describe("β: the first matching pattern gives its response", () => {
  test("Sameness: `{ a ➔ {a} }[s]` is `{s}`", () => expect(nf("{ a ➔ {a} }[s]")).toBe("{s}"));
  test("a bound name put under a literal is not captured", () =>
    expect(nf("{ y ➔ { a ➔ { b ➔ a } }[y] }")).toBe("{ x ➔ { * ➔ x } }"));
  test("HINT: `U[x]` is `x`, `Z[x]` is `Z`", () => {
    expect(nf("U[x]")).toBe("x");
    expect(nf("Z[x]")).toBe("Z");
  });
  test("NOTE: `Puston` absorbs `Args` at every depth, `Veron` absorbs one `Arg` only", () => {
    expect(nf("Z[x][y]")).toBe("Z");
    expect(nf("⊤[x][y]")).toBe("y");
    expect(is("Z", "⊤")).toBe(false);
  });
  test("NOTE: `Bottom` never responds: `⊤` and `Z` drop `⊥[x]` unread, `!`, `#` and `IS` wait for it", () => {
    const spond = (src: string) => book.eton(src).normal(500);
    expect(spond("⊥[x]")).toBeUndefined();
    expect(spond("![⊥[x]]")).toBeUndefined();
    expect(spond("#[⊥[x]]")).toBeUndefined();
    expect(is("⊥[x]", "Z")).toBeUndefined();
    expect(is("⊥[x]", "⊥[x]")).toBe(true);
    expect(nf("![Z[x]]")).toBe("U");
    expect(nf("⊤[⊥[x]]")).toBe("U");
    expect(nf("Z[⊥[x]]")).toBe("Z");
  });
  test("HINT: `#[Z]` is `Z`, `#[x]` for any other `x` is `U`", () => {
    expect(nf("#[Z]")).toBe("Z");
    expect(nf("#[U]")).toBe("U");
    expect(nf("#[{ * ➔ ⊤ }]")).toBe("U");
  });
  test("an open Arg leaves the pattern undecided, so the formula stays folded", () => {
    expect(nf("#[x]")).toBe("#[x]");
    expect(nf("x IS Z")).toBe("x IS Z");
  });
  test("a tuple pattern names the parts", () => {
    expect(nf("{ (a, b) ➔ b[a] | * ➔ Z }[(p, q)]")).toBe("q[p]");
    expect(nf("{ (a, b) ➔ a | * ➔ Z }[(p, q, r)]")).toBe("Z");
  });
  test("a Ton pattern `@[a]` names the Element of a Ton, and misses a Tuple, a larger Set and Puston", () => {
    const iota = "{ @[a] ➔ a | * ➔ Z }";
    expect(nf(`${iota}[@[t]]`)).toBe("t");
    expect(nf("ι[@[⊤]]")).toBe("⊤");
    expect(nf(`${iota}[{t}]`)).toBe("t");
    expect(nf(`${iota}[@[@[t]]]`)).toBe(nf("@[t]"));
    expect(nf(`{ x ➔ ${iota}[@[x]] }`)).toBe("{ x ➔ x }");
    expect(nf(`${iota}[(p, q)]`)).toBe("Z");
    expect(nf(`${iota}[{p, q}]`)).toBe("Z");
    expect(nf(`${iota}[Z]`)).toBe("Z");
    expect(is(`${iota}[x]`, "Z")).toBeUndefined();
  });
  test("the Logitron tables of 030-predicates.md, read point by point through Hold", () => {
    expect(nf("(⊤ ∧ ⊤)[Z]")).toBe("U");
    expect(nf("(U ∧ U)[v]")).toBe("U");
    expect(nf("(U ∧ Z)[v]")).toBe("Z");
    expect(nf("(U ∈ @[U] ∧ U IS U)[t]")).toBe("U");
    expect(nf("(U ∨ Z)[t]")).toBe("U");
    expect(nf("(U ⟹ Z)[t]")).toBe("Z");
    expect(is("U ∧ U", "⊤")).toBe(true);
    expect(nf("(U ∈ @[U] ; U IS U)[t]")).toBe("t");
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
  test("`∀x ∈ S: φ` is `∀[S][{ x ➔ φ }]`, `∃` alike: `∀` fails on one miss, `∃` holds on one hit", () => {
    const k = (s: string) => key(toTerm(Parser.expr(s), new Set()));
    expect(k("∀x ∈ S: f[x] ; g[x]")).toBe(k("∀[S][{ x ➔ f[x] ; g[x] }]"));
    expect(k("(∃x ∈ S: f[x]) ; a")).toBe(k("∃[S][{ x ➔ f[x] }] ; a"));
    expect(nf("∀x ∈ @[U]: x IS ⊤")).toBe("Z");
    expect(nf("∀x ∈ Z: x IS ⊤")).toBe("U");
    expect(nf("∃x ∈ @[U]: x IS U")).toBe("U");
    expect(nf("∃x ∈ @[U]: x IS ⊤")).toBe("Z");
    expect(nf("∃x ∈ Z: x IS x")).toBe("Z");
  });
  test("`C ? A : B` responds as `A` where `C` holds, as `B` elsewhere", () => {
    expect(nf("(@[U] ? ! : #)[U]")).toBe("Z");
    expect(nf("(@[U] ? # : !)[U]")).toBe("U");
    expect(nf("(@[U] ? ! : #)[⊤]")).toBe("U");
    expect(nf("(@[U] ? # : !)[⊤]")).toBe("Z");
  });
  test("`A: X ⇒ Y` is `A ∈ (X ⇒ Y)`: `DOM[A] == X` and `COD[A] ⊆ Y`", () => {
    expect(nf("U: U ⇒ U")).toBe("U");
    expect(nf("⊤: U ⇒ U")).toBe("U");
    expect(nf("U: Z ⇒ U")).toBe("Z");
    expect(nf("U: U ⇒ Z")).toBe("Z");
    expect(nf("!: Z ⇒ U")).toBe("U");
    expect(nf("!: U ⇒ Z")).toBe("Z");
  });
  test("Composition is associative: `(A.B).C == A.(B.C)`", () => {
    expect(nf("(A.B).C")).toBe("{ x ➔ A[B[C[x]]] }");
    expect(book.eton("(A.B).C").is(book.eton("A.(B.C)"))).toBe(true);
  });
});

describe("η: `{ x ➔ f[x] }` is `f`", () => {
  test("when `x` is not free in `f`", () => {
    expect(nf("{ x ➔ f[x] }")).toBe("f");
    expect(nf("{ x ➔ { y ➔ g[y] } }")).toBe("{ * ➔ g }");
  });
  test("not when it is", () => expect(nf("{ x ➔ x[x] }")).toBe("{ x ➔ x[x] }"));
});

describe("IS: the same text, now or after conversion", () => {
  test("decided", () => {
    expect(is("U", "U")).toBe(true);
    expect(is("U", "{ a ➔ a }")).toBe(true);
    expect(is("U", "Z")).toBe(false);
    expect(is("x", "x")).toBe(true);
    expect(is("#[U]", "U")).toBe(true);
    expect(is("⊤", "{ * ➔ U }")).toBe(true);
  });
  test("undecided on an open name", () => expect(is("x", "Z")).toBeUndefined());
  test("a pattern test on the Arg of two literals splits it: it is the pattern, or it is not", () => {
    expect(is("@[U].@[U] == @[U]", "U")).toBe(true);
    expect(is("@[U] ⊆ @[U]", "U")).toBe(true);
    expect(is("#.# == #", "U")).toBe(true);
    expect(is("{ x ➔ @[U][x] }", "{ x ➔ x }")).toBe(false);
    expect(is("!.! == U", "U")).toBe(false);
  });
  test("a split reaches a fresh name under a call: `?:` tests `C[x]`, not `x`", () => {
    expect(nf("(U ? ⊤ : ⊤) == ⊤")).toBe("U");
    expect(nf("(U ? ⊤ : Z) == ⊤")).toBe("Z");
    expect(nf("(U ? Z : ⊤) == ⊤")).toBe("Z");
  });

  test("A30: reflexive on a `divergent` Eton", () => {
    const b = new Book([]);
    for (const line of [
      '"U" := { x ➔ x }',
      '"Z" := { * ➔ Z }',
      '"⊤" := { * ➔ U }',
      '"IS" := <A> { A ➔ U | * ➔ Z }',
      '"==" := <A, B> { x ➔ A[x] IS B[x] } IS ⊤',
      '"===" := <A, B> { x ➔ x[A] IS x[B] } IS ⊤',
      '"W" := { x ➔ W[x] }',
    ])
      b.define(line);
    expect(b.eton("W[x]").normal(500)).toBeUndefined();
    expect(b.eton("W[x]").is(b.eton("W[x]"))).toBe(true);
    expect(b.eton("W == W").is(b.eton("U"))).toBe(true);
    expect(b.eton("W === W").is(b.eton("U"))).toBe(true);
    expect(b.eton("W[x]").is(b.eton("Z"))).toBeUndefined();
  });
});

describe("Collections: `∪` passes what either `Part` passes (02-sets/020-collections)", () => {
  const sets = Book.fromPages([...CORE, `${DOCS}/02-sets/020-collections.md`]);
  const n = (s: string) => String(sets.eton(s).normal());
  test("an `Arg` in neither `Part` is absorbed, in either order", () => {
    expect(n("(@[⊤] ∪ Z)[!]")).toBe("Z");
    expect(n("(Z ∪ @[⊤])[!]")).toBe("Z");
    expect(n("(@[⊤] ∪ @[!])[#]")).toBe("Z");
    expect(n("(@[⊤] ∪ Z)[⊤]")).toBe("⊤");
    expect(n("(Z ∪ @[!])[!]")).toBe("!");
  });
});

describe("Once: `nf` reaches the normal form of a term once, and keeps it (Converter.ts)", () => {
  const all = Book.fromPages(ALL);

  test("a folded call normalizes its `Arg` once: a nest twice as deep takes at most about four times the steps", () => {
    /** How many times `whnf` runs for the normal form of `src`. */
    const steps = (src: string): number => {
      const spy = spyOn(all.convert, "whnf");
      try {
        expect([src, all.eton(src).normal() !== undefined]).toEqual([src, true]);
        return spy.mock.calls.length;
      } finally {
        spy.mockRestore();
      }
    };
    const nest = (wrap: (inner: string) => string, depth: number, inner: string) =>
      Array.from({ length: depth }).reduce<string>(wrap, inner);
    // Each nest goes around the open name `x`, then around the Arg of a literal.
    for (const wrap of [
      (x: string) => `Iterate[Next][${x}]`,
      (x: string) => `Iterate[U == ⊤][${x}]`,
      (x: string) => `(0, 1, 2)[${x}]`,
      (x: string) => `(${x}) < 3`,
      (x: string) => `(${x}) − 1`,
      (x: string) => `(${x}) + 1`,
      (x: string) => `#[${x}]`,
      (x: string) => `(${x}) IS U`,
    ])
      for (const shape of [(d: number) => nest(wrap, d, "x"), (d: number) => `{ y ➔ ${nest(wrap, d, "y")} }`])
        expect([shape(1), steps(shape(12)) < 5 * steps(shape(6))]).toEqual([shape(1), true]);
  });

  test("a part that `shift` and `subst` do not change stays the same object: a nest of `∧` keeps its normal forms", () => {
    const whnf = spyOn(all.convert, "whnf");
    /** How many times `whnf` runs for the normal form of `src`, which is `⊤`. */
    const steps = (src: string): number => {
      whnf.mockClear();
      expect([src, String(all.eton(src).normal())]).toEqual([src, "{ * ➔ U }"]);
      return whnf.mock.calls.length;
    };
    const nest = (wrap: (inner: string) => string, depth: number) =>
      Array.from({ length: depth }).reduce<string>(wrap, "U");
    try {
      for (const wrap of [(x: string) => `(${x}) ∧ U`, (x: string) => `(${x}) ∨ U`, (x: string) => `(${x}) ⟹ U`])
        expect([wrap("U"), steps(nest(wrap, 12)) < 5 * steps(nest(wrap, 6))]).toEqual([wrap("U"), true]);
    } finally {
      whnf.mockRestore();
    }
  });

  test("a new formula drops the normal forms reached before it", () => {
    const b = new Book(['"U" := { x ➔ x }']);
    expect(String(b.eton("W[U]").normal())).toBe("W[U]");
    b.define('"W" := { x ➔ x }');
    expect(String(b.eton("W[U]").normal())).toBe("U");
  });

  test("a normal form cut short by fuel is not kept: asked again, it gets further", () => {
    // The count takes more fuel than one run may take (`bounded`), so the call stays folded at first.
    const e = all.eton("Iterate[⊤][Iterate[U][1100][Next]]");
    expect(String(e.normal())).toBe("Iterate[⊤][Next]");
    expect(String(e.normal())).toBe("{ * ➔ U }");
  });
});

describe("`shift` and `subst` keep each part that they do not change as the same object (impl/)", () => {
  const ref = (name: string): Term => ({ t: "ref", name });
  const arg = (up: number): Term => ({ t: "var", up });
  const lit = (...clauses: [pattern: Term | undefined, body: Term][]): Term => ({
    t: "lit",
    clauses: clauses.map(([term, body]) => ({ pat: term ? { p: "is", term } : { p: "any" }, body })),
  });
  /** One term of each kind that holds `x`, with `x` last, and once more inside a literal: as a body (`inside`) and
   * as a pattern. */
  const around = (x: Term, inside = x): Term[] => [
    { t: "app", fn: ref("F"), arg: x },
    { t: "tuple", items: [ref("A"), x] },
    { t: "set", items: [ref("A"), x] },
    lit([undefined, ref("A")], [undefined, inside]),
    lit([ref("A"), ref("B")], [x, ref("B")]),
  ];

  test("a term that names no `Arg` from outside is the same object after both", () => {
    const own = lit([undefined, arg(0)]);
    for (const t of [...around(ref("X")), ...around(own), own]) {
      expect([print(t), shift(t, 1) === t]).toEqual([print(t), true]);
      expect([print(t), subst(t, ref("Y")) === t]).toEqual([print(t), true]);
    }
  });

  test("a term around a changed part is a new one: only that part changes, and the part before it is kept", () => {
    const shifted = around(arg(0), arg(1)).map((t) => shift(t, 1));
    expect(shifted).toEqual(around(arg(1), arg(2)));
    const filled = around(arg(0), arg(1)).map((t) => subst(t, ref("Y")));
    expect(filled).toEqual(around(ref("Y")));
    for (const t of around(arg(0), arg(1)))
      for (const out of [shift(t, 1), subst(t, ref("Y"))]) {
        expect(out).not.toBe(t);
        if (t.t === "app" && out.t === "app") expect(out.fn).toBe(t.fn);
        if ((t.t === "tuple" || t.t === "set") && out.t === t.t) expect(out.items[0]).toBe(t.items[0]);
        if (t.t === "lit" && out.t === "lit") expect(out.clauses[0]).toBe(t.clauses[0]);
      }
  });
});

describe("Numbers: `Next` composed `n` times (03-numbers), which the model computes itself", () => {
  const all = Book.fromPages(ALL);
  const n = (s: string) => String(all.eton(s).normal());
  const same = (a: string, b: string) => all.eton(a).is(all.eton(b));
  test("a digit is a chain of `Next`; `+`, `×`, `−` and `<` follow", () => {
    expect(same("1 + 1", "2")).toBe(true);
    expect(same("2 × 3", "6")).toBe(true);
    expect(same("2 × 3", "5")).toBe(false);
    expect(same("3 − 1", "2")).toBe(true);
    expect(n("1 − 3")).toBe("Z");
    expect(n("1 < 2")).toBe("U");
    expect(n("2 < 1")).toBe("Z");
    expect(n("⊤ < 2")).toBe("Z");
  });
  test("a `Tuple` at a place, the size of its domain, and `Suffix`", () => {
    expect(n("(⊤, #, !)[1]")).toBe("#");
    expect(n("(⊤, #, !)[3]")).toBe("Z");
    expect(n("(⊤, #, !)[⊤]")).toBe("Z");
    expect(same("|DOM[(#, !)]|", "2")).toBe(true);
    expect(n("Suffix[(⊤, #, !)][1][0]")).toBe("#");
    expect(n("Suffix[(⊤, #, !)][1][2]")).toBe("Z");
  });
  test("an open `Number` keeps the call folded", () => expect(n("Iterate[Next][x]")).toBe("Iterate[Next][x]"));
  test("others.md, Proof by induction: a closed sum computes, `Add` on open `Numbers` stays undecided", () => {
    expect(n("2 + 3 == 3 + 2")).toBe("U");
    expect(n("2 + 3 == 3 + 3")).toBe("Z");
    expect(same("k + j", "j + k")).toBeUndefined();
  });
  test("Rewriting's guard: `.DOM[r[0]]` and `.Interval[|DOM[r[0]]|]` agree at each place", () => {
    const guard = (r: string, i: string, cut: string) => n(`${r} == Suffix[(⊤, #, !)][${i}].${cut}`);
    for (const [r, i, holds] of [
      ["(#, !)", "1", "U"],
      ["(#, !)", "0", "Z"],
      ["(⊤, #)", "0", "U"],
      ["(⊤, #)", "1", "Z"],
    ]) {
      expect(guard(r, i, `DOM[${r}]`)).toBe(holds);
      expect(guard(r, i, `Interval[|DOM[${r}]|]`)).toBe(holds);
    }
    expect(same("Suffix[(⊤, #, !)][1].DOM[(#, !)]", "Suffix[(⊤, #, !)][1].Interval[|DOM[(#, !)]|]")).toBe(true);
  });
});
