---
title: "Eton Notation"
description: "The Eton notation: a definition, a Formula, a Match, a Pattern, an Expr, and a Proof, one rule per form."
keywords: [eton, grammar, notation]
---

The `Eton notation` writes every formula of the book, in an `Eton` code fence under its definition. A blank line ends a formula, and any other line continues it, so one formula may span several lines. A `{…}` that holds another opens at the end of its line, its body goes one indent deeper, and its `}` closes on a line of its own. A line opens one Match at most: two Matches side by side break before the loosest operator between them, and the next line goes one indent deeper. A Match of several arms that would make its line longer than 60 characters puts each arm on a line of its own, one indent deeper and led by `|`, the first arm too: its `{` ends the line before, and its `}` starts the line after. `//` starts a comment that runs to the end of its line: `"/" := <p,q> (![q == 0])[(p, q)] // short p / q`. A law may carry its `Proof`: each Reason takes a line of its own, one indent deeper than the law and led by `∵`.

```sh
# *NOTE*: `X…` is a row of `X`, any length, joined by the mark around it: `,` in `<…>`, `(…)`, after a binder and between quoted names; each `Reason` is led by a `∵` of its own.
# *NOTE*: a bound name, an arg or a name a Pattern or a binder bound, always overrides a free one, a name defined before: in an 'Expr' and in a 'Pattern' alike.

Eton ::= `"Name" := Formula` # gives the 'Name' to the 'Formula'

Eton ::= `"Name" :: <arg…> Expr` # names every Eton that makes the 'Expr' hold in place of 'Name': see Class on the Eton page

Eton ::= `"Name" :: <arg…> Expr ∵ Reason…` # a law with its Proof: the law follows from its Reasons. Each arg is a bare name and stands for any Eton; a `∀` names the Elements of a Set. A Proof that reuses the law takes any Eton for each arg: `"PustonLeftNil" :: <A> Z.A IS Z ∵ Z.A IS { x ➔ Z } IS Z`.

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
Expr ::= `Expr[Expr]` # applies the first 'Expr' to the second, its one `Arg`, into an `Eton`; several args go one at a time: `F[a][b]`.
Expr ::= `Q name… ∈ Expr: Expr` # a binder 'Q' (`∀`, `∃`, `Σ`, `Π`, `max`, `min`, `argmax`, `argmin`) takes the Set, then `{ name ➔ Expr }`, one name at a time: `∀a, b ∈ S: e` is `∀[S][{ a ➔ ∀[S][{ b ➔ e }] }]`; the last 'Expr' runs to the end of its group.
Expr ::= `Expr ? Expr : Expr` # the Conditional: `C ? A : B` is `?:[C][A][B]`, `A` where `C` holds and `B` elsewhere.

Reason ::= `"Name"…` # the laws that the Proof reuses, by name: only the first Reason may be this row: `∵ "NextIterate", "NumbersCommute"`. A step needs each of them: without it, that step no longer follows.
Reason ::= `Expr` # a step: a law of its own, which follows from the reused laws and the steps above it, with no induction of its own. The law follows from its steps alone: a step states what each reused law gives, and the law concludes for all `Numerals` from a step for `U` and a step from `k` to `Next.k`. An arg of the law stands for the same Eton in each step. A name that a `∀` at the head of the law binds keeps its Set in the step: under `∀n ∈ Numerals:`, the step `Next^n IS n` is `∀n ∈ Numerals: Next^n IS n`.
```
