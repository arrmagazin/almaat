---
title: "Aton"
description: "Aton, the sole primitive, and the primitive Atons: Proston and Puston, Indicator, Invertor, Veron and Also."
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
"U" := { x -> x }
```

*DEF*: response with the `Arg` itself *called* **`straight`**.

*DEF*: response with the `Proston` *called* **`upper`**.

*REF*: (λ-calculus) `I`, that is `λx. x`.

---

Puston
: `Aton` responding *always* with itself.

```aton
"Z" := { * -> Z }
```

*DEF*: response with `Puston` *called* **`empty`**, *otherwise* **`valent`**.

*HINT*: `U[x]` is `x` and `Z[x]` is `Z`. So a condition that gives `U` or `Z` works as a guard: `(cond)[x]` passes `x` where the condition holds, and gives `Z` elsewhere.

*REF*: (λ-calculus) `Y K`, which eats every argument: `Y K x = Y K`.

## Indicator, Invertor, Veron, Also

Indicator
: `Aton` responding `empty` only to `Puston`, otherwise `upper`.

```aton
"#" := { Z | * -> Z | U }
```

---

Invertor
: `Aton` responding `upper` only to `Puston`, otherwise `empty`.

```aton
"!" := { Z | * -> U | Z }
```

---

Veron (`⊤`)
: `Aton` responding *always* `upper`.

```aton
"⊤" := { * -> U }
```

*REF*: (λ-calculus) `K I`, that is `λx. λy. y`, Church's *false*, while the `Aton` tells truth by `U` and `Z`.

---

Also
: `Aton` responding with its second `Arg` where the first one is `upper` or `Veron`, otherwise `empty`.

```aton
";" := <L, M> { U | ⊤ | * -> M | M | Z }[L]
```

*NOTE*: written infix: `L ; M`, and `L ; M ; N` for three.
