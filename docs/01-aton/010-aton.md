---
title: "Aton"
description: "Aton, the sole primitive, and the primitive Atons: Proston, Veron, Puston and Bottom; Indicator and Invertor; Also, Conditional; Class."
keywords: [aton]
---

## Aton

Aton
: *transition* between `Atons` settled by a formula, written in the [Aton Notation](000-notation.md).

*DEF*: `Atons` given in query part *called* **`Arg`**, and its corresponding one in the body *called* **`Spond`**.

## Proston, Veron, Puston and Bottom

Proston
: `Aton` responding *always* with `Arg`.

```aton
"U" := { x ➔ x }
```

*DEF*: response with the `Arg` itself *called* **`straight`**.

*DEF*: response with the `Proston` *called* **`upper`**.

*REF*: (λ-calculus) `I`, that is `λx. x`.

---

Veron *(Krysha)*
: `Aton` responding *always* `upper`.

```aton
"⊤" := { * ➔ U }
```

*REF*: (λ-calculus) `K I`, that is `λx. λy. y`, Church's *false*, because it *absorbs* its `Arg` (it takes no effect).

---

Puston
: `Aton` responding *always* with itself.

```aton
"Z" := { * ➔ Z }
```

*NOTE*: `Puston` is *falsity in depth*: it *absorbs* `Args` at every depth, while `Veron` *absorbs* one `Arg` only.

*DEF*: response with `Puston` *called* **`empty`**, any other `constructive` response **`valent`**.

*HINT*: `U[x]` is `x` and `Z[x]` is `Z`. So a condition that gives `U` or `Z` works as a guard: `(cond)[x]` passes `x` where the condition holds, and gives `Z` elsewhere.

*REF*: (λ-calculus) `Y K`, which eats every argument: `Y K x = Y K`.

---

Bottom *(Dno)*
: `Aton` responding *never*: it *halts* each of its `Sponds`.

```aton
"⊥" := { x ➔ ⊥[x] }
```

*DEF*: a `Spond` reached in finitely many steps, taken in some order, *called* **`constructive`**, *otherwise* **`divergent`**.

*REF*: (λ-calculus) λ-term, whose `constructive` `Spond` is weakly normalizing: some order of steps ends, as for `K I Ω`: `⊤[⊥[x]]` is `U`, since `⊤` drops its `Arg` unread.

*NOTE*: `Puston` is no `Bottom`: `Z[x]` is reached in one step, so `![Z[x]]` is `U`, while `![⊥[x]]` is `divergent`. No `Aton` tells a `divergent` `Spond` from a late one (Turing, 1936).

*REF*: (λ-calculus) `Ω`, that is `(λx. x x) (λx. x x)`; (domain theory) bottom `⊥`: the value of a computation that never ends.

## Indicator and Invertor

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
"?:" := <C, A, B> {
  x ➔ { Z ➔ B | * ➔ A }[C[x]][x]
}
```

*HINT*: short `C ? A : B`, it reads *if `C` then `A` else `B`*.

## Class

Class
: `Aton` that passes each `Arg` where a law `L` gives a `valent` response, and absorbs the rest.

```aton
"::" := <L> {
  x ➔ { Z ➔ Z | * ➔ x }[L[x]]
}
```

*NOTE*: at a head, `"N" :: <p> law` is `"N" := <p> ::[{ N ➔ law }]`: `N` is bound in the law, and the uses fill `<p>` (`LeftId[A]`).

*NOTE*: a literal inside a law ends with `| * ➔ U`, as in `{ (x, y) ➔ e | * ➔ U }`: an `Arg` its pattern misses does not break the law.

*REF*: (set theory) class `{ x | φ(x) }`, with the law as `φ`.
