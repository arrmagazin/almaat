# Aton in Agda

The pilot proof of [Aton](../docs/01-math/00-aton.md). The page's formulas are the fields of the record `Model`: any `Aton` world that obeys them is a model. The page's claims are theorems in the module `Theory`, so each one holds in every model. `agda agda/Aton.lagda.md` checks every proof; Agda refuses a proof with a hole.

```agda
module Aton where

open import Agda.Builtin.Equality

data ⊥ : Set where

infix 3 ¬_
¬_ : Set → Set
¬ P = P → ⊥

infixr 2 _×_
record _×_ (P Q : Set) : Set where
  constructor _,_
  field
    fst : P
    snd : Q

sym : {X : Set} {a b : X} → a ≡ b → b ≡ a
sym refl = refl

trans : {X : Set} {a b c : X} → a ≡ b → b ≡ c → a ≡ c
trans refl q = q

cong : {X Y : Set} (f : X → Y) {a b : X} → a ≡ b → f a ≡ f b
cong f refl = refl
```

## The Page's Formulas

`Sameness` is Agda's `≡`: two names denote one `Aton`. Application `A[x]` is `A [ x ]`.

| Page | Field |
| --- | --- |
| `Z { * -> Z }` | `Z-law` |
| `U { * -> * }` | `U-law` |
| `⊤ { * -> U }` | `⊤-law` |
| `IS <a> { a \| * -> U \| Z }` | `IS-same`, `IS-sound`: `IS a` answers `U` to `a` alone |
| `. { A -> B -> x -> A[B[x]] }` | `∙-law` |

`U≢Z` says the model is not trivial: if `U` were `Z`, every `Aton` would be `Z`, since `x` is `U[x]`, that is `Z[x]`, that is `Z`.

```agda
record Model : Set₁ where
  infixl 9 _[_]
  infixr 8 _∙_
  field
    Aton     : Set
    _[_]     : Aton → Aton → Aton
    Z U ⊤    : Aton
    IS       : Aton → Aton
    _∙_      : Aton → Aton → Aton
    Z-law    : ∀ x → Z [ x ] ≡ Z
    U-law    : ∀ x → U [ x ] ≡ x
    ⊤-law    : ∀ x → ⊤ [ x ] ≡ U
    IS-same  : ∀ a → IS a [ a ] ≡ U
    IS-sound : ∀ a b → IS a [ b ] ≡ U → a ≡ b
    ∙-law    : ∀ A B x → (A ∙ B) [ x ] ≡ A [ B [ x ] ]
    U≢Z      : ¬ U ≡ Z
```

## The Page's Claims

A law holds when its check equals `Verum` at every `Arg`, so the theory reads `==`, `===` and `=` as statements that hold or fail.

```agda
module Theory (M : Model) where
  open Model M

  infix 4 _==_ _===_ _≈_

  -- Extensional Equality: == <A,B> { x -> A[x] IS B[x] }
  _==_ : Aton → Aton → Set
  A == B = ∀ x → A [ x ] ≡ B [ x ]

  -- Intensional Equality: === <A,B> { x -> x[A] IS x[B] }
  _===_ : Aton → Aton → Set
  A === B = ∀ p → p [ A ] ≡ p [ B ]

  -- Equality: = <A,B>, both of them
  _≈_ : Aton → Aton → Set
  A ≈ B = (A === B) × (A == B)

  -- Law: D :: E is E[D] == ⊤
  Law : Aton → Aton → Set
  Law D E = E [ D ] == ⊤
```

### Intensional Equality Is Sameness

The probe `IS A` answers `U` to `A` alone, so no two different `Atons` pass every probe. `Equality` is therefore `Sameness` as well.

```agda
  ===→IS : ∀ {A B} → A === B → A ≡ B
  ===→IS {A} {B} h = IS-sound A B (trans (sym (h (IS A))) (IS-same A))

  =→IS : ∀ {A B} → A ≈ B → A ≡ B
  =→IS (i , _) = ===→IS i
```

### Composition

`Composition` is associative extensionally, straight from its formula, as the page says.

```agda
  ∙-assoc== : ∀ A B C → (A ∙ B) ∙ C == A ∙ (B ∙ C)
  ∙-assoc== A B C x =
    trans (∙-law (A ∙ B) C x)
      (trans (∙-law A B (C [ x ]))
        (sym (trans (∙-law A (B ∙ C) x) (cong (λ y → A [ y ]) (∙-law B C x)))))
```

With `=`, the page's sign, associativity says `(A.B).C` and `A.(B.C)` are one `Aton`. The formulas do not give that: it needs extensionality, *`Atons` that answer alike are one `Aton`*, which the page does not state. With it, the claim follows.

```agda
  module Extensional (ext : ∀ {A B} → A == B → A ≡ B) where
    ∙-assoc : ∀ A B C → (A ∙ B) ∙ C ≈ A ∙ (B ∙ C)
    ∙-assoc A B C = (λ p → cong (λ y → p [ y ]) same) , ∙-assoc== A B C
      where same = ext (∙-assoc== A B C)
```

### Identity

`Proston` is an `Identity` on either side, extensionally.

```agda
  U-left : ∀ A → U ∙ A == A
  U-left A x = trans (∙-law U A x) (U-law (A [ x ]))

  U-right : ∀ A → A ∙ U == A
  U-right A x = trans (∙-law A U x) (cong (λ y → A [ y ]) (U-law x))
```

### Nil

`Puston` is a `Nil` on the left.

```agda
  Z-left : ∀ A → Z ∙ A == Z
  Z-left A x = trans (∙-law Z A x) (trans (Z-law (A [ x ])) (sym (Z-law x)))
```

`Puston` is **not** a `Nil` on the right, so the page's *universal* `Nil` fails. `Verum` is the counterexample: `(⊤.Z)[x]` is `⊤[Z]`, that is `U`, never `Z`.

```agda
  Z-not-right : ¬ (⊤ ∙ Z == Z)
  Z-not-right h = U≢Z (trans (sym ⊤∙Z) (trans (h Z) (Z-law Z)))
    where
      ⊤∙Z : (⊤ ∙ Z) [ Z ] ≡ U
      ⊤∙Z = trans (∙-law ⊤ Z Z) (trans (cong (λ y → ⊤ [ y ]) (Z-law Z)) (⊤-law Z))
```
