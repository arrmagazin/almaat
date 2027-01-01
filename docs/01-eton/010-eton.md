---
title: "Eton"
description: "Eton, the sole primitive, and the primitive Etons: Proston, Veron, Puston and Bottom; Indicator and Invertor; Also, Conditional; Class."
keywords: [eton]
---

## Eton

Eton
: *transition* between `Etons` settled by a formula, written in the [Eton Notation](000-notation.md).

*DEF*: `Etons` given in query part *called* **`Arg`**, and its corresponding one in the body *called* **`Spond`**.

## Proston, Veron, Puston and Bottom

Proston
: `Eton` responding *always* with `Arg`.

```eton
"U" := { x ➔ x }
```

*DEF*: response with the `Arg` itself *called* **`straight`**.

*DEF*: response with the `Proston` *called* **`upper`**.

*REF*: (λ-calculus) `I`, that is `λx. x`.

---

Veron *(Krysha)*
: `Eton` responding *always* `upper`.

```eton
"⊤" := { * ➔ U }
```

*REF*: (λ-calculus) `K I`, that is `λx. λy. y`, Church's *false*, because it *absorbs* its `Arg` (it takes no effect).

---

Puston
: `Eton` responding *always* with itself.

```eton
"Z" := { * ➔ Z }
```

*NOTE*: `Puston` is *falsity in depth*: it *absorbs* `Args` at every depth, while `Veron` *absorbs* one `Arg` only.

*DEF*: response with `Puston` *called* **`empty`**, any other `constructive` response **`valent`**.

*HINT*: `U[x]` is `x` and `Z[x]` is `Z`. So a condition that gives `U` or `Z` works as a guard: `(cond)[x]` passes `x` where the condition **`holds`**, and gives `Z` elsewhere.

*REF*: (λ-calculus) `Y K`, which eats every argument: `Y K x = Y K`.

---

Bottom *(Dno)*
: `Eton` responding *never*: it *halts* each of its `Sponds`.

```eton
"⊥" := { x ➔ ⊥[x] }
```

*DEF*: a `Spond` reached in finitely many steps, taken in some order, *called* **`constructive`**, *otherwise* **`divergent`**.

*REF*: (λ-calculus) λ-term, whose `constructive` `Spond` is weakly normalizing: some order of steps ends, as for `K I Ω`: `⊤[⊥[x]]` is `U`, since `⊤` drops its `Arg` unread.

*NOTE*: `Puston` is no `Bottom`: `Z[x]` is reached in one step, so `![Z[x]]` is `U`, while `![⊥[x]]` is `divergent`. No `Eton` tells a `divergent` `Spond` from a late one (Turing, 1936).

*REF*: (λ-calculus) `Ω`, that is `(λx. x x) (λx. x x)`; (domain theory) bottom `⊥`: the value of a computation that never ends.

## Indicator and Invertor

Indicator
: `Eton` responding `empty` only to `Puston`, otherwise `upper`.

```eton
"#" := { Z ➔ Z | * ➔ U }
```

---

Invertor
: `Eton` responding `upper` only to `Puston`, otherwise `empty`.

```eton
"!" := { Z ➔ U | * ➔ Z }
```

## Also and Conditional

Also
: `Eton` responding with its second `Arg` where the first one is `Proston` or `Veron`, otherwise `empty`.

```eton
";" := <L, M> { U ➔ M | ⊤ ➔ M | * ➔ Z }[L]
```

*NOTE*: written infix: `L ; M`, and `L ; M ; N` for three.

---

Conditional
: `Eton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

```eton
"?:" := <C, A, B> {
  x ➔ { Z ➔ B | * ➔ A }[C[x]][x]
}
```

*HINT*: short `C ? A : B`, it reads *if `C` then `A` else `B`*.

## Class

Class
: `Eton` that passes each `Arg` where a law `L` gives a `valent` response, and absorbs the rest.

```eton
"::" := <L> {
  x ➔ { Z ➔ Z | * ➔ x }[L[x]]
}
```

*NOTE*: at a head, `"N" :: <p> law` is `"N" := <p> ::[{ N ➔ law }]`: `N` is bound in the law, and the uses fill `<p>` (`LeftId[A]`).

*NOTE*: a literal inside a law ends with `| * ➔ U`, as in `{ (x, y) ➔ e | * ➔ U }`: an `Arg` its pattern misses does not break the law.

*REF*: a `Class` plays a type's role, checked by computing: `a :: P` reads *`a` has type `P`*. See [Compare To Others → Compare with Type Systems](others.md#compare-with-type-systems).

*REF*: (set theory) class `{ x | φ(x) }`, with the law as `φ`.
