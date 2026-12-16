---
title: "Aton"
description: "Aton, the sole primitive, and the primitive Atons: Proston and Puston, Indicator, Invertor, Veron and Also."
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
