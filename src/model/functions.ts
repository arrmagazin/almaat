// A runnable model of the 01-math formulas (00-aton.md onward): an Aton is a function from its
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

// Predicates and Sets (01-predicates.md, 02-sets.md). A truth is `U` or `Z`.

/** Indicator: `# { Z | * -> Z | U }`. */
export const HASH: Aton = (x) => (x === Z ? Z : U);
/** Invertor: `! { Z | * -> U | Z }`. */
export const NOT: Aton = (x) => (x === Z ? U : Z);
/** Ton: `@ <p> { p | * -> p | Z }`. */
export const ton =
  (p: Aton): Aton =>
  (x) =>
    x === p ? p : Z;
/** A truth from a check: `U` or `Z`. */
export const truth = (holds: boolean): Aton => (holds ? U : Z);
/** A Set literal: `{a, b}` is `{ a | b | * -> a | b | Z }`. */
export const setOf =
  (...members: Aton[]): Aton =>
  (x) =>
    members.includes(x) ? x : Z;
/** The Set law over `universe`: `Set :: { x -> (@[x].Set)[x] IS Set[x] }`. */
export const isSet = (S: Aton, universe: Aton[]) => universe.every((x) => dot(ton(x), S)(x) === S(x));
/** Membership: `∈ <S> { x -> #[S[x]] }`, so `x ∈ S` is `elementOf(S)(x)`. */
export const elementOf =
  (S: Aton): Aton =>
  (x) =>
    HASH(S(x));
/** Non-membership: `∉ <S> := !S`. */
export const notElementOf = (S: Aton): Aton => dot(NOT, S);
/** Containment: `∋ <x> { S -> (x ∈ S)[S] }`. */
export const containing =
  (x: Aton): Aton =>
  (S) =>
    elementOf(S)(x)(S);
/** Domain: `DOM <A> { x -> #A[x][x] }`. */
export const DOM =
  (A: Aton): Aton =>
  (x) =>
    dot(HASH, A)(x)(x);
/** Diff: `∖ <A,B> := DOM[!B].A`. */
export const diff = (A: Aton, B: Aton): Aton => dot(DOM(dot(NOT, B)), A);
/** Sub: `⊆ <Hover> { Sub -> Hover.Sub == Sub }`, over `universe`. */
export const subsetOf = (Sub: Aton, Hover: Aton, universe: Aton[]) => extEq(dot(Hover, Sub), Sub, universe);
/** PowerSet: `2^ <S> { Q -> (Q ⊆ S)[Q] }`, over `universe`. */
export const powerSet =
  (S: Aton, universe: Aton[]): Aton =>
  (Q) =>
    truth(subsetOf(Q, S, universe))(Q);

// Literals, Tuples and Currying (00-aton.md, 03-composition.md, 04-numerals.md).

/** A pattern: an Aton matches itself alone, `*` matches every Aton, `-` none. */
export type Pattern = Aton | "*" | "-";
/** A literal `{ p₁ | p₂ | … -> r₁ | r₂ | … }`: tried left to right; a response may read the Arg. No match responds `Z`. */
export const literal =
  (...binds: readonly (readonly [Pattern, (x: Aton) => Aton])[]): Aton =>
  (x) => {
    for (const [pattern, response] of binds) if (pattern === "*" || pattern === x) return response(x);
    return Z;
  };
const successors = new Map<Aton, Aton>();
/** Plus, `1`: one new Aton per Arg, so it is `Injective` and never responds `U`, the `0`. */
export const PLUS: Aton = (x) => {
  const known = successors.get(x);
  if (known) return known;
  const next: Aton = () => next;
  successors.set(x, next);
  return next;
};
/** The Tuple `(a, b)`: `{ 0 | 1 | * -> a | b | Z }`, where `0` is `U` and `1` is `PLUS`. */
export const tuple = (first: Aton, second: Aton): Aton =>
  literal([U, () => first], [PLUS, () => second], ["*", () => Z]);
/** Currying: `curry <A<(x,y)>> { x -> y -> A[(x, y)] }`. */
export const curry =
  (A: Aton): Aton =>
  (x) =>
  (y) =>
    A(tuple(x, y));
/** Strelka: `Arr <s,J> { s | * -> J[s] | Z }`. */
export const arr = (s: Aton, J: Aton): Aton => literal([s, () => J(s)], ["*", () => Z]);
/** The Composition of a Tuple's entries, last first: `p[n − 1].….p[0]`. */
export const composition = (p: readonly Aton[]) => p.reduce((acc, s) => dot(s, acc));

// Counting helpers for the finite universes.
/** How many Atons of `within` `A` answers `valent`. */
export const count = (A: Aton, within: readonly Aton[]) => within.filter((x) => A(x) !== Z).length;
/** Every list of `len` entries from `xs`. */
export const tuplesOf = <T>(xs: readonly T[], len: number): T[][] =>
  len ? tuplesOf(xs, len - 1).flatMap((t) => xs.map((x) => [...t, x])) : [[]];
