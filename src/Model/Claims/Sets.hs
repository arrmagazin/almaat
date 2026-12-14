module Model.Claims.Sets (setsClaims) where

import Data.List (nub)
import Model.Claims.Consts
import Model.Functions
import Model.SetWorld qualified as SW

setsClaims :: [Claim]
setsClaims =
  [ Claim "Ton" "`@[p]` answers `p` to `p` alone" (all (\(p, x) -> ton p ! x == (if x == p then p else z)) pairs),
    Claim
      "Set"
      "every literal, `U` and `Z` obey the `Set` law; `⊤` does not"
      (all (\(t, _) -> isSet t points) subsets && isSet u points && isSet z points && not (isSet top points)),
    Claim
      "belongs to"
      "`x ∈ S` is `U` for a member, `Z` otherwise"
      (all (\(t, m) -> all (\x -> elementOf t ! x == (if has m x then u else z)) points) subsets),
    Claim
      "not belongs to"
      "`x ∉ S` is `Z` for a member, `U` otherwise"
      (all (\(t, m) -> all (\x -> notElementOf t ! x == (if has m x then z else u)) points) subsets),
    Claim
      "contains"
      "`∋[x]` holds the `Sets` that hold `x`"
      (all (\(t, m) -> all (\x -> SW.holding x ! t == (if has m x then t else z)) points) subsets),
    Claim
      "Sub"
      "`⊆` is the classical subset"
      (all (\((a, am), (b, bm)) -> subsetOf a b points == sub am bm) setPairs),
    Claim
      "Diff"
      "`A ∖ B` holds the members of `A` outside `B`"
      (all (\((a, am), (b, bm)) -> isSetOf (diff a b) (filter (not . has bm) am)) setPairs),
    Claim "Domain" "a `Set` is its own `Domain`" (all (\(t, m) -> isSetOf (dom t) m) subsets),
    Claim "Codomain" "a `Set` is its own `Codomain`" (all (\(t, m) -> isSetOf (SW.cod world t) m) subsets),
    Claim
      "Codomain"
      "it needs `Puston` to be the only empty `Aton`: read without it, `COD` answers every `Arg`"
      (extEq (Aton "sets:cod without Puston" [pa] (\y -> hash ! dom (dot (ton y) (SW.set [pa])) ! y)) u points),
    Claim
      "Endogenous"
      "any `Set` is `Endogenous`; a map is, exactly when its `Sponds` are its `Args`"
      ( all (\t -> extEq (dom t) (SW.cod world t) points) subsetList
          && all (\(a, g) -> extEq (dom a) (SW.cod world a) points == sameMembers (domOf g) (codOf g)) maps
      ),
    Claim
      "Endemic"
      "`Atons` are `Endemic` exactly when they share `Domain` and `Codomain`"
      ( all
          ( \((a, ga), (b, gb)) ->
              (extEq (dom a) (dom b) points && extEq (SW.cod world a) (SW.cod world b) points)
                == (sameMembers (domOf ga) (domOf gb) && sameMembers (codOf ga) (codOf gb))
          )
          mapPairs
      ),
    Claim
      "Injective"
      "the law holds exactly for the maps whose distinct `Args` get distinct `Sponds`"
      ( all
          ( \(a, g) ->
              all (\x -> all (\y -> not (subsetOf (SW.set [x, y]) (dom a) points && a ! x == a ! y) || x == y) points) points
                == (length (nub (codOf g)) == length g)
          )
          maps
      ),
    Claim
      "Surjective"
      "an `Aton` is `Surjective` onto a `Set` exactly when its `Sponds` are that `Set`, and always onto its `Codomain`"
      ( all
          ( \(a, g) ->
              extEq (SW.cod world a) (SW.cod world a) points
                && all (\(t, m) -> extEq (SW.cod world a) t points == sameMembers (codOf g) m) subsets
          )
          maps
      ),
    Claim
      "Presence"
      "`APPEAR[a]` holds the `Atons` whose `Domain` or `Codomain` holds `a`"
      (all (\(a, g) -> all (\p -> appear p ! a == (if has (domOf g) p || has (codOf g) p then a else z)) points) maps),
    Claim
      "Universe"
      "`Proston` is in the `Presence` of every `Aton` but `Puston`, so a `Universe` that holds one holds `Proston`"
      (all (\p -> appear p ! u == u) (points ++ drop 1 subsetList) && appear z ! u == z),
    Claim
      "Complement"
      "`∁[P][S]` holds the `Elements` of `P` outside `S`"
      (all (\((p, pm), (t, tm)) -> isSetOf (diff p t) (filter (not . has tm) pm)) setPairs),
    Claim
      "Absence"
      "`Absence[P]` holds exactly the `Atons` outside `P`"
      (all (\(p, m) -> isSetOf (absence p) (filter (not . has m) points)) subsets)
  ]
