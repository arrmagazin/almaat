import { type Aton, DOM, dot, elementOf, extEq, setOf, subsetOf, truth, U, Z } from "../functions";
import { NumberWorld } from "../NumberWorld";
import { SetWorld } from "../SetWorld";
import { cluster, collections, has, membersOf, points, subsetList, subsets } from "./consts";
import type { Claim } from "./index";

// The Spaces page over the three points: Axes are the non-empty subsets, Spaces and Points the
// Tuples of up to three of them. `W.seq` builds one Aton per entry list, so a Slice read back
// through `W.entries` is the very Tuple it lists, and `COD` finds it as an `Element`.

const W = new NumberWorld(8);
const full = subsets[subsets.length - 1][0];
const axes = subsetList.filter((T) => T !== Z);
const tuplesOf = (xs: readonly Aton[], len: number): Aton[][] =>
  len ? tuplesOf(xs, len - 1).flatMap((t) => xs.map((x) => [...t, x])) : [[]];
const upTo = (xs: readonly Aton[], max: number) => Array.from({ length: max }, (_, k) => tuplesOf(xs, k + 1)).flat();
/** The Spaces of up to three Axes, as their entry lists and as Tuples. */
const spaces = upTo(axes, 3).map((xs) => [W.seq(...xs), xs] as const);
/** The Spaces of up to two Axes, for the checks that pair two Spaces. */
const short = spaces.filter(([, xs]) => xs.length <= 2);
/** Every Tuple of up to three points: the `Elements` a View is read over, in a world of its own. */
const pointTuples = upTo(points, 3).map((xs) => W.seq(...xs));
const indices = (T: Aton) => W.nums(W.length(T));
const size = (T: Aton) => points.filter((x) => elementOf(T)(x) === U).length;
/** `x ∈ Tuple[n]`: a Tuple whose `Domain` is `Interval[n]`. */
const isTuple = (x: Aton, n: number) => extEq(DOM(x), W.interval(W.num(n)), W.nums());

/** Space: `Space <K> := { S -> (S ∈ Tuple[|DOM[S]|] ∧ COD[S] ⊆ K)[S] }`. */
const inSpace = (S: Aton, K: Aton) => isTuple(S, W.length(S)) && subsetOf(W.cod(S), K, subsetList);
/** Point: `Point <S> :: { i -> Point ∈ Tuple[|DOM[S]|], i ∈ DOM[S] ⟹ Point[i] ∈ S[i] }`. */
const isPoint = (p: Aton, S: Aton) => isTuple(p, W.length(S)) && indices(S).every((i) => elementOf(S(i))(p(i)) === U);
/** Volume: `Volume <S> { p -> (p ∈ Point[S])[p] }`. */
const volume =
  (S: Aton): Aton =>
  (p) =>
    truth(isPoint(p, S))(p);
const holdsOf = (P: Aton) => pointTuples.filter((p) => P(p) !== Z);
/** View: `View <Origin,M> := COD[{ p -> p.M }.Origin]`, each Slice read back as its Tuple. */
const view = (origin: readonly Aton[], M: Aton) => {
  const tw = new SetWorld(pointTuples);
  return tw.COD(dot((p) => W.entries(dot(p, M)), tw.set(...origin)));
};
/** The injective Masks of `len` places into `Interval[n]`. */
const masks = (n: number) =>
  upTo(W.nums(n), n)
    .filter((m) => new Set(m).size === m.length)
    .map((m) => W.seq(...m));
/** Zone: `Zone <S> :: { i -> DOM[Zone] == DOM[S], i ∈ DOM[S] ⟹ Zone[i] ⊆ S[i] }`. */
const isZone = (Zt: Aton, S: Aton) =>
  extEq(DOM(Zt), DOM(S), W.nums()) && indices(S).every((i) => subsetOf(Zt(i), S(i), points));
/** EndoSpace: `EndoSpace <A,n> { i -> (i < n)[A] }`. */
const endoSpace =
  (A: Aton, n: number): Aton =>
  (i) =>
    truth(W.lt(i, W.num(n)))(A);
const product = (xs: readonly Aton[]) => xs.reduce((k, T) => k * size(T), 1);
/** The Clusters of the three points with no empty Fragment. */
const clusters = collections.filter((K) => !K.includes(Z) && cluster(K, full));

export const SPACES_CLAIMS: readonly Claim[] = [
  {
    term: "Space",
    says: "`Space[K]` holds a `Tuple` exactly when each `Axis` is a `Fragment` of `K`; two `Axes` are one `Set` or share no `Element`",
    holds: () =>
      clusters.every((K) => {
        const KS = setOf(...K);
        return spaces.every(([S, xs]) => {
          const inK = xs.every((x) => K.includes(x));
          const apart = xs.every((x) => xs.every((y) => x === y || !membersOf(x).some((p) => has(membersOf(y), p))));
          return inSpace(S, KS) === inK && (!inK || apart);
        });
      }),
  },
  {
    term: "Point",
    says: "`Point[S]` holds a `Tuple` exactly when it is as long as `S` and each entry is in the matching `Axis`",
    holds: () =>
      spaces.every(([S, xs]) =>
        upTo(points, 3).every(
          (ps) => isPoint(W.seq(...ps), S) === (ps.length === xs.length && ps.every((p, i) => has(membersOf(xs[i]), p)))
        )
      ),
  },
  {
    term: "Place",
    says: "a `Set` of `Points` of `S` passes the `Place` law; adding a `Tuple` that is no `Point` breaks it",
    holds: () =>
      spaces.every(([S]) => {
        const place = (members: readonly Aton[]) => members.every((q) => isPoint(q, S));
        const outside = pointTuples.find((p) => !isPoint(p, S));
        return place(holdsOf(volume(S))) && (!outside || !place([...holdsOf(volume(S)), outside]));
      }),
  },
  {
    term: "Volume",
    says: "`Volume[S]` holds every `Point` of `S`, as many as the product of the `Axes`' sizes",
    holds: () =>
      spaces.every(
        ([S, xs]) => holdsOf(volume(S)).length === product(xs) && holdsOf(volume(S)).every((p) => isPoint(p, S))
      ),
  },
  {
    term: "View",
    says: "`View[Origin][M]` holds exactly the `Slices` `p.M` of the `Points` of `Origin`; of a `Volume` it is the `Volume` of `S.M`",
    holds: () =>
      spaces
        .filter(([, xs]) => xs.length <= 2 && product(xs) <= 4)
        .every(([S]) => {
          const vol = holdsOf(volume(S));
          const origins = Array.from({ length: 2 ** vol.length }, (_, k) => vol.filter((_, i) => (k >> i) & 1));
          return masks(W.length(S)).every(
            (M) =>
              origins.every((origin) => {
                const slices = origin.map((p) => W.entries(dot(p, M)));
                const V = view(origin, M);
                return pointTuples.every((q) => (V(q) !== Z) === slices.includes(q));
              }) && extEq(view(vol, M), volume(dot(S, M)), pointTuples)
          );
        }),
  },
  {
    term: "Subspace",
    says: "a `Slice` `S.M` of a `Space` of `K` under an injective `Mask` is a `Space` of `K`",
    holds: () =>
      clusters.every((K) => {
        const KS = setOf(...K);
        return spaces
          .filter(([S]) => inSpace(S, KS))
          .every(([S]) => masks(W.length(S)).every((M) => inSpace(W.entries(dot(S, M)), KS)));
      }),
  },
  {
    term: "Zone",
    says: "`Zone[S]` holds a `Tuple` exactly when it is as long as `S` and each `Axis` is a `Sub` of the matching one",
    holds: () =>
      short.every(([S, xs]) =>
        short.every(
          ([Zt, zs]) =>
            isZone(Zt, S) ===
            (zs.length === xs.length && zs.every((z, i) => membersOf(z).every((p) => has(membersOf(xs[i]), p))))
        )
      ),
  },
  {
    term: "Region",
    says: "a `Region` of a `Zone` of `S` lies in `Volume[S]`",
    holds: () =>
      short.every(([S]) =>
        short.every(([Zt]) => !isZone(Zt, S) || holdsOf(volume(Zt)).every((p) => volume(S)(p) !== Z))
      ),
  },
  {
    term: "EndoSpace",
    says: "`EndoSpace[A][n]` is the `Tuple` of `n` entries, each `A`, and answers `Z` past them",
    holds: () =>
      axes.every((A) =>
        [1, 2, 3].every(
          (n) =>
            endoSpace(A, n) !== Z &&
            [...W.nums(), ...points, Z].every((i) => endoSpace(A, n)(i) === (W.value(i) >= 0 && W.value(i) < n ? A : Z))
        )
      ),
  },
  {
    term: "EndoVolume",
    says: "`S×ⁿ` holds `|S|ⁿ` `Points`, each an `n`-entry `Tuple` over `S`",
    holds: () =>
      axes.every((A) =>
        [1, 2, 3].every((n) => {
          const vol = holdsOf(volume(W.entries(endoSpace(A, n))));
          return vol.length === size(A) ** n && vol.every((p) => W.length(p) === n);
        })
      ),
  },
];
