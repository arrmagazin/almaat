import { DOM, diff, dot, elementOf, extEq, HASH, isSet, notElementOf, subsetOf, TOP, ton, U, Z } from "../functions";
import {
  a,
  absence,
  appear,
  codOf,
  domOf,
  has,
  holds,
  mapPairs,
  maps,
  pairs,
  points,
  sameMembers,
  setPairs,
  sub,
  subsetList,
  subsets,
  world,
} from "./consts";
import type { Claim } from "./index";

export const SETS_CLAIMS: readonly Claim[] = [
  {
    term: "Ton",
    says: "`@[p]` answers `p` to `p` alone",
    holds: () => pairs.every(([p, x]) => ton(p)(x) === (x === p ? p : Z)),
  },
  {
    term: "Set",
    says: "every literal, `U` and `Z` obey the `Set` law; `⊤` does not",
    holds: () =>
      subsets.every(([T]) => isSet(T, points)) && isSet(U, points) && isSet(Z, points) && !isSet(TOP, points),
  },
  {
    term: "belongs to",
    says: "`x ∈ S` is `U` for a member, `Z` otherwise",
    holds: () => subsets.every(([T, m]) => points.every((x) => elementOf(T)(x) === (has(m, x) ? U : Z))),
  },
  {
    term: "not belongs to",
    says: "`x ∉ S` is `Z` for a member, `U` otherwise",
    holds: () => subsets.every(([T, m]) => points.every((x) => notElementOf(T)(x) === (has(m, x) ? Z : U))),
  },
  {
    term: "contains",
    says: "`∋[x]` holds the `Sets` that hold `x`",
    holds: () => subsets.every(([T, m]) => points.every((x) => world.holding(x)(T) === (has(m, x) ? T : Z))),
  },
  {
    term: "Sub",
    says: "`⊆` is the classical subset",
    holds: () => setPairs.every(([[A, am], [B, bm]]) => subsetOf(A, B, points) === sub(am, bm)),
  },
  {
    term: "Diff",
    says: "`A ∖ B` holds the members of `A` outside `B`",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) =>
        holds(
          diff(A, B),
          am.filter((x) => !has(bm, x))
        )
      ),
  },
  {
    term: "Domain",
    says: "a `Set` is its own `Domain`",
    holds: () => subsets.every(([T, m]) => holds(DOM(T), m)),
  },
  {
    term: "Codomain",
    says: "a `Set` is its own `Codomain`",
    holds: () => subsets.every(([T, m]) => holds(world.COD(T), m)),
  },
  {
    term: "Codomain",
    says: "it needs `Puston` to be the only empty `Aton`: read without it, `COD` answers every `Arg`",
    holds: () => extEq((y) => HASH(DOM(dot(ton(y), world.set(a))))(y), U, points),
  },
  {
    term: "Endogenous",
    says: "any `Set` is `Endogenous`; a map is, exactly when its `Sponds` are its `Args`",
    holds: () =>
      subsetList.every((T) => extEq(DOM(T), world.COD(T), points)) &&
      maps.every(([A, g]) => extEq(DOM(A), world.COD(A), points) === sameMembers(domOf(g), codOf(g))),
  },
  {
    term: "Endemic",
    says: "`Atons` are `Endemic` exactly when they share `Domain` and `Codomain`",
    holds: () =>
      mapPairs.every(
        ([[A, ga], [B, gb]]) =>
          (extEq(DOM(A), DOM(B), points) && extEq(world.COD(A), world.COD(B), points)) ===
          (sameMembers(domOf(ga), domOf(gb)) && sameMembers(codOf(ga), codOf(gb)))
      ),
  },
  {
    term: "Injective",
    says: "the law holds exactly for the maps whose distinct `Args` get distinct `Sponds`",
    holds: () =>
      maps.every(
        ([A, g]) =>
          points.every((x) =>
            points.every((y) => !(subsetOf(world.set(x, y), DOM(A), points) && A(x) === A(y)) || x === y)
          ) ===
          (new Set(codOf(g)).size === g.length)
      ),
  },
  {
    term: "Surjective",
    says: "an `Aton` is `Surjective` onto a `Set` exactly when its `Sponds` are that `Set`, and always onto its `Codomain`",
    holds: () =>
      maps.every(
        ([A, g]) =>
          extEq(world.COD(A), world.COD(A), points) &&
          subsets.every(([T, m]) => extEq(world.COD(A), T, points) === sameMembers(codOf(g), m))
      ),
  },
  {
    term: "Presence",
    says: "`APPEAR[a]` holds the `Atons` whose `Domain` or `Codomain` holds `a`",
    holds: () =>
      maps.every(([A, g]) => points.every((p) => appear(p)(A) === (has(domOf(g), p) || has(codOf(g), p) ? A : Z))),
  },
  {
    term: "Universe",
    says: "`Proston` is in the `Presence` of every `Aton` but `Puston`, so a `Universe` that holds one holds `Proston`",
    holds: () => [...points, ...subsetList.slice(1)].every((p) => appear(p)(U) === U) && appear(Z)(U) === Z,
  },
  {
    term: "Complement",
    says: "`∁[P][S]` holds the `Elements` of `P` outside `S`",
    holds: () =>
      setPairs.every(([[P, pm], [T, tm]]) =>
        holds(
          diff(P, T),
          pm.filter((x) => !has(tm, x))
        )
      ),
  },
  {
    term: "Absence",
    says: "`Absence[P]` holds exactly the `Atons` outside `P`",
    holds: () =>
      subsets.every(([P, m]) =>
        holds(
          absence(P),
          points.filter((x) => !has(m, x))
        )
      ),
  },
];
