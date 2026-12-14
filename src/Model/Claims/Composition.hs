module Model.Claims.Composition (compositionClaims) where

import Data.List (nub)
import Model.Claims.Consts
import Model.Functions
import Model.SetWorld qualified as SW

compositionClaims :: [Claim]
compositionClaims =
  [ Claim
      "Fitted"
      "when `COD[B] == DOM[A]`, `A.B` keeps every `Arg` of `B` and every `Spond` of `A`"
      ( all
          ( \((a, _), (b, _)) ->
              not (fitted a b)
                || (extEq (dom (dot a b)) (dom b) points && extEq (SW.cod world (dot a b)) (SW.cod world a) points)
          )
          mapPairs
      ),
    Claim
      "Bijective"
      "an `Aton` has an `Inverse` exactly when it is `Injective`"
      (all (\(a, graph) -> hasInverse a == (length (nub (map snd graph)) == length graph)) maps),
    Claim
      "Currying"
      "`curry[A][x][y] IS A[(x, y)]`, and the `Tuple` `(x, y)` gives `x` to `0` and `y` to `1`"
      ( and
          [ pair ! u == x
              && pair ! plus == y
              && currying (graphOf f) ! x ! y == graphOf f ! pair
              && graphOf f ! pair == (if f ! x == y then u else z)
          | (f, _) <- maps,
            x <- points,
            y <- points,
            let pair = tuple x y
          ]
      ),
    Claim
      "Fixator"
      "`Fixator <A<x,y>, C> { y -> A[C][y] }` equals `A[C]`: for a map's curried graph it is `IS[f[x]]`"
      ( and
          [ extEq fixator (a ! x) points && extEq fixator (is (f ! x)) points
          | (f, _) <- maps,
            x <- points,
            let a = currying (graphOf f),
            let fixator = Aton "Fixator" [a, x] (\y -> a ! x ! y)
          ]
      )
  ]
