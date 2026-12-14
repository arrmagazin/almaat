import {
  type Aton,
  DOM,
  dot,
  elementOf,
  extEq,
  HASH,
  IS,
  literal,
  NOT,
  notElementOf,
  PLUS,
  TOP,
  ton,
  truth,
  U,
  universeOf,
  Z,
} from "../functions";
import { type Integer, NumberWorld } from "../NumberWorld";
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
/** `Taxon <A> := COD[{ y -> DOM[@[y].A] }]`, `y` over the points; a `Puston` `DOM` drops out. */
export const taxonOf = (A: Aton) =>
  points
    .map((y) => DOM(dot(ton(y), A)))
    .filter((F) => points.some((x) => F(x) !== Z))
    .map((F) => world.set(...points.filter((x) => F(x) !== Z)));
/** The classical Taxon: a `Cluster` of `DOM[A]` whose `Fragments` are the classes of equal `Sponds`. */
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

// The Logitrons of 02-predicates.md, read from the page: `Name <P, Q> := Logitron<TT, P, Q>`.
const TRUTHS: Record<string, Aton> = { Z, U, "!": NOT, "⊤": TOP };
const LOGITRON_RE = /^\S+ <P, Q> := Logitron<\{ (.+) -> (.+) \}, P, Q>$/u;
/** The page's own Logitron named `name`: `(P, Q) => { x -> TT[#P[x]][#Q[x]] }`. */
export const logitronOf = (name: string): ((P: Aton, Q: Aton) => Aton) => {
  const term = readPages()
    .flatMap(([, page]) => page.terms)
    .find((t) => t.name === name);
  const [, patterns, responses] = LOGITRON_RE.exec(term?.formulas[0]?.code ?? "") ?? [];
  if (!patterns) throw new Error(`no Logitron formula for ${name}`);
  const rs = responses.split(" | ");
  const TT = literal(
    ...patterns.split(" | ").map((p, i) => [p === "*" ? "*" : TRUTHS[p], () => TRUTHS[rs[i]]] as const)
  );
  return (P, Q) => (x) => TT(HASH(P(x)))(HASH(Q(x)));
};
/** A binary Predicate's truth table at `a`, by `(P, Q)` = `(⊤, ⊤)`, `(⊤, Z)`, `(Z, ⊤)`, `(Z, Z)`: `1` where it holds. */
export const tableOf = (L: (P: Aton, Q: Aton) => Aton) =>
  (
    [
      [TOP, TOP],
      [TOP, Z],
      [Z, TOP],
      [Z, Z],
    ] as const
  )
    .map(([P, Q]) => (L(P, Q)(a) === U ? "1" : "0"))
    .join("");

// Probability: exact fractions, a Rational as one Aton per fraction, and measures by Outcome weights.
/** An exact fraction `n / d`, `d > 0`. */
export type Fraction = readonly [number, number];
const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : Math.abs(x) || 1);
export const fr = (n: number, d = 1): Fraction => {
  const g = gcd(n, d) * Math.sign(d);
  return [n / g, d / g];
};
export const plus = ([a, b]: Fraction, [c, d]: Fraction) => fr(a * d + c * b, b * d);
export const times = ([a, b]: Fraction, [c, d]: Fraction) => fr(a * c, b * d);
export const over = ([a, b]: Fraction, [c, d]: Fraction) => fr(a * d, b * c);
export const cmp = ([a, b]: Fraction, [c, d]: Fraction) => Math.sign(a * d - c * b);
export const eq = (x: Fraction, y: Fraction) => cmp(x, y) === 0;
export const sum = (xs: readonly Fraction[]) => xs.reduce(plus, fr(0));
export const ZERO = fr(0);
export const ONE = fr(1);

// Fractions as Atons: the Rational `n / d`, one Aton each.
const atoms = new Map<string, Aton>();
const values = new Map<Aton, Fraction>();
export const q = (x: Fraction): Aton => {
  const key = x.join("/");
  const known = atoms.get(key);
  if (known) return known;
  const A: Aton = () => A;
  atoms.set(key, A);
  values.set(A, x);
  return A;
};
export const fractionOf = (x: Aton) => values.get(x);
/** Probability: `Probability { x -> (x ∈ ℚ ∧ 0 ≤ x ≤ 1)[x] }`. */
export const probability: Aton = (x) => {
  const v = fractionOf(x);
  return truth(v !== undefined && cmp(v, ZERO) >= 0 && cmp(v, ONE) <= 0)(x);
};

/** A Probability Measure by Outcome weights: `P[A] = Σω ∈ A: w[ω] / Σw`, over any finite `outcomes`. */
export type Measure = (A: Aton) => Fraction;
export const measureOn =
  (outcomes: readonly Aton[], w: readonly number[]): Measure =>
  (A) =>
    fr(
      outcomes.reduce((s, x, i) => s + (elementOf(A)(x) === U ? w[i] : 0), 0),
      w.reduce((s, x) => s + x, 0)
    );

// The Numerals, Sequences and Arithmetic pages: Numbers up to 24 cover sums and products; `R`, up to 200,
// the cross-products of Rational Arithmetic over Integers. A Number reads by its value in either world, so the
// order `<`, whose formula tries every Number below the limit, runs in `W`. Loops of 9 and 4 keep the checks short.
export const W = new NumberWorld(24);
export const n = (k: number) => W.num(k);
export const range = (k: number) => Array.from({ length: k }, (_, i) => i);
export const small = range(9);
export const tiny = range(4);
export const R = new NumberWorld(200);
/** Integers `Integer[p][q]` for `p`, `q` up to 2, so the values −2 to 2, most by several pairs. */
export const ints: Integer[] = range(3).flatMap((p) => range(3).map((q) => [R.num(p), R.num(q)] as const));
export const INTEGER_ZERO: Integer = [U, U];
export const signed = ([p, q]: Integer) => R.value(p) - R.value(q);

// Masks as Predicates over the places of a Number world, and the Slice that reads a Tuple through one.
/** The Mask that picks `places`: `U` there, `Z` elsewhere. */
export const maskOf =
  (w: NumberWorld, places: readonly number[]): Aton =>
  (x) =>
    places.some((k) => w.num(k) === x) ? U : Z;
/** Rank: the places where `A` answers, ascending, as a Tuple; for a Set its Elements, for a Mask what it picks. */
export const rankOf = (w: NumberWorld, A: Aton): Aton => w.seq(...w.nums().filter((i) => A(i) !== Z));
/** Slice: `T.Rank[DOM[M]]`. */
export const sliceOf = (w: NumberWorld, M: Aton, T: Aton): Aton => dot(T, rankOf(w, M));
/** Every Mask over `{i < n}` that picks at least one place. */
export const masksOver = (w: NumberWorld, n: number): Aton[] =>
  range(2 ** n)
    .slice(1)
    .map((k) =>
      maskOf(
        w,
        range(n).filter((i) => (k >> i) & 1)
      )
    );
