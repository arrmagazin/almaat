module Model.Claims.Arithmetic (arithmeticClaims) where

import Data.Ratio ((%))
import Data.Tuple (swap)
import Model.Claims.Consts
import Model.Functions
import Model.NumberWorld (IntPair, num)
import Model.NumberWorld qualified as NW

-- The Arithmetic page, Integers and Rationals: pairs of Numbers of `w24`, the Integers `ints` of `w200`, their
-- Ratios multiplied out in `w200`, and Complexes over exact fractions.

type Ratio = (IntPair, IntPair)

-- | Ratio: `(p, q), ![q IS 0]`, of the Integers `xs`.
ratiosOf :: [IntPair] -> [Ratio]
ratiosOf xs = [(p, q) | p <- xs, q <- xs, not (NW.integerSame w200 q integerZero)]

ratios :: [Ratio]
ratios = ratiosOf ints

-- | The Ratios of `−1`, `0` and `1`: the second operand of Rational Arithmetic, to keep the products small.
units :: [Ratio]
units = ratiosOf [i | i@(p, q) <- ints, NW.value w200 p < 2, NW.value w200 q < 2]

-- | `p / q` holds the fraction `n / d`: `p · d` and `n · q` agree as signed values.
isFraction :: Ratio -> Int -> Int -> Bool
isFraction (p, q) n d = signed p * d == n * signed q

-- | `p / q` as an exact fraction of its signed values.
asFraction :: Ratio -> Rational
asFraction (p, q) = toInteger (signed p) % toInteger (signed q)

-- | Proportion: `≃ <r,s> { (p, q) | * -> p · s IS r · q | Z }`, by Integer Arithmetic.
equivalent :: Ratio -> Ratio -> Bool
equivalent (p, q) (r, s) = NW.integerSame w200 (NW.integerTimes w200 p s) (NW.integerTimes w200 r q)

-- | `p / q < r / s ⟺ p · s < r · q` for `q`, `s` above `0`; a Ratio with a negative second is first read as `(−p) / (−q)`.
below :: Ratio -> Ratio -> Bool
below x y = NW.integerLt w24 (NW.integerTimes w24 p s) (NW.integerTimes w24 r q)
  where
    up (p', q') = if NW.integerLt w24 q' integerZero then (swap p', swap q') else (p', q')
    ((p, q), (r, s)) = (up x, up y)

-- | Rational Arithmetic, each formula over Integers.
plusRatio, timesRatio, overRatio :: Ratio -> Ratio -> Ratio
plusRatio (p, q) (r, s) = (NW.integerAdd w200 (NW.integerTimes w200 p s) (NW.integerTimes w200 r q), NW.integerTimes w200 q s)
timesRatio (p, q) (r, s) = (NW.integerTimes w200 p r, NW.integerTimes w200 q s)
overRatio (p, q) (r, s) = (NW.integerTimes w200 p s, NW.integerTimes w200 q r)

-- | `op` keeps `Proportion` and gives the fraction `exact` asks for, on every `y` that `ok` lets in.
respects :: (Ratio -> Ratio -> Ratio) -> (Int -> Int -> Int -> Int -> (Int, Int)) -> (Ratio -> Bool) -> Bool
respects op exact ok =
  and
    [ uncurry (isFraction (op x y)) (exact (signed (fst x)) (signed (snd x)) (signed (fst y)) (signed (snd y)))
        && all (\x2 -> not (equivalent x x2) || equivalent (op x y) (op x2 y)) ratios
    | x <- ratios,
      y <- filter ok units
    ]

-- | A Complex `(a, b)` over exact fractions, and Complex Arithmetic part by part.
type Complex = (Rational, Rational)

real :: Rational -> Complex
real r = (r, 0)

imaginary :: Complex
imaginary = (0, 1)

cAdd, cTimes, cOver :: Complex -> Complex -> Complex
cAdd (a, b) (c, d) = (a + c, b + d)
cTimes (a, b) (c, d) = (a * c + negate (b * d), a * d + b * c)
cOver (a, b) (c, d) = ((a * c + b * d) / m, (b * c + negate (a * d)) / m)
  where
    m = c * c + d * d

conjugate :: Complex -> Complex
conjugate (a, b) = (a, negate b)

complexParts :: [Rational]
complexParts = [-1, 0, 1 % 2, 2]

complexes :: [Complex]
complexes = [(a, b) | a <- complexParts, b <- complexParts]

arithmeticClaims :: [Claim]
arithmeticClaims =
  [ Claim
      "Integer"
      "`Integer[p][q]` holds `(r, s)` exactly when `r − s` is `p − q`; `n` is `Integer[n][0]`"
      ( and
          [ (NW.integer w24 (num p) (num q) ! tuple (num r) (num s) /= z) == (r - s == p - q)
          | p <- tiny,
            q <- tiny,
            r <- tiny,
            s <- tiny
          ]
          && all (\k -> NW.integer w24 (num k) (num 0) ! tuple (num k) (num 0) /= z) small
      ),
    Claim
      "Integer"
      "`Integer[p][q] < Integer[r][s] ⟺ p + s < r + q` is the order of `p − q` and `r − s`, and total"
      ( and
          [ NW.integerLt w24 x y == (signed x < signed y)
              && length (filter id [NW.integerLt w24 x y, NW.integerSame w200 x y, NW.integerLt w24 y x]) == 1
          | x <- ints,
            y <- ints
          ]
      ),
    Claim
      "Negation"
      "`−Integer[p][q]`, that is `Integer[q][p]`, holds `(r, s)` exactly when `r − s` is `q − p`"
      ( and
          [ (NW.integer w24 (num q) (num p) ! tuple (num r) (num s) /= z) == (r - s == q - p)
          | p <- tiny,
            q <- tiny,
            r <- tiny,
            s <- tiny
          ]
      ),
    Claim
      "Integer Arithmetic"
      "`+` and `·` on `Integers` give the sum and product of `p − q` and `r − s`"
      ( and
          [ (total ! tuple (num x) (num y) /= z) == (x - y == p - q + (r - s))
              && (product' ! tuple (num x) (num y) /= z) == (x - y == (p - q) * (r - s))
          | p <- [0 .. 2],
            q <- [0 .. 2],
            r <- [0 .. 2],
            s <- [0 .. 2],
            let total = uncurry (NW.integer w24) (NW.integerAdd w24 (num p, num q) (num r, num s)),
            let product' = uncurry (NW.integer w24) (NW.integerTimes w24 (num p, num q) (num r, num s)),
            x <- small,
            y <- small
          ]
      ),
    Claim
      "Ratio"
      "`p / q` is the `Tuple` `(p, q)` of two `Integers`, and `q IS 0` picks out exactly the `Integers` of value `0`"
      ( all
          ( \(p, q) ->
              let (bigP, bigQ) = (uncurry (NW.integer w200) p, uncurry (NW.integer w200) q)
               in tuple bigP bigQ ! u == bigP && tuple bigP bigQ ! plus == bigQ
          )
          ratios
          && all (\q -> NW.integerSame w200 q integerZero == (signed q == 0)) ints
      ),
    Claim
      "Proportion"
      "`≃` is an `Equivalence` of `Ratios` of `Integers`: reflexive, symmetric, transitive"
      ( all
          ( \x ->
              equivalent x x
                && all
                  ( \y ->
                      equivalent x y == equivalent y x
                        && all (\t -> not (equivalent x y && equivalent y t) || equivalent x t) ratios
                  )
                  ratios
          )
          ratios
      ),
    Claim
      "Rational"
      "`Rational[p][q]` holds `(r, s)` exactly when `r / s` and `p / q` are one fraction, signs included"
      (and [equivalent x y == isFraction y (signed (fst x)) (signed (snd x)) | x <- ratios, y <- ratios]),
    Claim
      "Rational"
      "`Integer` `n` is `Rational[n][1]`, and the order of `Rationals`, negative seconds first turned, is the order of fractions and total"
      ( and [equivalent (i, (num 1, u)) y == isFraction y (signed i) 1 | i <- ints, y <- ratios]
          && and
            [ below x y == (asFraction x < asFraction y)
                && length (filter id [below x y, equivalent x y, below y x]) == 1
            | x <- ratios,
              y <- ratios
            ]
      ),
    Claim
      "Rational Arithmetic"
      "on `Ratios` of `Integers`, `+`, `·` and `/` give the sum, product and quotient, and keep `Proportion`"
      ( respects plusRatio (\a b c d -> (a * d + c * b, b * d)) (const True)
          && respects timesRatio (\a b c d -> (a * c, b * d)) (const True)
          && respects overRatio (\a b c d -> (a * d, b * c)) (\(r, _) -> not (NW.integerSame w200 r integerZero))
      ),
    Claim
      "Complex"
      "`(a, b)` answers its `Re` `a` at `0` and its `Im` `b` at `1`"
      (and [tuple x y ! u == x && tuple x y ! plus == y | x <- points, y <- points]),
    Claim
      "Imaginary Unit"
      "`i · i IS (−1, 0)`, and no `Rational` squares to a negative"
      (cTimes imaginary imaginary == real (-1) && all (\r -> compare (r * r) 0 /= LT) complexParts),
    Claim
      "Conjugate"
      "`z · z*` is a `Rational` not below `0`, and `0` only for `(0, 0)`"
      ( all
          ( \c ->
              let (m, im) = cTimes c (conjugate c)
               in im == 0 && compare m 0 /= LT && (m == 0) == (c == real 0)
          )
          complexes
      ),
    Claim
      "Complex Arithmetic"
      "on `(r, 0)` it is `Rational Arithmetic`; `+` and `·` are associative and commutative, `·` distributes over `+`, and `(z / w) · w IS z`"
      ( and
          [ cAdd (real r) (real s) == real (r + s)
              && cTimes (real r) (real s) == real (r * s)
              && (s == 0 || cOver (real r) (real s) == real (r / s))
          | r <- complexParts,
            s <- complexParts
          ]
          && and
            [ cAdd x y == cAdd y x
                && cTimes x y == cTimes y x
                && (y == real 0 || cTimes (cOver x y) y == x)
                && all
                  ( \t ->
                      cAdd (cAdd x y) t == cAdd x (cAdd y t)
                        && cTimes (cTimes x y) t == cTimes x (cTimes y t)
                        && cTimes x (cAdd y t) == cAdd (cTimes x y) (cTimes x t)
                  )
                  complexes
            | x <- complexes,
              y <- complexes
            ]
      )
  ]
