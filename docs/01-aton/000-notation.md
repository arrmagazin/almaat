---
title: "Aton Notation"
description: "The Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form."
keywords: [aton, grammar, notation]
---

The Aton notation writes every formula of the book, in an `aton` code fence under its definition. A blank line ends a formula, and any other line continues it, so one formula may span several lines. A `{…}` that holds another opens at the end of its line, its body goes one indent deeper, and its `}` closes on a line of its own. A line opens one Match at most: two Matches side by side break before the loosest operator between them, and the next line goes one indent deeper. A Match of several arms that would make its line longer than 60 characters puts each arm on a line of its own, one indent deeper and led by `|`, the first arm too: its `{` ends the line before, and its `}` starts the line after. `//` starts a comment that runs to the end of its line: `"/" := <p,q> (![q == 0])[(p, q)] // short p / q`.

```sh
# *NOTE*: `X…` is a row of `X`, any length, joined by the mark around it: `,` in `<…>`, `(…)` and after a binder.
# *NOTE*: a bound name, an arg or a name a Pattern or a binder bound, always overrides a free one, a name defined before: in an 'Expr' and in a 'Pattern' alike.

Aton ::= `"Name" := Formula` # gives the 'Name' to the 'Formula'

Aton ::= `"Name" :: <arg…> Expr` # names every Aton that makes the 'Expr' hold in place of 'Name': see Class on the Aton page

Formula ::= `<arg…> { Match }` # takes the args, then the Match takes one more `Arg`; `<>` is omitted when there are no args
Formula ::= `<arg…> Expr` # takes the args and gives the 'Expr' itself: `"∖" := <A,B> DOM[!B].A`

arg ::= `name` # an arg the formula takes.
arg ::= `name Q Expr` # an arg the formula takes with infix law where Q is one of `::, ∈, ∉, ∋, ⊆`: the law guards a `:=`, so `<a ∈ T> e` is `<a> (a ∈ T)[e]` and a failed law gives `Z`, and it joins a `::` law; `a :: P` is `Hold[P][a]`, `a ∋ x` is `x ∈ a`; the 'Expr' names no arg after its own, and a `>` in it takes brackets: `"Root" := <G, v ∈ Vertex[G]> (Ingoing[G][v] == Z)[v]`.

Match ::= `Pattern ➔ Expr` # one arm: the 'Expr' responds to an `Arg` the 'Pattern' matches: `"U" := { x ➔ x }`.
Match ::= `Match | Pattern ➔ Expr` # arms joined by `|`; the last pattern is `*`, so every `Arg` gets a response. Tried left to right, the first matching pattern gives its response: `"#" := { Z ➔ Z | * ➔ U }`.

Pattern ::= `name` # a name that is not an arg matches any `Arg` and names it in the response; a defined name does so only as the one pattern of its Match: `{ i ➔ … }`.
Pattern ::= `Expr` # matches the `Arg` identical to the 'Expr': an arg, `A` in `@`, or a defined name in a Match of several patterns, `Z` in `#`.
Pattern ::= `(name…)` # matches a `Tuple` and names its parts.
Pattern ::= `@[name]` # matches a `Ton` and names its `Element`: `"ι" := { @[a] ➔ a | * ➔ Z }`.
Pattern ::= `*` # matches any `Arg` the patterns before it missed, and names none: a response that uses the `Arg` takes a `name` pattern instead.

Expr ::= `name` # an arg, a name a Pattern or a binder bound, or a name defined before.
Expr ::= `Expr[Expr]` # applies the first 'Expr' to the second, its one `Arg`, into an `Aton`; several args go one at a time: `F[a][b]`.
Expr ::= `Q name… ∈ Expr: Expr` # a binder 'Q' (`∀`, `∃`, `Σ`, `Π`, `max`, `min`, `argmax`, `argmin`) takes the Set, then `{ name ➔ Expr }`, one name at a time: `∀a, b ∈ S: e` is `∀[S][{ a ➔ ∀[S][{ b ➔ e }] }]`; the last 'Expr' runs to the end of its group.
Expr ::= `Q name…: Expr` # the same over no Set: `max j: e` is `max[{ j ➔ e }]`.
Expr ::= `Expr ? Expr : Expr` # the Conditional: `C ? A : B` is `?:[C][A][B]`, `A` where `C` holds and `B` elsewhere.
```
