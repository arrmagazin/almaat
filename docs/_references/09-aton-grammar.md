---
title: "Aton Grammar"
description: "The grammar of the Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form."
keywords: [appendices, aton, grammar, notation]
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
