---
title: "Azon Notation"
description: "The grammar of the Azon formulas: a core of literal, name and application, the forms defined in that core, binders, every and some, laws, reserved names, and the layout of a definition."
keywords: [appendices, notation, grammar, azon]
---
Azon notation is the language of the formulas. A small core writes an `Azon` out by its responses, names it and applies it; every other form is defined in that core.

## Grammar

TypeScript types of the syntax tree, one type per rule. `Ident` is any name: a word (`Arr`, `IS`), a letter (`A`, `x`) or a symbol (`#`, `!`, `@`). `Ops<Op, T>` is a run of `T` joined by `Op`. From `Law` down to `Atom`, each type binds tighter than the one above.

```ts
type Ident = string;
type Ops<Op, T> = { first: T; rest: [Op, T][] };

type Statement = Definition | Law;
type Definition = { name: Ident; params: Ident[]; body: Literal | Law }; // N<P,Q> { … }, N := law

type Literal = { patterns: Pattern[]; responses: Response[] };              // { p | p -> r | r }
type Pattern = "*" | "-" | { name: Ident } | { tuple: Ident[] };             // (a, b)
type Response = Expr | { choice: Expr[] } | { bind: Ident; response: Response }; // ( r | r ), x -> r

type Law = { subject?: Term; relations: Relation[] };                        // N :: rel, rel
type Relation = Ops<RelOp, Expr> | { azon: Expr; from: Expr; into: Expr };   // A: X ⇒ Y
type Expr = Binder | Conn;
type Binder = { op: BindOp; names: Ident[]; range?: { op: "∈" | "∉"; set: Sum }; body: Expr };
type Conn = Ops<ConnOp, Cmp>;
type Cmp = Ops<CmpOp, Sum>;
type Sum = Ops<SumOp, Prod>;
type Prod = Ops<ProdOp, Chain>;
type Chain = Ops<".", Term>;
type Term = { atom: Atom; suffixes: ({ index: Expr } | { power: Atom })[] };  // A[x], A^n
type Atom =
  | { name: Ident; args?: Expr[] } | { symbol: Ident; atom: Atom } | Literal | "*"
  | { card: Expr } | { set: Expr[] } | { tuple: Expr[] } | { group: Expr };  // |e|, {a, b}, (a,), (e)

type RelOp = "=" | "==" | "===" | "⟺";
type BindOp = "Σ" | "Π" | "max" | "min" | "argmax" | "argmin";
type ConnOp = "∧" | "∨" | "⟹";
type CmpOp = "IS" | "∈" | "∉" | "∋" | "⊆" | "⊄" | "<" | "≤" | ">" | "≥";
type SumOp = "+" | "−" | "∪" | "∖";
type ProdOp = "·" | "/" | "×" | "∩";
```
- **Pairing.** A literal has one response per pattern, paired by position.
- **Chain.** `a < x ≤ b` and `a = b = c` hold when every neighbor pair holds.
- **One connective.** Two different ones need parentheses: `(A ⊆ B ∧ B ⊆ C) ⟹ A ⊆ C`.
- **Binder.** Its body reaches to the end, so inside a larger expression it takes parentheses: `(Σi ∈ I: e) + 1`.
- **Symbol.** A `symbol` composes with the name it is glued to: `#P[x]` is `(#.P)[x]`.
- **Ellipsis.** `…` continues a list as the subscripts show: `S₁.S₂.….Sₙ`, `{S₁, S₂, …, Sₙ}`.
- **Brackets.** Application is always `A[x]`, in prose too; `f(x)` appears only inside a quoted classical formula.

## Core

| Form | Reading |
| --- | --- |
| `{ p₁ \| p₂ -> r₁ \| r₂ }` | a literal: patterns are tried left to right, and the first that matches gives the response at its position |
| `N { … }` | the literal named `N` |
| `N<P,Q> { … }` | a family of `Azons`, one per choice of the parameters; `N<a,b>` is one member (`IS<A>`, `Arr<s,U>`) |
| `A[x]` | the response of `A` to `x`; `A[x][y]` applies that response to `y`, and `{ … }[x]` applies an unnamed literal in place |

What a literal holds:

| Written | As a pattern | As a response |
| --- | --- | --- |
| `*` | any `Arg`; written last, as the catch-all | the matched `Arg` itself |
| a bound name: a constant (`Z`) or a parameter (`A`) | that `Azon` alone, by `Sameness` | that `Azon` |
| a fresh name (`x`) | any `Arg`, bound to the name inside the responses | — |
| `(a, b)` | a `Tuple` of as many `Sponds`, each bound to its name | the `Tuple` of `a` then `b` |
| `-` | never: no `Arg` matches, so its response is never given | — |
| an expression (`A[*]`, `A[B[x]]`) | — | the `Azon` it evaluates to |
| `( r₁ \| r₂ )` | — | a choice: one of the listed, which one is left open |
| `x -> r` | — | a literal without its braces: `{ A -> x -> r }` is `{ A -> { x -> r } }` |

Examples: `{ Z | * -> Z | U }` gives `Puston` to `Puston` and `Proston` to any other `Arg`. In `{ - | * -> A | A[*] }` no `Arg` gets `A`.

## Defined Forms

| Form | Defined as |
| --- | --- |
| `A.B` | `{ x -> A[B[x]] }`: the response of `B` fed to `A`, right to left as the classical `A ∘ B` |
| `A^n`, `A²` | `A` composed with itself `n` times |
| `0`, `1`, `n` | `Plus^n`, so `0` is `Proston` (see [Numerals](../04-numerals.md)) |
| `(a, b)` | `{ 0 \| 1 \| * -> a \| b \| Z }` |
| `(a,)` | `{ 0 \| * -> a \| Z }`: the one-element `Tuple` |
| `{a, b}` | `{ a \| b \| * -> a \| b \| Z }`: the `Set` of the listed `Azons` |
| `{ x -> (p)[x] }` | the `Set` where the predicate `p` holds: it passes `x` on or absorbs it, as the classical `{x : p}` |
| `A × B` | the `Set` of `Tuples` `(a, b)` with `a ∈ A`, `b ∈ B` |
| `\|S\|` | the `Cardinality` of `S` (see [Combinatorics](04-numerals-to-combinatorics.md)) |
| `A: X ⇒ Y` | `DOM<A> ⊆ X, COD<A> ⊆ Y`: `A` goes *from* `X` *into* `Y` |

An infix operator is a reserved name, defined on its own page as a family: `∧<P,Q>`, `∈<S>`.

## Binders

| Form | Reading |
| --- | --- |
| `Σi ∈ I: e`, `Πi ∈ I: e` | the sum, the product of `e` over the `Elements` of `I` |
| `max x ∈ S: e`, `min x ∈ S: e` | the greatest, the least value of `e` |
| `argmax x ∈ S: e`, `argmin x ∈ S: e` | the `Element` that gives it |
| `Σi, j ∈ I: e` | over every pair; one name per bound `Azon` |

## Every and Some

The notation has no quantifiers. *Every* and *some* come from the `Azon` itself:

| Meaning | In a law | Inside a literal |
| --- | --- | --- |
| every `Azon` | a free name: `(A.B).C = A.(B.C)` holds for every `A`, `B`, `C` | — |
| every `Element` of `S` | `x ∈ S ⟹ e` | `\|S ∖ E\| < 1` |
| some `Element` of `S` | `\|S ∩ E\| > 0` | `\|S ∩ E\| > 0` |
| no `Element` of `S` | `\|S ∩ E\| < 1` | `\|S ∩ E\| < 1` |
| exactly one | `\|S ∩ E\| IS 1` | `\|S ∩ E\| IS 1` |

`E` is the `Set` where `e` holds, `{ x -> (e)[x] }`. A native construction is preferred where one exists: the `Args` that `A` sends to `y` are `DOM<@<y>.A>`, so `COD<A> { y -> #[DOM<@<y>.A>][y] }` needs no count at all.

## Laws

| Form | Reading |
| --- | --- |
| `a IS b` | `a` and `b` are the same `Azon` (`Sameness`) |
| `A === B` | `Intensional Equality`: every probe responds alike to `A` and `B` |
| `A == B` | `Extensional Equality`: `A` and `B` respond alike to every `Arg` |
| `A = B` | `Total Equality`: both of the above; also the plain equation of a law |
| `P ⟺ Q` | both hold or neither does |
| `law, law` | both laws hold |
| `N := e` | `N` *is defined as* `e`, the whole law after it (`∉<S> := !S`) |
| `N :: law` | `N` is the `Azon` for which the law holds (`Id :: Id.A = A.Id = A`) |
| `N<A> :: law` | `A` has the property `N` when the law holds (`Endogenous<A> :: DOM<A> == COD<A>`) |

A comparison (`cmpop`) is a predicate: it gives `Proston` or `Puston` and may sit inside an expression. A relation (`relop`) is a claim about every `Arg` or every probe and stays at the top of a law. A relation may define a comparison: `A ⊆ B ⟺ B.A == A` gives `Proston` exactly when the relation holds.

## Reserved Names

| Name | Azon | Name | Azon |
| --- | --- | --- | --- |
| `Z` | `Puston` | `U` | `Proston` |
| `#` | `Indicator` | `!` | `Invertor` |
| `⊤` | `Verum` | `.` | `Tvor` |
| `∧` `∨` `⟹` | `Conjunction`, `Disjunction`, `Implication` | `@<s>` | `Ton` |
| `Arr<s,A>` | `Strelka` | `IS<A>` | `Sameness` |
| `IEQ` `EEQ` `EQ` | the three equalities | `Id`, `Nil` | `Identity`, `Nil` |
| `∈` `∉` `∋` `⊆` | membership, subset | `DOM<A>`, `COD<A>` | `Domain`, `Codomain` |
| `∩` `∪` `⋂` `⋃` `∁` `∖` | intersection, union, complement, difference | `+` `−` `·` `/` `<` `≤` `>` `≥` | the arithmetic and the order of `Numerals` |

Role words: `Arg` (what is responded to), `Spond` (the response), `empty` / `valent` (a response that is / is not `Puston`), `fixed` / `flexed` (a response that is / is not the `Arg`).

## Layout of a Definition

Each entry of the text around the formulas follows one layout:

| Element | Markdown | Example |
| --- | --- | --- |
| term, with its native name | definition-list term, native name in italics | `Puston *(Puston)*` |
| native name under consideration | `\*` after the name | `Nil *(Nishto\*)*` |
| meaning | definition line `: …` | `: Azon that always responds with itself.` |
| role name | `(Term =: **Name**)` inside the meaning | (`Azon` =: **`Arg`**): the `Azon` in that role is called `Arg` from here on |
| formula | blockquote of one code span | `` > `Z { * -> Z }` `` |
| derived term or rule | `**DEF**:` paragraph | `**DEF**: response with Puston called empty` |
| axiom | `AXIOM-n (Name)` term | `AXIOM-1 (Halt)` |
| remark | `*NOTE*:` paragraph | |
| next entry | `---` | |

## SEE ALSO

- [Azon](../00-azon.md) — the definitions this notation writes.
- [Formal Language](../08-language.md) — `Grammar` and `Rules` as `Azons`; the grammar above is one instance.
- [Abstract syntax tree (Wikipedia)](https://en.wikipedia.org/wiki/Abstract_syntax_tree) — what the types of the grammar block describe.
- [Pattern matching (Wikipedia)](https://en.wikipedia.org/wiki/Pattern_matching) — first-match clauses with a catch-all, the reading of a literal.
- [Currying (Wikipedia)](https://en.wikipedia.org/wiki/Currying) — `A[x][y]`: a response that is itself applied.
