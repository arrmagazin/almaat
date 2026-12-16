---
title: "Aton Grammar"
description: "The grammar of the Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form, and what it adds to the untyped λ-calculus."
keywords: [aton, grammar, notation]
---

The Aton notation writes every formula of the book. Its grammar gives one `::=` line per form:

```sh
# *NOTE*: `X…` is a row of `X`, any length, joined by the mark around it: `|` in a Match, `,` in `<…>` and `(…)`.
# *NOTE*: a bound name, an arg or a name a Pattern bound, always overrides a free one, a name defined before: in an 'Expr' and in a 'Pattern' alike.

Aton ::= `"Name" := Formula` # gives the 'Name' to the 'Formula'

Aton ::= `"Name" :: <arg…> Expr` # names every Aton that makes the 'Expr' hold in place of 'Name': see Class on the Aton page

Formula ::= `<arg…> { Match }` # takes the args, then the Match takes one more `Arg`; `<>` is omitted when there are no args
Formula ::= `<arg…> Expr` # takes the args and gives the 'Expr' itself: `"∖" := <A,B> DOM[!B].A`

arg ::= `name` # an arg the formula takes.
arg ::= `name: Expr` # a typed arg: a Formula responds `Z` where the arg is not in the 'Expr', a law fails there; the law may then be omitted: `"Magma" :: <O: Magma ⨉ Magma ⇒ Magma>`.

Match ::= `x -> Expr` # one pattern, a name: the 'Expr' calls the `Arg` 'x': `"U" := { x -> x }`.
Match ::= `Pattern… | * -> Expr… | Expr` # patterns stand left of `->`, responses right of it, paired by position; the last pattern is `*`, so every `Arg` gets a response. Tried left to right, the first matching pattern gives its response.

Pattern ::= `name` # a name that is not an arg matches any `Arg` and names it in the response; a defined name does so only as the one pattern of its Match: `{ i -> … }`.
Pattern ::= `Expr` # matches the `Arg` identical to the 'Expr': an arg, `A` in `@`, or a defined name in a Match of several patterns, `Z` in `#`.
Pattern ::= `(name…)` # matches a `Tuple` and names its parts.
Pattern ::= `*` # matches any `Arg` the patterns before it missed, and names none: a response that uses the `Arg` takes a `name` pattern instead.

Expr ::= `name` # an arg, a name a Pattern bound, or a name defined before.
Expr ::= `Expr[Expr]` # applies the first 'Expr' to the second, its one `Arg`, into an `Aton`; several args go one at a time: `F[a][b]`.
```

## λ-Calculus

The untyped λ-calculus is the `Aton` core with one kind of literal: a single fresh-name pattern and its response. Every λ-term is an `Aton`; the `Aton` adds patterns that read the text of their `Arg`, and pays for them in decidability and confluence.

- `{ x -> r }` is the abstraction `λx. r`: a fresh name binds, as a λ binds its variable.
- `A[x]` is the application `A x`.
- `<x, y> {…}` is the curried `λx. λy. …`.
- `"N" := e` is a δ-rule; a name may call itself, as in `letrec`.

### What Aton Adds

- **Several patterns** — a λ binder has one body, so a case split needs an encoding, Church's or Scott's; a literal tries its patterns left to right.
- **Constant patterns** — `X` matches by `IS`, so an `Aton` reads the text of its `Arg`. No λ-term can: `I` and `λx. λy. x y` differ as text, yet no context tells them apart, since λβη is consistent.
- **Puston as a value** — `Y K` has no head normal form, so the λ-theory `H` counts it as meaningless, equal to `Ω`; the `Aton` makes it the `empty` response. The lazy λ-calculus also keeps it apart from `Ω`: it observes weak head normal forms, and `Y K` reaches one (Abramsky, 1990).

### Closest Calculi

- **ρ-calculus** — abstraction over a pattern, `P → M`, with matching as its main rule and non-deterministic results; it encodes both λ and first-order rewriting (Cirstea & Kirchner, 2001). It is the nearest match to a literal `{ p | q -> r | s }`.
- **λ-calculus with patterns** — `λP. M` abstracts over a whole term, with a condition on the patterns that keeps it confluent (Klop, van Oostrom & de Vrijer, 2008).
- **SF-calculus** — a factorization combinator `F` reads the inner structure of a term, so it decides the structural equality of normal forms, as `IS` does once both `Args` are reached (Jay & Given-Wilson, 2011).
