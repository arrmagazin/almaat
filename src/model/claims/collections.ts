import { diff, extEq, isSet, powerSet, U, Z } from "../functions";
import {
  cluster,
  codOf,
  collections,
  fibers,
  has,
  holds,
  maps,
  membersOf,
  nonIntersecting,
  partition,
  points,
  sameMembers,
  saturated,
  setPairs,
  sub,
  subsetList,
  subsets,
  taxon,
  taxonOf,
  world,
} from "./consts";
import type { Claim } from "./index";

// The Collections page: Sets of Sets over the points of `world`.

export const COLLECTIONS_CLAIMS: readonly Claim[] = [
  {
    term: "Intersection",
    says: "`∩` and `⋂`, the Composition of every `Set`, are the classical intersection; `⋂[{}]` is `Proston`",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) =>
        holds(
          world.intersect(A, B),
          am.filter((x) => has(bm, x))
        )
      ) &&
      collections
        .filter((K) => !K.includes(Z))
        .every((K) =>
          holds(
            world.meet(world.set(...K)),
            points.filter((x) => K.every((S) => has(membersOf(S), x)))
          )
        ) &&
      world.meet(Z) === U,
  },
  {
    term: "Union",
    says: "`∪` and `⋃` are the classical union",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) => holds(world.union(A, B), [...am, ...bm])) &&
      holds(world.join(world.set(subsets[4][0], subsets[5][0], subsets[6][0])), points),
  },
  {
    term: "Collection",
    says: "a `Collection` literal is a `Set` holding exactly its `Sets`",
    holds: () =>
      collections.every((K) => {
        const C = world.set(...K);
        return (
          isSet(C, [...world.universe]) &&
          subsetList.filter((T) => T !== Z).every((T) => (C(T) === T) === K.includes(T))
        );
      }),
  },
  {
    term: "non-intersecting",
    says: "the law holds exactly for the `Collections` of pairwise disjoint `Sets`",
    holds: () =>
      collections.every(
        (K) =>
          nonIntersecting(K) ===
          K.every((A, i) => K.every((B, j) => i === j || !membersOf(A).some((x) => has(membersOf(B), x))))
      ),
  },
  {
    term: "saturated to S",
    says: "`⋃[K] == S` exactly when the `Sets` of `K` together hold the `Elements` of `S`",
    holds: () =>
      collections.every((K) =>
        subsets.every(
          ([T, m]) =>
            saturated(K, T) ===
            sameMembers(
              K.flatMap((A) => membersOf(A)),
              m
            )
        )
      ),
  },
  {
    term: "Set-Difference",
    says: "`SetDiff[K][S]` holds the `Elements` of `⋃[K]` outside `S`",
    holds: () =>
      collections.every((K) =>
        subsets.every(([T, m]) =>
          holds(
            diff(world.join(world.set(...K)), T),
            K.flatMap((A) => membersOf(A)).filter((x) => !has(m, x))
          )
        )
      ),
  },
  {
    term: "Cluster",
    says: "a `Cluster` is a partition; `{∁[P][S], S}` is one of `P` for every `S ⊆ P`",
    holds: () =>
      collections.every((K) => subsets.every(([T, m]) => cluster(K, T) === partition(K, m))) &&
      setPairs.every(([[P, pm], [T, tm]]) => {
        if (!sub(tm, pm)) return true;
        const rest = world.set(...pm.filter((x) => !has(tm, x)));
        return extEq(diff(P, T), rest, points) && cluster([rest, T], P);
      }),
  },
  {
    term: "Taxon",
    says: "`Taxon[A]` is the `Cluster` of `DOM[A]` by equal `Sponds` for every map; it has one `Fragment` only for a constant map",
    holds: () =>
      maps.every(([A, g]) => {
        const T = taxonOf(A);
        return (
          taxon(T, A) &&
          sameMembers(T, fibers(g)) &&
          (T.length === 1) === (g.length > 0 && new Set(codOf(g)).size === 1)
        );
      }),
  },
  {
    term: "PowerSet",
    says: "`2^S` holds exactly the `Subs` of `S`",
    holds: () => setPairs.every(([[T, tm], [Q, qm]]) => powerSet(T, points)(Q) === (sub(qm, tm) ? Q : Z)),
  },
];
