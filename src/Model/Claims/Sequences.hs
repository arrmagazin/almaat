module Model.Claims.Sequences (sequencesClaims) where

import Data.Bits (testBit)
import Data.List (nub)
import Model.Claims.Consts
import Model.Functions
import Model.NumberWorld (num)
import Model.NumberWorld qualified as NW
import Prelude hiding (reads)

-- The Sequences page, on the Numbers of `w24`.

-- | The entries of `t` are all different.
injective :: [Aton] -> Bool
injective t = length (nub t) == length t

-- | A list's entry `i`, or `Z` past its end.
at :: [Aton] -> Int -> Aton
at xs i = if i >= 0 && i < length xs then xs !! i else z

-- | The Tuple of `xs` reads `xs` at every Number.
reads :: Aton -> [Aton] -> Bool
reads t xs = all (\i -> t ! i == at xs (NW.value w24 i)) (NW.nums w24)

sequencesClaims :: [Claim]
sequencesClaims =
  [ Claim
      "Interval"
      "`Interval[N]` holds the `Numbers` below `N`"
      (all (\nn -> all (\k -> NW.interval w24 (num nn) ! num k == (if k < nn then num k else z)) small) small),
    Claim
      "Ray"
      "`Ray[N]` holds the `Numbers` from `N` on"
      (all (\nn -> all (\k -> NW.ray w24 (num nn) ! num k == (if k >= nn then num k else z)) small) small),
    Claim
      "Range"
      "`Range[N][M]` holds the `Numbers` above `N` up to `M`"
      ( all
          ( \nn ->
              all
                ( \m ->
                    nn >= m || all (\k -> NW.range w24 (num nn) (num m) ! num k == (if nn < k && k <= m then num k else z)) small
                )
                small
          )
          small
      ),
    Claim
      "Tuple"
      "a `Tuple` of `N` entries has `Interval[N]` as its `Domain`"
      ( all
          ( \nn ->
              let t = NW.seqOf (replicate nn pa)
               in all (\i -> (t ! i /= z) == (NW.interval w24 (num nn) ! i /= z)) (NW.nums w24)
          )
          tiny
      ),
    Claim
      "Cardinality"
      "a `Set` is the `Codomain` of an `Injective` `Tuple` of length `n` exactly when it has `n` `Elements`"
      ( all
          ( \(s, members) ->
              all
                ( \l ->
                    any (\t -> injective t && extEq (NW.cod w24 (NW.seqOf t)) s points) (tuplesOf points l)
                      == (l == length members)
                )
                tiny
          )
          subsets
      ),
    Claim
      "Concatenation"
      "`a ⧺ b` reads `a`, then `b`; `⧺` is associative and `Puston` is its `Identity`"
      ( let lists = concatMap (tuplesOf [pa, pb]) [0, 1, 2]
         in all
              ( \xs ->
                  all
                    ( \ys ->
                        let xy = NW.concatenate w24 (NW.seqOf xs) (NW.seqOf ys)
                         in reads xy (xs ++ ys)
                              && reads (NW.concatenate w24 z (NW.seqOf ys)) ys
                              && reads (NW.concatenate w24 (NW.seqOf xs) z) xs
                              && all (\zs -> reads (NW.concatenate w24 xy (NW.seqOf zs)) (xs ++ ys ++ zs)) lists
                    )
                    lists
              )
              lists
      ),
    Claim
      "Queue"
      "an `Aton` that answers the `Numbers` from `N` on has `Ray[N]` as its `Domain`"
      ( all
          ( \nn ->
              let queue = Aton (NW.named w24 ("sets:queue/" ++ show nn)) [pa] (\k -> if NW.value w24 k >= nn then pa else z)
               in all (\k -> (queue ! k /= z) == (NW.ray w24 (num nn) ! k /= z)) (NW.nums w24)
          )
          small
      ),
    Claim
      "Scoring"
      "a `Tuple` of `Numbers` has its `Codomain` in `Numerals`; one holding a point does not"
      ( let inNumerals t = all (\y -> NW.cod w24 t ! y == z || NW.value w24 y >= 0) (NW.nums w24 ++ points)
         in inNumerals (NW.seqOf [num 2, num 0, num 2]) && not (inNumerals (NW.seqOf [num 1, pb]))
      ),
    Claim
      "Vector"
      "a `Scoring` `Tuple[N]`: `N` `Numbers` in a row"
      ( all
          ( \nn ->
              let v = NW.seqOf (map (\k -> num (k * 2)) [0 .. nn - 1])
               in NW.len w24 v == nn && all (\i -> v ! i == z || NW.value w24 (v ! i) >= 0) (NW.nums w24)
          )
          tiny
      ),
    Claim
      "Mask"
      "a `Mask` over `{i < N}` is a `Predicate` with its `Domain` in `Interval[N]`, one per `Sub` of it; one that picks `N` is none"
      ( all
          ( \nn ->
              let isMask m =
                    all (\x -> hash ! (m ! x) == m ! x) (NW.nums w24 ++ points ++ [z])
                      && all (\x -> m ! x == z || NW.interval w24 (num nn) ! x /= z) (NW.nums w24)
                  masks = [maskOf [i | i <- [0 .. nn - 1], testBit k i] | k <- [0 .. 2 ^ nn - 1 :: Int]]
                  picks = nub (map (\m -> map (\x -> if m ! x == u then '1' else '0') (NW.nums w24)) masks)
               in all isMask masks && length picks == 2 ^ nn && not (isMask (maskOf [nn]))
          )
          tiny
      ),
    Claim
      "Rank"
      "`Rank[D]` lists `D` in ascending order: a `Tuple` of `|D|` places, onto `D`"
      ( all
          ( \k ->
              let d = [i | i <- [0 .. 4], testBit k i]
                  r = rankOf w24 (setOf (map num d))
               in NW.len w24 r == length d && all (\i -> NW.value w24 (r ! num i) == d !! i) [0 .. length d - 1]
          )
          [0 .. 2 ^ (5 :: Int) - 1 :: Int]
      ),
    Claim
      "Slice"
      "`Slice[M][T]` reads `T` at the places `M` picks, in order, and is a `Tuple` of as many places"
      ( let t = NW.seqOf [pa, pb, pc]
         in all
              ( \k ->
                  let picked = [i | i <- [0 .. 2], testBit k i]
                      slice = sliceOf w24 (maskOf picked) t
                   in reads slice (map (\i -> t ! num i) picked) && NW.len w24 slice == length picked
              )
              [0 .. 7 :: Int]
      ),
    Claim
      "Matrix"
      "a `Tuple` of `Tuples`: each row has `Interval` of its length as `Domain`"
      ( let rows = [[pa, pb], [pc], []]
            m = NW.seqOf (map NW.seqOf rows)
         in and [NW.len w24 (m ! num i) == length row && reads (m ! num i) row | (i, row) <- zip [0 ..] rows]
      ),
    Claim
      "Flat"
      "`⊕[M]` joins the rows of `M` end to end"
      ( let rows = [[pa, pb], [pc], [], [pb]]
            flat = foldl (NW.concatenate w24) z (map NW.seqOf rows)
         in reads flat (concat rows)
      )
  ]
