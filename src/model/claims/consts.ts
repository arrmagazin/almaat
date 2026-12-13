import {
  type Aton,
  DOM,
  dot,
  elementOf,
  extEq,
  IS,
  literal,
  NOT,
  notElementOf,
  PLUS,
  TOP,
  ton,
  U,
  universeOf,
  Z,
} from "../functions";
import { readPages } from "../readPages";
import { SetWorld } from "../SetWorld";

// Shared fixtures of the claims: the finite universes and the forms read off the formulas.

// The Aton page: Z, U, ⊤, their Sameness probes, and every Composition of two of them.
export const S = universeOf([Z, U, TOP]);
export const pairs = S.flatMap((A) => S.map((B) => [A, B] as const));
export const few = S.slice(0, 12);
export const triples = few.flatMap((A) => few.flatMap((B) => few.map((C) => [A, B, C] as const)));

// The Sets page: three points and their eight subsets.
export const a: Aton = () => a;
export const b: Aton = () => b;
export const c: Aton = () => c;
export const points = [a, b, c];
export const world = new SetWorld(points);
export const subsets = [[], [a], [b], [c], [a, b], [a, c], [b, c], [a, b, c]].map(
  (members) => [world.set(...members), members] as const
);
export const setPairs = subsets.flatMap((A) => subsets.map((B) => [A, B] as const));
export const has = (members: readonly Aton[], x: Aton) => members.includes(x);
export const holds = (A: Aton, members: readonly Aton[]) => points.every((x) => (A(x) === x) === has(members, x));
export const sub = (am: readonly Aton[], bm: readonly Aton[]) => am.every((x) => has(bm, x));

// The Composition page: every partial map from the three points into them, 4³ = 64.
export const targets = [...points, undefined];
export const maps = targets.flatMap((ta) =>
  targets.flatMap((tb) =>
    targets.map((tc) => {
      const graph = (
        [
          [a, ta],
          [b, tb],
          [c, tc],
        ] as const
      ).flatMap(([x, y]) => (y ? [[x, y] as const] : []));
      return [literal(...graph.map(([x, y]) => [x, () => y] as const), ["*", () => Z]), graph] as const;
    })
  )
);
export const mapPairs = maps.flatMap((A) => maps.map((B) => [A, B] as const));
/** `Fitted <A,B> := COD[B] == DOM[A]`. */
export const fitted = (A: Aton, B: Aton) => extEq(world.COD(B), DOM(A), points);
/** `A⁻¹ :: A⁻¹.A == DOM[A], A.A⁻¹ == COD[A]`: some map is an `Inverse` of `A`. */
export const hasInverse = (A: Aton) =>
  maps.some(([G]) => extEq(dot(G, A), DOM(A), points) && extEq(dot(A, G), world.COD(A), points));
/** The graph of a map as a Predicate over Tuples: `{ (x, y) -> f[x] IS y }`. */
export const graphOf =
  (f: Aton): Aton =>
  (t) =>
    IS(t(PLUS))(f(t(U)));

// The rest of the Sets page: Collections of up to three of the subsets, and the classical forms.
export const subsetList = subsets.map(([T]) => T);
export const membersOf = (T: Aton) => subsets.find(([s]) => s === T)?.[1] ?? [];
export const collections = subsets.flatMap(([A], i) => [
  [A],
  ...subsets.slice(i + 1).flatMap(([B], j) => [[A, B], ...subsets.slice(i + j + 2).map(([C]) => [A, B, C])]),
]);
export const sameMembers = (p: readonly Aton[], q: readonly Aton[]) => sub(p, q) && sub(q, p);
export const domOf = (graph: readonly (readonly [Aton, Aton])[]) => graph.map(([x]) => x);
export const codOf = (graph: readonly (readonly [Aton, Aton])[]) => graph.map(([, y]) => y);
/** `∨` as its `TT`: `{ Z | U -> U | ⊤ }`. */
export const OR = literal([Z, () => U], [U, () => TOP]);
/** Presence: `APPEAR <a> { X -> (a ∈ DOM[X] ∨ a ∈ COD[X])[X] }`. */
export const appear =
  (p: Aton): Aton =>
  (X) =>
    OR(elementOf(DOM(X))(p))(elementOf(world.COD(X))(p))(X);
/** Absence: `Absence <P> { x -> (x ∉ P)[x] }`. */
export const absence =
  (P: Aton): Aton =>
  (x) =>
    notElementOf(P)(x)(x);
/** `non-intersecting`: two `Sets` of `K` that share an `Element` are one `Set`. */
export const nonIntersecting = (K: readonly Aton[]) =>
  K.every((S1) =>
    K.every((S2) => points.every((x) => !(elementOf(S1)(x) === U && elementOf(S2)(x) === U) || S1 === S2))
  );
/** `saturated <S> :: ⋃[saturated] == S`. */
export const saturated = (K: readonly Aton[], S: Aton) => extEq(world.join(world.set(...K)), S, points);
/** `Cluster <S> :: Cluster ∈ non-intersecting, Cluster ∈ saturated[S]`. */
export const cluster = (K: readonly Aton[], S: Aton) => nonIntersecting(K) && saturated(K, S);
/** The classical partition: disjoint, covering `S`. */
export const partition = (K: readonly Aton[], s: readonly Aton[]) =>
  K.every((A, i) => K.every((B, j) => i === j || !membersOf(A).some((x) => has(membersOf(B), x)))) &&
  sameMembers(
    K.flatMap((A) => membersOf(A)),
    s
  );
/** The `Fragments` of a map: one per `Spond`, holding the `Args` that get it. */
export const fibers = (graph: readonly (readonly [Aton, Aton])[]) =>
  [...new Set(codOf(graph))].map((y) => world.set(...graph.filter(([, v]) => v === y).map(([x]) => x)));
/** `Taxon <A>`: a `Cluster` of `DOM[A]` whose `Fragments` are the classes of equal `Sponds`. */
export const taxon = (K: readonly Aton[], A: Aton) =>
  cluster(K, DOM(A)) &&
  K.every((F1) =>
    K.every((F2) =>
      points.every((p) =>
        points.every((q) => !(elementOf(F1)(p) === U && elementOf(F2)(q) === U) || (A(p) === A(q)) === (F1 === F2))
      )
    )
  );

// The equalities and the Law as Atons, read off their formulas.
/** `== <A,B> { x -> A[x] IS B[x] }`. */
export const extEqAton =
  (A: Aton, B: Aton): Aton =>
  (x) =>
    IS(B(x))(A(x));
/** `=== <A,B> { x -> x[A] IS x[B] }`. */
export const intEqAton =
  (A: Aton, B: Aton): Aton =>
  (x) =>
    IS(x(B))(x(A));
/** `= <A,B> { x -> (A === B)[x][(A == B)[x]] }`. */
export const eqAton =
  (A: Aton, B: Aton): Aton =>
  (x) =>
    intEqAton(A, B)(x)(extEqAton(A, B)(x));
/** `:: <D> { E<D> -> E[D] == ⊤ }`. */
export const law = (D: Aton, E: Aton, universe: Aton[]) => extEq(E(D), TOP, universe);
/** The Set law as an Aton: `{ x -> (@[x].Set)[x] IS Set[x] }` for a given `Set`. */
export const setLaw: Aton = (D) => (x) => IS(D(x))(dot(ton(x), D)(x));
export const isPredicate = (P: Aton) => S.every((x) => P(x) === U || P(x) === Z);

// The Logitron table of 01-predicates.md, read from the page: each row's `TT` and its four cells.
export const TRUTHS: Record<string, Aton> = { Z, U, "!": NOT, "⊤": TOP };
export const ROW_RE = /`(\{.+?\})` \| (🟩|🔴) \| (🟩|🔴) \| (🟩|🔴) \| (🟩|🔴) \|$/u;
export const ttOf = (code: string): Aton => {
  const [, patterns, responses] = /^\{ (.+) -> (.+) \}$/.exec(code) ?? [];
  const rs = responses.split(" \\| ");
  return literal(...patterns.split(" \\| ").map((p, i) => [p === "*" ? "*" : TRUTHS[p], () => TRUTHS[rs[i]]] as const));
};
export const logitronRows = () =>
  readPages()
    .flatMap(([, page]) => page.terms.filter((term) => term.name === "Logitron"))
    .flatMap((term) => term.parts.flatMap((part) => String(part).split("\n")))
    .flatMap((line) => {
      const row = ROW_RE.exec(line);
      return row ? [row] : [];
    });
