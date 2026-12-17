---
title: "Equality"
description: "Sameness of Atons, the Ton and IsSame, the Intensional, Extensional and full Equality, Class, and Conditional."
keywords: [aton, equality, class]
---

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

```aton
"@" := <A> { A | * -> A | Z }
```

---

IsSame
: `Aton` responding `upper` on `identical` `Args`, otherwise `empty`.

```aton
"IS" := <A> { A | * -> U | Z } // infix A IS B
```

*NOTE*: a rule that compares two subterms is not left-linear, and such a rule can cost λ its confluence: adding surjective pairing does (Klop, 1980). `IS` and every constant pattern are tests of this kind, so the Church–Rosser theorem does not carry over from λ for free.

*NOTE*: two names defined alike never become the same text: resolving `Z' := { * -> Z' }` always leaves `Z'` where `Puston` leaves `Z`, and renaming reaches bound names only. As every equality here comes down to `IS`, `Z'` and `Puston` stay apart under all three, while λ gives both the same Böhm tree.

*REF*: (λ-calculus) α-, β- and δ-conversion: renaming bound names, applying, resolving names.

## Equality

Intensional Equality *(Sutnaja Rownost)*
: every `Aton`-probe responds to `A` and `B` with coinciding responses.

```aton
"===" := <A,B> { x -> x[A] IS x[B] } IS ⊤
```

*NOTE*: the quantifier of Leibniz equality here ranges over `Aton` probes, not over a separate universe of predicates.

*NOTE*: its negation, *intensional distinguishability*, holds when some probe tells `A` from `B`.

*NOTE*: `A === B` holds exactly when `A IS B` does: the probe `U` gives `U[A] IS U[B]`, that is `A IS B`, and *textually identical* `Atons` give *textually identical* responses to every probe.

*REF*: (Leibniz) identity of indiscernibles, `∀F: F(a) ⟺ F(b) ⟹ a = b`; (second-order logic) Leibniz equality, the definition of equality; (λ-calculus) conversion itself, since `===` coincides with `IS`.

---

Extensional Equality *(Zmestavaja Rownost)*
: every `Aton` receives coinciding responses from `A` and `B`.

```aton
"==" := <A,B> { x -> A[x] IS B[x] } IS ⊤
```

*NOTE*: the axiom of extensionality and function extensionality coincide for `Atons` that answer each `Arg` with itself or with `Z`: there, membership *is* the response, `A[z] IS z`.

*REF*: (ZFC) axiom of extensionality, `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`; (type theory) function extensionality, `(∀x: f(x) = g(x)) ⟹ f = g`; (λ-calculus) conversion plus the ω-rule: equal responses to every closed argument make two terms equal.

---

Equality *(Pownaja Rownost)*
: both `Intensional Equality` and `Extensional Equality` hold.

```aton
"=" := <A,B> (A === B) ; (A == B)
```

*HINT*: `Also` gives `A == B` only where `A === B` is `U`, and `Z` elsewhere: both must give `U`.

*REF*: (classical set theory) equality, where an object *is* its extension and the two halves collapse into one.

## Class

Class
: any `Aton` that passes each `Aton` making a law hold in place of its bound name, and absorbs the rest: the law gives `U`, or `⊤`.

```aton
"::" := <L> { X -> L[X] ; X }
```

*NOTE*: at a head, `"N" :: <p> law` is `"N" := <p> ::[{ N -> law }]`: `N` is bound in the law, and the uses fill `<p>` (`LeftId[A]`).

*NOTE*: a comparison such as `x ∈ S` or `X.A == A` gives `U`. A literal law over every `Arg`, such as `{ x -> x ∈ X ⟹ x ∈ S }`, gives `⊤`: it responds `U` to each.

*NOTE*: a literal inside a law ends with `| * -> U`, as in `{ (x, y) | * -> e | U }`: an `Arg` its pattern misses does not break the law.

*REF*: (set theory) class `{ x | φ(x) }`, with the law as `φ`.

## Conditional

Ternary Conditional
: `Aton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

```aton
"?:" := <C, A, B> { // short C ? A : B
  x -> {
    Z | * -> B | A
  }[C[x]][x]
}
```

*HINT*: it reads *if `C` then `A` else `B`*.
