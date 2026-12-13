---
title: "Aton Notation"
description: "The grammar of the Aton formulas: a core of literal, name and application, the forms defined in that core, binders, every and some, laws, reserved names, and the layout of a definition."
keywords: [appendices, notation, grammar, aton]
---
Aton notation is the language of the formulas. A small core writes an `Aton` out by its responses, names it and applies it; every other form is defined in that core.

## Grammar

The grammar is TypeScript in the book's source: [aton.ts](https://github.com/arrmagazin/almaat/blob/main/src/aton.ts) holds the forms, [primitives.ts](https://github.com/arrmagazin/almaat/blob/main/src/primitives.ts) the names and patterns, and [reserved.ts](https://github.com/arrmagazin/almaat/blob/main/src/reserved.ts) the reserved names.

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
| `N <P,Q> { … }` | a family of `Atons`, one per choice of the parameters; `N[a][b]` is one member (`IS[A]`, `Arr[s][U]`) |
| `A[x]` | the response of `A` to `x`; `A[x][y]` applies that response to `y`, and `{ … }[x]` applies an unnamed literal in place |

What a literal holds:

| Written | As a pattern | As a response |
| --- | --- | --- |
| `*` | any `Arg`; written last, as the catch-all | the matched `Arg` itself |
| a bound name: a constant (`Z`) or a parameter (`A`) | that `Aton` alone, by `Sameness` | that `Aton` |
| a fresh name (`x`) | any `Arg`, bound to the name inside the responses | — |
| `(a, b)` | a `Tuple` of as many `Sponds`, each bound to its name | the `Tuple` of `a` then `b` |
| `-` | never: no `Arg` matches, so its response is never given | — |
| an expression (`A[*]`, `A[B[x]]`) | — | the `Aton` it evaluates to |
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
| `{a, b}` | `{ a \| b \| * -> a \| b \| Z }`: the `Set` of the listed `Atons` |
| `{ x -> (p)[x] }` | the `Set` where the predicate `p` holds: it passes `x` on or absorbs it, as the classical `{x : p}` |
| `A × B` | the `Set` of `Tuples` `(a, b)` with `a ∈ A`, `b ∈ B` |
| `\|S\|` | the `Cardinality` of `S` (see [Numerals](../04-numerals.md#sequences)) |
| `A: X ⇒ Y` | `DOM[A] ⊆ X, COD[A] ⊆ Y`: `A` goes *from* `X` *into* `Y` |

An infix operator is a reserved name, defined on its own page as a family: `∧[P][Q]`, `∈[S]`.

## Binders

| Form | Reading |
| --- | --- |
| `Σi ∈ I: e`, `Πi ∈ I: e` | the sum, the product of `e` over the `Elements` of `I` |
| `max x ∈ S: e`, `min x ∈ S: e` | the greatest, the least value of `e` |
| `argmax x ∈ S: e`, `argmin x ∈ S: e` | the `Element` that gives it |
| `Σi, j ∈ I: e` | over every pair; one name per bound `Aton` |

## Every and Some

The notation has no quantifiers. *Every* and *some* come from the `Aton` itself:

| Meaning | In a law | Inside a literal |
| --- | --- | --- |
| every `Aton` | a free name: `(A.B).C = A.(B.C)` holds for every `A`, `B`, `C` | — |
| every `Element` of `S` | `x ∈ S ⟹ e` | `\|S ∖ E\| < 1` |
| some `Element` of `S` | `\|S ∩ E\| > 0` | `\|S ∩ E\| > 0` |
| no `Element` of `S` | `\|S ∩ E\| < 1` | `\|S ∩ E\| < 1` |
| exactly one | `\|S ∩ E\| IS 1` | `\|S ∩ E\| IS 1` |

`E` is the `Set` where `e` holds, `{ x -> (e)[x] }`. A native construction is preferred where one exists: the `Args` that `A` sends to `y` are `DOM[@[y].A]`, so `COD <A> { y -> #[DOM[@[y].A]][y] }` needs no count at all.

## Laws

| Form | Reading |
| --- | --- |
| `a IS b` | `a` and `b` are the same `Aton` (`Sameness`) |
| `A === B` | `Intensional Equality`: every probe responds alike to `A` and `B` |
| `A == B` | `Extensional Equality`: `A` and `B` respond alike to every `Arg` |
| `A = B` | `Equality`: both of the above; also the plain equation of a law |
| `P ⟺ Q` | both hold or neither does |
| `law, law` | both laws hold |
| `N := e` | `Definition`: `N` *is defined as* `e`, the whole law after it (`∉ <S> := !S`) |
| `D :: E` | `Law`: `D` obeys the law `E`, an `Aton` that takes `D`, so `E[D] == ⊤` |
| `N :: law` | at the head of a definition, `N` is the `Aton` that obeys the law, which names it `N` (`Id :: Id.A = A.Id = A`); a `::` name used as an `Aton` (`Plus^n`, `Id.A`) stands for one fixed member of its `Set` |
| `N <p> :: law`, `N` inside the law | the `Set` of the `Atons` that obey the law, each in place of `N`: `N <p> := { D -> (D :: { N -> law })[D] }`; `x ∈ N[p]` says `x` is one (`Tuple <N> :: DOM[Tuple] == Interval[N]`, then `(a, b) ∈ Tuple[2]`); `<p>` may be absent (`Endogenous :: DOM[Endogenous] == COD[Endogenous]`) |

A comparison (`∈`, `⊆`, `<`, …) is a predicate: it gives `Proston` or `Puston` and may sit inside an expression. A relation (`=`, `==`, `===`, `⟺`) is a claim about every `Arg` or every probe and stays at the top of a law. A relation may define a comparison: `A ⊆ B ⟺ B.A == A` gives `Proston` exactly when the relation holds.

Role words: `Arg` (what is responded to), `Spond` (the response), `empty` / `valent` (a response that is / is not `Puston`), `fixed` / `flexed` (a response that is / is not the `Arg`), `constructive` / `divergent` (a response that is / is not reached in finitely many steps).

## Layout of a Definition

Each entry of the text around the formulas follows one layout:

| Element | Markdown | Example |
| --- | --- | --- |
| term, with its native name | definition-list term, native name in italics | `Puston *(Puston)*` |
| native name under consideration | `\*` after the name | `Nil *(Nishto\*)*` |
| meaning | definition line `: …` | `: Aton that always responds with itself.` |
| role name | `(Term =: **Name**)` inside the meaning | (`Aton` =: **`Arg`**): the `Aton` in that role is called `Arg` from here on |
| formula | blockquote of one code span | `` > `Z { * -> Z }` `` |
| derived term or rule | `**DEF**:` paragraph | `**DEF**: response with Puston called empty` |
| remark | `*NOTE*:` paragraph | |
| next entry | `---` | |
