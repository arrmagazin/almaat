module Model.Claims.Spaces (spacesClaims) where

import Data.Bits (testBit)
import Data.List (find)
import Model.Claims.Consts
import Model.Functions
import Model.NumberWorld (num, numerals)
import Model.NumberWorld qualified as NW
import Model.SetWorld qualified as SW

-- The Spaces page over the three points: Axes are the non-empty subsets, Spaces and Points the
-- Tuples of up to three of them. `NW.seqOf` builds one Aton per entry list, so a Slice read back
-- through `NW.entries` is the very Tuple it lists, and `COD` finds it as an `Element`.

nw :: NW.NumberWorld
nw = NW.NumberWorld 8

full :: Aton
full = fst (last subsets)

axes :: [Aton]
axes = filter (/= z) subsetList

upTo :: [a] -> Int -> [[a]]
upTo xs most = concatMap (tuplesOf xs) [1 .. most]

-- | The Spaces of up to three Axes, as Tuples and as their entry lists.
spaces :: [(Aton, [Aton])]
spaces = [(NW.seqOf xs, xs) | xs <- upTo axes 3]

-- | The Spaces of up to two Axes, for the checks that pair two Spaces.
short :: [(Aton, [Aton])]
short = filter ((<= 2) . length . snd) spaces

-- | Every Tuple of up to three points: the `Elements` a View is read over, in a world of its own.
pointTuples :: [Aton]
pointTuples = map NW.seqOf (upTo points 3)

indices :: Aton -> [Aton]
indices t = take (NW.len nw t) numerals

size :: Aton -> Int
size t = length (filter (\x -> elementOf t ! x == u) points)

-- | Space: `Space <K> := { S -> (S ∈ Tuple[|DOM[S]|] ∧ COD[S] ⊆ K)[S] }`.
inSpace :: Aton -> Aton -> Bool
inSpace s k = NW.isTuple nw s (NW.len nw s) && subsetOf (NW.cod nw s) k subsetList

-- | Point: `Point <S> :: { i -> Point ∈ Tuple[|DOM[S]|], i ∈ DOM[S] ⟹ Point[i] ∈ S[i] }`.
isPoint :: Aton -> Aton -> Bool
isPoint p s = NW.isTuple nw p (NW.len nw s) && all (\i -> elementOf (s ! i) ! (p ! i) == u) (indices s)

-- | Volume: `Volume <S> { p -> (p ∈ Point[S])[p] }`.
volume :: Aton -> Aton
volume s = Aton (NW.named nw "graphs:volume") [s] (\p -> truth (isPoint p s) ! p)

holdsOf :: Aton -> [Aton]
holdsOf a = filter (\p -> a ! p /= z) pointTuples

-- | View: `View <Origin,M> := COD[{ p -> p.M }.Origin]`, each Slice read back as its Tuple. The
-- world holds the point Tuples and the literal of `Origin`, as TS's had when `COD` ran.
view :: [Aton] -> Aton -> Aton
view origin m = SW.cod tw (dot slices lit)
  where
    lit = SW.set origin
    tw = SW.SetWorld (pointTuples ++ filter (/= z) [lit])
    slices = Aton (NW.named nw "graphs:slices") [m] (\p -> NW.entries nw (sliceOf nw m p))

-- | Zone: `Zone <S> :: { i -> DOM[Zone] == DOM[S], i ∈ DOM[S] ⟹ Zone[i] ⊆ S[i] }`.
isZone :: Aton -> Aton -> Bool
isZone zt s = extEq (dom zt) (dom s) (NW.nums nw) && all (\i -> subsetOf (zt ! i) (s ! i) points) (indices s)

-- | EndoSpace: `EndoSpace <A,n> { i -> (i < n)[A] }`.
endoSpace :: Aton -> Int -> Aton
endoSpace a n = Aton (NW.named nw ("graphs:endoSpace/" ++ show n)) [a] (\i -> truth (NW.lt nw i (num n)) ! a)

productOf :: [Aton] -> Int
productOf = foldl (\k t -> k * size t) 1

-- | The Clusters of the three points with no empty Fragment.
clusters :: [[Aton]]
clusters = filter (\k -> z `notElem` k && cluster k full) collections

spacesClaims :: [Claim]
spacesClaims =
  [ Claim
      "Space"
      "`Space[K]` holds a `Tuple` exactly when each `Axis` is a `Fragment` of `K`; two `Axes` are one `Set` or share no `Element`"
      ( and
          [ inSpace s ks == inK && (not inK || apart)
          | k <- clusters,
            let ks = setOf k,
            (s, xs) <- spaces,
            let inK = all (`elem` k) xs,
            let apart = and [x == y || not (any (has (subsetMembers y)) (subsetMembers x)) | x <- xs, y <- xs]
          ]
      ),
    Claim
      "Point"
      "`Point[S]` holds a `Tuple` exactly when it is as long as `S` and each entry is in the matching `Axis`"
      ( and
          [ isPoint (NW.seqOf ps) s == (length ps == length xs && and (zipWith (\p x -> has (subsetMembers x) p) ps xs))
          | (s, xs) <- spaces,
            ps <- upTo points 3
          ]
      ),
    Claim
      "Place"
      "a `Set` of `Points` of `S` passes the `Place` law; adding a `Tuple` that is no `Point` breaks it"
      ( all
          ( \(s, _) ->
              let place = all (`isPoint` s)
                  stray = find (\p -> not (isPoint p s)) pointTuples
               in place (holdsOf (volume s)) && maybe True (\o -> not (place (holdsOf (volume s) ++ [o]))) stray
          )
          spaces
      ),
    Claim
      "Volume"
      "`Volume[S]` holds every `Point` of `S`, as many as the product of the `Axes`' sizes"
      (all (\(s, xs) -> length (holdsOf (volume s)) == productOf xs && all (`isPoint` s) (holdsOf (volume s))) spaces),
    Claim
      "View"
      "`View[Origin][M]` holds exactly the `Slices` `Slice[M][p]` of the `Points` of `Origin`; of a `Volume` it is the `Volume` of `Slice[M][S]`"
      ( and
          [ all
              ( \origin ->
                  let slices = map (\p -> NW.entries nw (sliceOf nw m p)) origin
                      v = view origin m
                   in all (\q -> (v ! q /= z) == (q `elem` slices)) pointTuples
              )
              origins
              && extEq (view vol m) (volume (sliceOf nw m s)) pointTuples
          | (s, xs) <- spaces,
            length xs <= 2 && productOf xs <= 4,
            let vol = holdsOf (volume s),
            let origins = [[p | (i, p) <- zip [0 ..] vol, testBit k i] | k <- [0 .. 2 ^ length vol - 1 :: Int]],
            m <- masksOver (NW.len nw s)
          ]
      ),
    Claim
      "Subspace"
      "a `Slice` `Slice[M][S]` of a `Space` of `K` under a `Mask` is a `Space` of `K`"
      ( and
          [ inSpace (NW.entries nw (sliceOf nw m s)) ks
          | k <- clusters,
            let ks = setOf k,
            (s, _) <- spaces,
            inSpace s ks,
            m <- masksOver (NW.len nw s)
          ]
      ),
    Claim
      "Zone"
      "`Zone[S]` holds a `Tuple` exactly when it is as long as `S` and each `Axis` is a `Sub` of the matching one"
      ( and
          [ isZone zt s == (length zs == length xs && and (zipWith (\y x -> all (has (subsetMembers x)) (subsetMembers y)) zs xs))
          | (s, xs) <- short,
            (zt, zs) <- short
          ]
      ),
    Claim
      "Region"
      "a `Region` of a `Zone` of `S` lies in `Volume[S]`"
      ( and
          [ not (isZone zt s) || all (\p -> volume s ! p /= z) (holdsOf (volume zt))
          | (s, _) <- short,
            (zt, _) <- short
          ]
      ),
    Claim
      "EndoSpace"
      "`EndoSpace[A][n]` is the `Tuple` of `n` entries, each `A`, and answers `Z` past them"
      ( and
          [ endoSpace a n /= z
              && all
                (\i -> endoSpace a n ! i == (if NW.value nw i >= 0 && NW.value nw i < n then a else z))
                (NW.nums nw ++ points ++ [z])
          | a <- axes,
            n <- [1, 2, 3]
          ]
      ),
    Claim
      "EndoVolume"
      "`S×ⁿ` is `{i < n} ⇒ S`: `|S|ⁿ` `Points`, each an `n`-entry `Tuple` with every entry in `S`"
      ( and
          [ length vol == size a ^ n
              && all (\p -> NW.len nw p == n && all (\k -> elementOf a ! (p ! k) == u) (indices p)) vol
          | a <- axes,
            n <- [1, 2, 3],
            let vol = holdsOf (volume (NW.entries nw (endoSpace a n)))
          ]
      )
  ]
