module Model.Claims.Numerals (numeralsClaims) where

import Data.List (nub)
import Model.Claims.Consts
import Model.Functions
import Model.NumberWorld (num)
import Model.NumberWorld qualified as NW

numeralsClaims :: [Claim]
numeralsClaims =
  [ Claim
      "Plus"
      "`Plus ∈ Injective, COD[Plus] ⊆ DOM[Plus]`, and `U`, the `0`, is in its `Domain` but not its `Codomain`"
      ( let args = atons ++ points
            next = map (plus !) args
         in length (nub next) == length args && all (\x -> plus ! x /= z) next && plus ! u /= z && u `notElem` next
      ),
    Claim
      "Induction<A>"
      "`Induction[Plus]` holds `U` and, with each `x`, `Plus.x`"
      (NW.value w24 u == 0 && all (\k -> NW.value w24 (dot plus (num k)) == k + 1) small),
    Claim
      "Numerals"
      "no two `Elements` of `Numerals` are the same"
      (length (nub (map (NW.value w24) (NW.nums w24))) == length (NW.nums w24)),
    Claim
      "Number"
      "`Plus^k` is a `Number`; `⊤`, `Z` and a point are not"
      (all (\k -> NW.value w24 (num k) == k) small && all (\x -> NW.value w24 x < 0) [top, z, pa]),
    Claim
      "Power"
      "`Plus^n IS n`, and `A^2` is `A.A`"
      ( all (\k -> NW.same w24 (NW.power w24 plus (num k)) (num k)) small
          && all (\(a, _) -> extEq (NW.power w24 a (num 2)) (dot a a) points) maps
      ),
    Claim
      "less than"
      "`a < b` exactly when `a` counts fewer"
      (all (\x -> all (\y -> NW.lt w24 (num x) (num y) == (x < y)) small) small),
    Claim
      "less than"
      "with `c` over every `Aton`, `Z` too, the image gains `a.Z`, which is no `Number`: `<` on `Numbers` is unchanged"
      ( all
          ( \x ->
              all
                ( \y ->
                    let -- `(Numerals ∖ @[U])[k]`: `k` for a `Number` other than `0`, else `Z`.
                        kept k = if NW.value w24 k > 0 then k else z
                        image = map (dot (num x) . kept) (NW.nums w24 ++ [z] ++ points)
                     in any (\v -> NW.same w24 v (num y)) image == (x < y) && NW.value w24 (dot (num x) z) < 0
                )
                small
          )
          small
      ),
    Claim
      "Total Order"
      "for any two `Numbers` exactly one of `a < b`, `a IS b`, `b < a` holds"
      ( all
          ( \x ->
              all
                ( \y ->
                    length (filter id [NW.lt w24 (num x) (num y), NW.same w24 (num x) (num y), NW.lt w24 (num y) (num x)]) == 1
                )
                small
          )
          small
      ),
    Claim
      "Add"
      "`n + m` counts `n` and `m` together, in either order"
      ( all
          ( \x ->
              all
                ( \y ->
                    NW.value w24 (NW.add (num x) (num y)) == x + y
                      && NW.same w24 (NW.add (num x) (num y)) (NW.add (num y) (num x))
                )
                small
          )
          small
      ),
    Claim
      "Times"
      "`n · m` counts `n` taken `m` times"
      (all (\x -> all (\y -> NW.value w24 (NW.times w24 (num x) (num y)) == x * y) [0 .. 4]) [0 .. 4])
  ]
