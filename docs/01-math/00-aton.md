---
title: "Aton"
description: "Aton, the sole primitive: its grammar, the primitive Atons, Sameness, the Equalities, and the Class of a law."
keywords: [math, aton]
---
## Aton

Aton
: *transition* between `Atons` settled by a pattern-matching formula:

```sh
# *NOTE*: `X…` is a row of `X`, any length, joined by the mark around it: `|` in a Match, `,` in `<…>` and `(…)`.

Aton ::= `"Name" := Formula` # gives the 'Name' to the 'Formula'

Aton ::= `"Name" :: <arg…> Expr` # names every Aton that makes the 'Expr' hold in place of 'Name': see Class below

Formula ::= `<arg…> { Match }` # takes the args, then the Match takes one more `Arg`; `<>` is omitted when there are no args
Formula ::= `<arg…> Expr` # takes the args and gives the 'Expr' itself: `"∖" := <A,B> DOM[!B].A`

Match ::= `x -> Expr` # one pattern, a name: the 'Expr' calls the `Arg` 'x': `"U" := { x -> x }`.
Match ::= `Pattern… | * -> Expr… | Expr` # patterns stand left of `->`, responses right of it, paired by position; the last pattern is `*`, so every `Arg` gets a response. Tried left to right, the first matching pattern gives its response.

Pattern ::= `name` # a name that is not an arg matches any `Arg` and names it in the response, even a name defined before: `{ i -> … }`.
Pattern ::= `Expr` # matches the `Arg` identical to the 'Expr': an arg, `A` in `@`, or a defined name in quotes, `"Z"` in `#`.
Pattern ::= `(name…)` # matches a `Tuple` and names its parts.
Pattern ::= `*` # matches any `Arg` the patterns before it missed, and names none: a response that uses the `Arg` takes a `name` pattern instead.

Expr ::= `name` # an arg, a name a Pattern bound, or a name defined before.
Expr ::= `Expr[Expr]` # applies the first 'Expr' to the second, its one `Arg`, into an `Aton`; several args go one at a time: `F[a][b]`.
```

*DEF*: `Atons` given in query part *called* **`Arg`**, and its corresponding one in the body *called* **`Spond`**.

*DEF*: a `Spond` reached in finitely many steps, taken in some order, *called* **`constructive`**, *otherwise* **`divergent`**.

## Puston and Proston

Proston
: `Aton` responding *always* with `Arg`.

> `"U" := { x -> x }`

*DEF*: response with the `Arg` itself *called* **`straight`**.

*DEF*: response with the `Proston` itself *called* **`upper`**.

---

Puston
: `Aton` responding *always* with itself.

> `"Z" := { * -> Z }`

*DEF*: response with `Puston` *called* **`empty`**, *otherwise* **`valent`**.

*HINT*: `U[x]` is `x` and `Z[x]` is `Z`. So a condition that gives `U` or `Z` works as a guard: `(cond)[x]` passes `x` where the condition holds, and gives `Z` elsewhere.

## Indicator, Invertor, Veron, Also

Indicator
: `Aton` responding `empty` only to `Puston`, otherwise `upper`.

> `"#" := { "Z" | * -> Z | U }`

*HINT*: `#[Z]`: the `Arg` `Z` matches the first pattern `"Z"`, so the response is `Z`. `#[x]` for any other `x`: `Z` misses, `*` matches, so the response is `U`.

---

Invertor
: `Aton` responding `upper` only to `Puston`, otherwise `empty`.

> `"!" := { "Z" | * -> U | Z }`

---

Veron (`⊤`)
: `Aton` responding *always* `upper`.

> `"⊤" := { * -> U }`

---

Also
: `Aton` responding with its second `Arg` where the first is `upper` or `Veron`, otherwise `empty`.

> `";" := <L, M> { "U" | "⊤" | * -> M | M | Z }[L]`

*NOTE*: written infix: `L ; M`, and `L ; M ; N` for three.

## Sameness

*DEF*: `Atons` are `identical` when one's formula text 'is or can become' equal to the other's.

This equality can be *inferred* by sequence of following *conversions*:

- α-renaming a name of a bound parameter: `{ a -> a }` <=> `{ b -> b }`
- β-application: `(a -> {a})[s]` <=> `{s}`
- η-conversion: `x -> f[x]` <=> `f` .
- case split: a pattern test on the `Arg` of two literals that stays undecided splits that `Arg`: once it *is* the pattern, once it *is not*; the literals are the same when every case agrees: `@[U].@[U]` <=> `@[U]`, both `U` on `U` and `Z` elsewhere.

*NOTE*: whether two `Atons` can become the same text is undecidable in general (Church, 1936). So `IS` responds `U` once its `Args` become the same text, in every case of a split, and `Z` only once both are reached in finitely many steps and still differ; otherwise its `Spond` is `divergent`. The SF-calculus likewise decides equality on normal forms only (Jay & Given-Wilson, 2011).

---

Ton
: `Aton` responding `straight` on `identical` `Args`, otherwise `empty`.

> `"@" := <A> { A | * -> A | Z }`

---

IsSame
: `Aton` responding `upper` on `identical` `Args`, otherwise `empty`.

> `"IS" := <A> { A | * -> U | Z }` # infix: `A IS B`

## Equality

Intensional Equality *(Sutnaja Rownost)*
: every `Aton`-probe responds to `A` and `B` with coinciding responses.

> `"===" := <A,B> { x -> x[A] IS x[B] }`

*NOTE*: Leibniz's *identity of indiscernibles*, `∀F: F(a) ⟺ F(b) ⟹ a = b`, which second-order logic takes as the definition of equality (*Leibniz equality*). Here the quantifier ranges over `Aton` probes, not over a separate universe of predicates.

*NOTE*: its negation, *intensional distinguishability*, holds when some probe tells `A` from `B`.

*NOTE*: `A === B` holds exactly when `A IS B` does: the probe `U` gives `U[A] IS U[B]`, that is `A IS B`, and *textually identical* `Atons` give *textually identical* responses to every probe.

---

Extensional Equality *(Zmestavaja Rownost)*
: every `Aton` receives coinciding responses from `A` and `B`.

> `"==" := <A,B> { x -> A[x] IS B[x] }`

*NOTE*: ZFC's *axiom of extensionality*, `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`.

*NOTE*: type theory's *function extensionality*, `(∀x: f(x) = g(x)) ⟹ f = g`.

*NOTE*: the two coincide for `Atons` that answer each `Arg` with itself or with `Z`: there, membership *is* the response, `A[z] IS z`.

---

Equality *(Pownaja Rownost)*
: both `Intensional Equality` and `Extensional Equality` hold.

> `"=" := <A,B> { x -> (A === B)[x] ; (A == B)[x] }`

*HINT*: `Also` gives `(A == B)[x]` only where `(A === B)[x]` is `U`, and `Z` elsewhere: both must give `U`.

*NOTE*: the two halves collapse into one in classical set theory, where an object *is* its extension.

## Law

Class
: any `Aton` that passes each `Aton` making a law hold in place of its bound name, and absorbs the rest: the law gives `U`, or `⊤`.

> `"::" := <L> { X -> { "U" | "⊤" | * -> X | X | Z }[L[X]] }`

*NOTE*: set theory's class `{ x | φ(x) }`, with the law as `φ`.

*NOTE*: at a head, `"N" :: <p> law` is `"N" := <p> ::[{ N -> law }]`: `N` is bound in the law, and the uses fill `<p>` (`LeftId[A]`).

*NOTE*: a comparison such as `x ∈ S` gives `U`. A law over every probe, such as `X.A == A`, gives `⊤`: it responds `U` to each probe. Writing `law == ⊤` adds nothing, since it holds exactly where the law does.

*NOTE*: a literal inside a law ends with `| * -> U`, as in `{ (x, y) | * -> e | U }`: an `Arg` its pattern misses does not break the law.
