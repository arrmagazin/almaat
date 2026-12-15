---
title: "Aton"
description: "Aton, the sole primitive: its grammar, the primitive Atons, Sameness, the Equalities, and the Lawful Atons of a law."
keywords: [math, aton]
---
## Aton

Aton
: *transition* between `Atons` settled by a pattern-matching formula:

```sh
Aton ::= `"Name" := Formula` # gives the 'Name' to the 'Formula'

Aton ::= `"Name" :: <arg, …> Expr` # names every Aton that makes the 'Expr' hold in place of 'Name': see Lawful below

Formula ::= `<arg, …> { Match }` # takes the args, then the Match takes one more `Arg`; `<…>` is omitted when there are no args
Formula ::= `<arg, …> Expr` # takes the args and gives the 'Expr' itself: `"∖" := <A,B> DOM[!B].A`

Match ::= `Pattern | … | * -> Expr | … | Expr<*>` # patterns stand left of `->`, responses right of it, paired by position; `Expr<*>` is a response that uses `*`, the `Arg` itself.

# *NOTE*: Tried left to right, the first matching pattern gives its response.

Pattern ::= `-` # never matches, so its response is never given.
Pattern ::= `name` # a name not bound yet matches any `Arg` and names it in the response: `{ x -> … }`.
Pattern ::= `Expr` # matches the `Arg` identical to the 'Expr': `Z` in `#`, `A` in `@`.
Pattern ::= `(name, …)` # matches a `Tuple` and names its parts.
Pattern ::= `*` # matches any `Arg` the patterns before it missed; in a response, `*` is that `Arg`.

Expr ::= `...` # the args and the names defined before, applied to each other into an `Aton`.
Expr ::= `A[x]` # applies 'A' to one `Arg`; several args go one at a time: `F[a][b]`.
```

*DEF*: `Atons` given in query part *called* **`Arg`**, and its corresponding one in the body *called* **`Spond`**.

*DEF*: a `Spond` reached in finitely many steps, taken in some order, *called* **`constructive`**, *otherwise* **`divergent`**.

## Puston and Proston

Proston
: `Aton` responding *always* with `Arg`.

> `"U" := { * -> * }`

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

> `"#" := { Z | * -> Z | U }`

*HINT*: `#[Z]`: the `Arg` `Z` matches the first pattern `Z`, so the response is `Z`. `#[x]` for any other `x`: `Z` misses, `*` matches, so the response is `U`.

---

Invertor
: `Aton` responding `upper` only to `Puston`, otherwise `empty`.

> `"!" := { Z | * -> U | Z }`

---

Veron (`⊤`)
: `Aton` responding *always* `upper`.

> `"⊤" := { * -> U }`

---

Also
: `Aton` responding with its second `Arg` where the first is `upper` or `Veron`, otherwise `empty`.

> `";" := <L, M> { U | ⊤ | * -> M | M | Z }[L]`

*NOTE*: written infix: `L ; M`, and `L ; M ; N` for three.

## Sameness

*DEF*: `Atons` are `identical` when one's formula text is or can become equal to the other's.

It can be inferred by sequence of following *conversions*:

- α-renaming a name of a bound parameter, `*` included: `{ a -> a }` <=> `{ b -> b }` <=> `{ * -> * }`,
- β-application: `(a -> {a})[s]` <=> `{s}`
- η-conversion: `x -> f[x]` <=> `f` .

*NOTE*: whether two `Atons` can become the same text is undecidable in general (Church, 1936). So `IS` responds `U` once its `Args` become the same text, and `Z` only once both are reached in finitely many steps and still differ; otherwise its `Spond` is `divergent`. The SF-calculus likewise decides equality on normal forms only (Jay & Given-Wilson, 2011).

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

> `"===" := <A,B> { * -> *[A] IS *[B] }`

*NOTE*: Leibniz's *identity of indiscernibles*, `∀F: F(a) ⟺ F(b) ⟹ a = b`, which second-order logic takes as the definition of equality (*Leibniz equality*). Here the quantifier ranges over `Aton` probes, not over a separate universe of predicates.

*NOTE*: its negation, *intensional distinguishability*, holds when some probe tells `A` from `B`.

*NOTE*: `A === B` holds exactly when `A IS B` does: the probe `U` gives `U[A] IS U[B]`, that is `A IS B`, and *textually identical* `Atons` give *textually identical* responses to every probe.

---

Extensional Equality *(Zmestavaja Rownost)*
: every `Aton` receives coinciding responses from `A` and `B`.

> `"==" := <A,B> { * -> A[*] IS B[*] }`

*NOTE*: ZFC's *axiom of extensionality*, `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`.

*NOTE*: type theory's *function extensionality*, `(∀x: f(x) = g(x)) ⟹ f = g`.

*NOTE*: the two coincide for `Atons` that answer each `Arg` with itself or with `Z`: there, membership *is* the response, `A[z] IS z`.

---

Equality *(Pownaja Rownost)*
: both `Intensional Equality` and `Extensional Equality` hold.

> `"=" := <A,B> { * -> (A === B)[*] ; (A == B)[*] }`

*HINT*: `Also` gives `(A == B)[x]` only where `(A === B)[x]` is `U`, and `Z` elsewhere: both must give `U`.

*NOTE*: the two halves collapse into one in classical set theory, where an object *is* its extension.

## Law

Lawful
: `Aton` that passes each `Aton` making a law hold in place of its bound name, and absorbs the rest: the law gives `U`, or `⊤`.

> `"::" := <L> { X -> { U | ⊤ | * -> X | X | Z }[L[X]] }`

*NOTE*: at a head, `"N" :: <p> law` is `"N" := <p> ::[{ N -> law }]`: `N` is bound in the law, and the uses fill `<p>` (`LeftId[A]`).

*NOTE*: a comparison such as `x ∈ S` gives `U`. A law over every probe, such as `X.A == A`, gives `⊤`: it responds `U` to each probe. Writing `law == ⊤` adds nothing, since it holds exactly where the law does.

*NOTE*: inside a law, a literal `{ (x, y) -> e }` is `{ (x, y) | * -> e | U }`: an `Arg` its pattern misses does not break the law.

## Sources

- [Abstract syntax tree (Wikipedia)](https://en.wikipedia.org/wiki/Abstract_syntax_tree) — what the types of the grammar block describe.
- [Pattern matching (Wikipedia)](https://en.wikipedia.org/wiki/Pattern_matching) — first-match clauses with a catch-all, the reading of a literal.
- [Currying (Wikipedia)](https://en.wikipedia.org/wiki/Currying) — `A[x][y]`: a response that is itself applied.
- [Identity of Indiscernibles (Wikipedia)](https://en.wikipedia.org/wiki/Identity_of_indiscernibles) — `∀x∀y[∀F(Fx ⟺ Fy) -> x = y]`; grounds `≠` and `=`.
- [Axiom of Extensionality (Wikipedia)](https://en.wikipedia.org/wiki/Axiom_of_extensionality) — `∀x∀y[∀z(z ∈ x ⟺ z ∈ y) -> x = y]`; grounds `==` for a `Set`.
- [Extensionality (Wikipedia)](https://en.wikipedia.org/wiki/Extensionality) — the general principle, including function extensionality: equality by external behavior rather than internal definition.
- [Intension (Wikipedia)](https://en.wikipedia.org/wiki/Intension) — intension as the properties connoted, extension as the referents: why `x[a]` is the intensional side and `a[x]` the extensional one.
- [Extensional and intensional definitions (Wikipedia)](https://en.wikipedia.org/wiki/Extensional_and_intensional_definitions) — the same contrast applied to definitions: listing instances versus stating conditions.
- [Extensional type theory (nLab)](https://ncatlab.org/nlab/show/extensional+type+theory) — intensional identity is so named because it does *not* validate function extensionality; the reason `==` is the extensional criterion.
- [Equality (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Equality_(mathematics)) — broader survey of equality notions.
- [Bisimulation (Wikipedia)](https://en.wikipedia.org/wiki/Bisimulation) — bisimilarity is the union of all bisimulations, the greatest fixed point; the only solution of a recursive `Equality` over `Aton`.
- [Coinduction (Wikipedia)](https://en.wikipedia.org/wiki/Coinduction) — `μF` as the intersection of `F`-closed sets, `νF` as the union of `F`-consistent sets; why a recursive equation names two relations.
- [Non-well-founded set theory (Wikipedia)](https://en.wikipedia.org/wiki/Non-well-founded_set_theory) — AFA: bisimilar sets are equal; the set theory whose equality a recursive `Equality` would reproduce.
- [Mostowski collapse lemma (Wikipedia)](https://en.wikipedia.org/wiki/Mostowski_collapse_lemma) — equality grounded by well-founded recursion; what `Aton` lacks, since `U[x] = x`.
- [Impredicativity (Wikipedia)](https://en.wikipedia.org/wiki/Impredicativity) — a definition that quantifies over what it defines; a recursive `Equality` ranges over probes that include `Equality` itself.
- [Scott–Curry theorem (Wikipedia)](https://en.wikipedia.org/wiki/Scott%E2%80%93Curry_theorem) — equivalence of λ-terms is undecidable; a behavioral `Equality` is never a `Predicate`.
- [Gordon, *A Tutorial on Co-induction and Functional Programming* (1994)](https://www.microsoft.com/en-us/research/wp-content/uploads/1994/01/fp94.pdf) — induction and coinduction derived dually from Tarski–Knaster; bisimilarity coincides with contextual equivalence.
