module Model.Claims.Collections (collectionsClaims) where

import Data.List (nub)
import Model.Claims.Consts
import Model.Functions
import Model.SetWorld qualified as SW

-- The Collections page: Sets of Sets over the points of `world`.

-- | The world's Atons once the `Collection` claim has built its literals: the points, the
-- nonempty subsets, `∋[x]` of each point, `Z` and every `Collection` literal. A Set literal obeys
-- the `Set` law over any universe, so a smaller one gives the same result.
built :: [Aton]
built = points ++ drop 1 subsetList ++ map SW.holding points ++ [z] ++ map SW.set collections

collectionsClaims :: [Claim]
collectionsClaims =
  [ Claim
      "Intersection"
      "`∩` and `⋂`, the Composition of every `Set`, are the classical intersection; `⋂[{}]` is `Proston`"
      ( all (\((a, am), (b, bm)) -> isSetOf (SW.intersect a b) (filter (has bm) am)) setPairs
          && all
            (\k -> isSetOf (SW.meet (SW.set k)) (filter (\x -> all (\s -> has (subsetMembers s) x) k) points))
            (filter (notElem z) collections)
          && SW.meet z == u
      ),
    Claim
      "Union"
      "`∪` and `⋃` are the classical union"
      ( all (\((a, am), (b, bm)) -> isSetOf (SW.union world a b) (am ++ bm)) setPairs
          && isSetOf (SW.join world (SW.set [fst (subsets !! 4), fst (subsets !! 5), fst (subsets !! 6)])) points
      ),
    Claim
      "Collection"
      "a `Collection` literal is a `Set` holding exactly its `Sets`"
      ( all
          ( \k ->
              let c = SW.set k
               in isSet c built && all (\t -> (c ! t == t) == (t `elem` k)) (filter (/= z) subsetList)
          )
          collections
      ),
    Claim
      "non-intersecting"
      "the law holds exactly for the `Collections` of pairwise disjoint `Sets`"
      ( all
          ( \k ->
              nonIntersecting k
                == and
                  [ i == j || not (any (has (subsetMembers b)) (subsetMembers a))
                  | (i, a) <- zip [0 :: Int ..] k,
                    (j, b) <- zip [0 ..] k
                  ]
          )
          collections
      ),
    Claim
      "saturated to S"
      "`⋃[K] == S` exactly when the `Sets` of `K` together hold the `Elements` of `S`"
      (all (\k -> all (\(t, m) -> saturated k t == sameMembers (concatMap subsetMembers k) m) subsets) collections),
    Claim
      "Set-Difference"
      "`SetDiff[K][S]` holds the `Elements` of `⋃[K]` outside `S`"
      ( all
          ( \k ->
              all
                (\(t, m) -> isSetOf (diff (SW.join world (SW.set k)) t) (filter (not . has m) (concatMap subsetMembers k)))
                subsets
          )
          collections
      ),
    Claim
      "Cluster"
      "a `Cluster` is a partition; `{∁[P][S], S}` is one of `P` for every `S ⊆ P`"
      ( all (\k -> all (\(t, m) -> cluster k t == partition k m) subsets) collections
          && all
            ( \((p, pm), (t, tm)) ->
                not (sub tm pm)
                  || let rest = SW.set (filter (not . has tm) pm)
                      in extEq (diff p t) rest points && cluster [rest, t] p
            )
            setPairs
      ),
    Claim
      "Taxon"
      "`Taxon[A]` is the `Cluster` of `DOM[A]` by equal `Sponds` for every map; it has one `Fragment` only for a constant map"
      ( all
          ( \(a, g) ->
              let t = taxonOf a
               in taxon t a
                    && sameMembers t (fibers g)
                    && (length t == 1) == (not (null g) && length (nub (codOf g)) == 1)
          )
          maps
      ),
    Claim
      "PowerSet"
      "`2^S` holds exactly the `Subs` of `S`"
      (all (\((t, tm), (q, qm)) -> powerSet t points ! q == (if sub qm tm then q else z)) setPairs)
  ]
