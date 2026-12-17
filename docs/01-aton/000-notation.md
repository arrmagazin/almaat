---
title: "Aton Notation"
description: "The Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form."
keywords: [aton, grammar, notation]
---

The Aton notation writes every formula of the book, in an `aton` code fence under its definition. A blank line ends a formula, and any other line continues it, so one formula may span several lines. A `{…}` that holds another opens at the end of its line, its body goes one indent deeper, and its `}` closes on a line of its own. A line holds one `->` at most: two lambdas side by side break before the loosest operator between them, and the next line goes one indent deeper. `//` starts a comment that runs to the end of its line: `"/" := <p,q> (![q == 0])[(p, q)] // short p / q`.

```sh
# *NOTE*: `X…` is a row of `X`, any length, joined by the mark around it: `|` in a Match, `,` in `<…>`, `(…)` and after a binder.
# *NOTE*: a bound name, an arg or a name a Pattern or a binder bound, always overrides a free one, a name defined before: in an 'Expr' and in a 'Pattern' alike.

Aton ::= `"Name" := Formula` # gives the 'Name' to the 'Formula'

Aton ::= `"Name" :: <arg…> Expr` # names every Aton that makes the 'Expr' hold in place of 'Name': see Class on the Aton page

Formula ::= `<arg…> { Match }` # takes the args, then the Match takes one more `Arg`; `<>` is omitted when there are no args
Formula ::= `<arg…> Expr` # takes the args and gives the 'Expr' itself: `"∖" := <A,B> DOM[!B].A`

arg ::= `name` # an arg the formula takes.
arg ::= `name Q Expr` # an arg the formula takes with infix law where Q is one of `::, ∈, ∉, ∋, ⊆`: the law guards a `:=` and joins a `::` law; `a :: P` is `Hold[P][a]`, `a ∋ x` is `x ∈ a`; the 'Expr' names no arg after its own, and a `>` in it takes brackets: `"Root" := <G, v ∈ Vertex[G]> (Ingoing[G][v] == Z)[v]`.

Match ::= `x -> Expr` # one pattern, a name: the 'Expr' calls the `Arg` 'x': `"U" := { x -> x }`.
Match ::= `Pattern… | * -> Expr… | Expr` # patterns stand left of `->`, responses right of it, paired by position; the last pattern is `*`, so every `Arg` gets a response. Tried left to right, the first matching pattern gives its response.

Pattern ::= `name` # a name that is not an arg matches any `Arg` and names it in the response; a defined name does so only as the one pattern of its Match: `{ i -> … }`.
Pattern ::= `Expr` # matches the `Arg` identical to the 'Expr': an arg, `A` in `@`, or a defined name in a Match of several patterns, `Z` in `#`.
Pattern ::= `(name…)` # matches a `Tuple` and names its parts.
Pattern ::= `*` # matches any `Arg` the patterns before it missed, and names none: a response that uses the `Arg` takes a `name` pattern instead.

Expr ::= `name` # an arg, a name a Pattern or a binder bound, or a name defined before.
Expr ::= `Expr[Expr]` # applies the first 'Expr' to the second, its one `Arg`, into an `Aton`; several args go one at a time: `F[a][b]`.
Expr ::= `Q name… ∈ Expr: Expr` # a binder 'Q' (`∀`, `∃`, `Σ`, `Π`, `max`, `min`, `argmax`, `argmin`) takes the Set, then `{ name -> Expr }`, one name at a time: `∀a, b ∈ S: e` is `∀[S][{ a -> ∀[S][{ b -> e }] }]`; the last 'Expr' runs to the end of its group.
Expr ::= `Q name…: Expr` # the same over no Set: `max j: e` is `max[{ j -> e }]`.
Expr ::= `Expr ? Expr : Expr` # the Ternary Conditional: `C ? A : B` is `?:[C][A][B]`, `A` where `C` holds and `B` elsewhere.
```
