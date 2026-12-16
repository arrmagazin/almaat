---
title: "Aton"
description: "Aton, the sole primitive: the primitive Atons, Sameness, the Equalities, and the Class of a law."
keywords: [aton]
---
## Aton

Aton
: *transition* between `Atons` settled by a pattern-matching formula, written in the [Aton Grammar](000-grammar.md).

*DEF*: `Atons` given in query part *called* **`Arg`**, and its corresponding one in the body *called* **`Spond`**.

*DEF*: a `Spond` reached in finitely many steps, taken in some order, *called* **`constructive`**, *otherwise* **`divergent`**.

*REF*: λ-term (λ-calculus), whose `constructive` `Spond` is weakly normalizing: some order of steps ends, as for `K I Ω`.

## Puston and Proston

Proston
: `Aton` responding *always* with `Arg`.

> `"U" := { x -> x }`

*DEF*: response with the `Arg` itself *called* **`straight`**.

*DEF*: response with the `Proston` *called* **`upper`**.

*REF*: `I`, that is `λx. x` (λ-calculus).

---

Puston
: `Aton` responding *always* with itself.

> `"Z" := { * -> Z }`

*DEF*: response with `Puston` *called* **`empty`**, *otherwise* **`valent`**.

*HINT*: `U[x]` is `x` and `Z[x]` is `Z`. So a condition that gives `U` or `Z` works as a guard: `(cond)[x]` passes `x` where the condition holds, and gives `Z` elsewhere.

*REF*: `Y K`, which eats every argument: `Y K x = Y K` (λ-calculus).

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

*REF*: `K I`, that is `λx. λy. y`, Church's *false* (λ-calculus), while the `Aton` tells truth by `U` and `Z`.

---

Also
: `Aton` responding with its second `Arg` where the first is `upper` or `Veron`, otherwise `empty`.

> `";" := <L, M> { U | ⊤ | * -> M | M | Z }[L]`

*NOTE*: written infix: `L ; M`, and `L ; M ; N` for three.

## Sameness

*DEF*: `Atons` are `identical` when one's formula text 'is or can become' equal to the other's.

This equality can be *inferred* by sequence of following *conversions*:

- α-renaming a name of a bound parameter: `{ a -> a }` <=> `{ b -> b }`
- β-application: `{ a -> {a} }[s]` <=> `{s}`
- η-conversion: `{ x -> f[x] }` <=> `f`
- case split: a pattern test on the `Arg` of two literals that stays undecided splits that `Arg`: once it *is* the pattern, once it *is not*; the literals are the same when every case agrees: `@[U].@[U]` <=> `@[U]`, both `U` on `U` and `Z` elsewhere.

*NOTE*: whether two `Atons` can become the same text is undecidable in general (Church, 1936). So `IS` responds `U` once its `Args` become the same text, in every case of a split, and `Z` only once both are reached in finitely many steps and still differ; otherwise its `Spond` is `divergent`. The SF-calculus likewise decides equality on normal forms only (Jay & Given-Wilson, 2011).

---

Ton
: `Aton` responding `straight` on `identical` `Args`, otherwise `empty`.

> `"@" := <A> { A | * -> A | Z }`

---

IsSame
: `Aton` responding `upper` on `identical` `Args`, otherwise `empty`.

> `"IS" := <A> { A | * -> U | Z }` — infix `A IS B`

*NOTE*: a rule that compares two subterms is not left-linear, and such a rule can cost λ its confluence: adding surjective pairing does (Klop, 1980). `IS` and every constant pattern are tests of this kind, so the Church–Rosser theorem does not carry over from λ for free.

*NOTE*: two names defined alike never become the same text: resolving `Z' := { * -> Z' }` always leaves `Z'` where `Puston` leaves `Z`, and renaming reaches bound names only. As every equality here comes down to `IS`, `Z'` and `Puston` stay apart under all three, while λ gives both the same Böhm tree.

*REF*: α-, β- and δ-conversion: renaming bound names, applying, resolving names (λ-calculus).

## Equality

Intensional Equality *(Sutnaja Rownost)*
: every `Aton`-probe responds to `A` and `B` with coinciding responses.

> `"===" := <A,B> { x -> x[A] IS x[B] } IS ⊤`

*NOTE*: the quantifier of Leibniz equality here ranges over `Aton` probes, not over a separate universe of predicates.

*NOTE*: its negation, *intensional distinguishability*, holds when some probe tells `A` from `B`.

*NOTE*: `A === B` holds exactly when `A IS B` does: the probe `U` gives `U[A] IS U[B]`, that is `A IS B`, and *textually identical* `Atons` give *textually identical* responses to every probe.

*REF*: identity of indiscernibles (Leibniz), `∀F: F(a) ⟺ F(b) ⟹ a = b`; Leibniz equality, the definition of equality (second-order logic); conversion itself (λ-calculus), since `===` coincides with `IS`.

---

Extensional Equality *(Zmestavaja Rownost)*
: every `Aton` receives coinciding responses from `A` and `B`.

> `"==" := <A,B> { x -> A[x] IS B[x] } IS ⊤`

*NOTE*: the axiom of extensionality and function extensionality coincide for `Atons` that answer each `Arg` with itself or with `Z`: there, membership *is* the response, `A[z] IS z`.

*REF*: axiom of extensionality (ZFC), `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`; function extensionality (type theory), `(∀x: f(x) = g(x)) ⟹ f = g`; conversion plus the ω-rule: equal responses to every closed argument make two terms equal (λ-calculus).

---

Equality *(Pownaja Rownost)*
: both `Intensional Equality` and `Extensional Equality` hold.

> `"=" := <A,B> (A === B) ; (A == B)`

*HINT*: `Also` gives `A == B` only where `A === B` is `U`, and `Z` elsewhere: both must give `U`.

*REF*: equality (classical set theory), where an object *is* its extension and the two halves collapse into one.

## Class

Class
: any `Aton` that passes each `Aton` making a law hold in place of its bound name, and absorbs the rest: the law gives `U`, or `⊤`.

> `"::" := <L> { X -> L[X] ; X }`

*NOTE*: at a head, `"N" :: <p> law` is `"N" := <p> ::[{ N -> law }]`: `N` is bound in the law, and the uses fill `<p>` (`LeftId[A]`).

*NOTE*: a comparison such as `x ∈ S` or `X.A == A` gives `U`. A literal law over every `Arg`, such as `{ x -> x ∈ X ⟹ x ∈ S }`, gives `⊤`: it responds `U` to each.

*NOTE*: a literal inside a law ends with `| * -> U`, as in `{ (x, y) | * -> e | U }`: an `Arg` its pattern misses does not break the law.

*REF*: class `{ x | φ(x) }` (set theory), with the law as `φ`.
