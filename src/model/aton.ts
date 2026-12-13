// A runnable model of the Aton page (docs/01-math/00-aton.md): an Aton is a function from its
// Arg to its Spond, and Sameness (`IS`) is reference identity. The checks run each law over every
// Aton of a finite universe, so a failure is a counterexample and a pass is evidence, not proof.

export type Aton = (x: Aton) => Aton;

/** Puston: `Z { * -> Z }`. */
export const Z: Aton = () => Z;
/** Proston: `U { * -> * }`. */
export const U: Aton = (x) => x;
/** Verum: `⊤ { * -> U }`. */
export const TOP: Aton = () => U;
/** Sameness: `IS <a> { a | * -> U | Z }`. */
export const IS =
  (a: Aton): Aton =>
  (b) =>
    b === a ? U : Z;
/** Composition: `. { A -> B -> x -> A[B[x]] }`. */
export const dot =
  (A: Aton, B: Aton): Aton =>
  (x) =>
    A(B(x));

/** Extensional Equality over `universe`: `== <A,B> { x -> A[x] IS B[x] }`. */
export const extEq = (A: Aton, B: Aton, universe: Aton[]) => universe.every((x) => A(x) === B(x));
/** Intensional Equality over `universe` and the probes `IS A`, `IS B`: `=== <A,B> { x -> x[A] IS x[B] }`. */
export const intEq = (A: Aton, B: Aton, universe: Aton[]) => [...universe, IS(A), IS(B)].every((p) => p(A) === p(B));
/** Equality: both. */
export const eq = (A: Aton, B: Aton, universe: Aton[]) => intEq(A, B, universe) && extEq(A, B, universe);

/** The named Atons, their Sameness probes, and every Composition of two of them. */
export function universeOf(names: Aton[]): Aton[] {
  const base = [...names, ...names.map(IS)];
  return [...base, ...base.flatMap((A) => base.map((B) => dot(A, B)))];
}
