/-!
# Aton in Lean

The pilot proof of `docs/01-math/00-aton.md`. The page's formulas are the fields of the structure
`Model`: any `Aton` world that obeys them is a model. The page's claims are theorems over every
model. `npm run check:lean` checks every proof; its `warningAsError` refuses a `sorry` too.

| Page | Field |
| --- | --- |
| `Z { * -> Z }` | `Z_law` |
| `U { * -> * }` | `U_law` |
| `⊤ { * -> U }` | `top_law` |
| `IS <a> { a \| * -> U \| Z }` | `IS_same`, `IS_sound`: `IS a` answers `U` to `a` alone |
| `. { A -> B -> x -> A[B[x]] }` | `dot_law` |

`Sameness` is Lean's `=`. `U_ne_Z` says the model is not trivial.
-/

structure Model where
  Aton : Type
  app : Aton → Aton → Aton
  Z : Aton
  U : Aton
  top : Aton
  IS : Aton → Aton
  dot : Aton → Aton → Aton
  Z_law : ∀ x, app Z x = Z
  U_law : ∀ x, app U x = x
  top_law : ∀ x, app top x = U
  IS_same : ∀ a, app (IS a) a = U
  IS_sound : ∀ a b, app (IS a) b = U → a = b
  dot_law : ∀ A B x, app (dot A B) x = app A (app B x)
  U_ne_Z : U ≠ Z

namespace Model

variable (M : Model)

/-- Extensional Equality: `== <A,B> { x -> A[x] IS B[x] }`. -/
def ExtEq (A B : M.Aton) : Prop := ∀ x, M.app A x = M.app B x

/-- Intensional Equality: `=== <A,B> { x -> x[A] IS x[B] }`. -/
def IntEq (A B : M.Aton) : Prop := ∀ p, M.app p A = M.app p B

/-- Equality: both of them. -/
def Equal (A B : M.Aton) : Prop := M.IntEq A B ∧ M.ExtEq A B

/-- Law: `D :: E` is `E[D] == ⊤`. -/
def Law (D E : M.Aton) : Prop := M.ExtEq (M.app E D) M.top

/-! ## Intensional Equality Is Sameness -/

theorem intEq_is_same {A B : M.Aton} (h : M.IntEq A B) : A = B :=
  M.IS_sound A B (by rw [← h (M.IS A)]; exact M.IS_same A)

theorem equal_is_same {A B : M.Aton} (h : M.Equal A B) : A = B :=
  M.intEq_is_same h.1

/-! ## Composition -/

theorem dot_assoc_ext (A B C : M.Aton) : M.ExtEq (M.dot (M.dot A B) C) (M.dot A (M.dot B C)) := by
  intro x; simp only [M.dot_law]

/-- With `=`, associativity needs extensionality, which the page does not state. -/
theorem dot_assoc (ext : ∀ {A B : M.Aton}, M.ExtEq A B → A = B) (A B C : M.Aton) :
    M.Equal (M.dot (M.dot A B) C) (M.dot A (M.dot B C)) :=
  ⟨fun p => by rw [ext (M.dot_assoc_ext A B C)], M.dot_assoc_ext A B C⟩

/-! ## Identity -/

theorem U_left (A : M.Aton) : M.ExtEq (M.dot M.U A) A := by
  intro x; simp only [M.dot_law, M.U_law]

theorem U_right (A : M.Aton) : M.ExtEq (M.dot A M.U) A := by
  intro x; simp only [M.dot_law, M.U_law]

/-! ## Nil -/

theorem Z_left (A : M.Aton) : M.ExtEq (M.dot M.Z A) M.Z := by
  intro x; simp only [M.dot_law, M.Z_law]

/-- `Puston` is not a `Nil` on the right: `(⊤.Z)[x]` is `⊤[Z]`, that is `U`. -/
theorem Z_not_right : ¬ M.ExtEq (M.dot M.top M.Z) M.Z := by
  intro h
  have h' := h M.Z
  simp only [M.dot_law, M.Z_law, M.top_law] at h'
  exact M.U_ne_Z h'

end Model
