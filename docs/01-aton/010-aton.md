---
title: "Aton"
description: "Aton, the sole primitive, and the primitive Atons: Proston and Puston; Indicator, Invertor, Veron; Also, Conditional; Class."
keywords: [aton]
---

## Aton

Aton
: *transition* between `Atons` settled by a formula, written in the [Aton Notation](000-notation.md).

*DEF*: `Atons` given in query part *called* **`Arg`**, and its corresponding one in the body *called* **`Spond`**.

*DEF*: a `Spond` reached in finitely many steps, taken in some order, *called* **`constructive`**, *otherwise* **`divergent`**.

*REF*: (λ-calculus) λ-term, whose `constructive` `Spond` is weakly normalizing: some order of steps ends, as for `K I Ω`.

## Puston and Proston

Proston
: `Aton` responding *always* with `Arg`.

```aton
"U" := { x ➔ x }
```

*DEF*: response with the `Arg` itself *called* **`straight`**.

*DEF*: response with the `Proston` *called* **`upper`**.

*REF*: (λ-calculus) `I`, that is `λx. x`.

---

Puston
: `Aton` responding *always* with itself.

```aton
"Z" := { * ➔ Z }
```

*DEF*: response with `Puston` *called* **`empty`**, *otherwise* **`valent`**.

*HINT*: `U[x]` is `x` and `Z[x]` is `Z`. So a condition that gives `U` or `Z` works as a guard: `(cond)[x]` passes `x` where the condition holds, and gives `Z` elsewhere.

*REF*: (λ-calculus) `Y K`, which eats every argument: `Y K x = Y K`.

## Indicator, Invertor, Veron

Indicator
: `Aton` responding `empty` only to `Puston`, otherwise `upper`.

```aton
"#" := { Z ➔ Z | * ➔ U }
```

---

Invertor
: `Aton` responding `upper` only to `Puston`, otherwise `empty`.

```aton
"!" := { Z ➔ U | * ➔ Z }
```

---

Veron (`⊤`)
: `Aton` responding *always* `upper`.

```aton
"⊤" := { * ➔ U }
```

*REF*: (λ-calculus) `K I`, that is `λx. λy. y`, Church's *false*, while the `Aton` tells truth by `U` and `Z`.

## Also and Conditional

Also
: `Aton` responding with its second `Arg` where the first one is `upper` or `Veron`, otherwise `empty`.

```aton
";" := <L, M> { U ➔ M | ⊤ ➔ M | * ➔ Z }[L]
```

*NOTE*: written infix: `L ; M`, and `L ; M ; N` for three.

---

Conditional
: `Aton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

```aton
"?:" := <C, A, B> { // short C ? A : B
  x ➔ { Z ➔ B | * ➔ A }[C[x]][x]
}
```

*HINT*: it reads *if `C` then `A` else `B`*.

## Class

Class
: any `Aton` that passes each `Aton` making a law hold in place of its bound name, and absorbs the rest: the law gives `U`, or `⊤`.

```aton
"::" := <L> { X ➔ L[X] ; X }
```

*NOTE*: at a head, `"N" :: <p> law` is `"N" := <p> ::[{ N ➔ law }]`: `N` is bound in the law, and the uses fill `<p>` (`LeftId[A]`).

*NOTE*: a comparison such as `x ∈ S` or `X.A == A` gives `U`. A literal law over every `Arg`, such as `{ x ➔ x ∈ X ⟹ x ∈ S }`, gives `⊤`: it responds `U` to each.

*NOTE*: a literal inside a law ends with `| * ➔ U`, as in `{ (x, y) ➔ e | * ➔ U }`: an `Arg` its pattern misses does not break the law.

*REF*: (set theory) class `{ x | φ(x) }`, with the law as `φ`.
