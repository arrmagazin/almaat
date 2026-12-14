module Model.Claims.Randomness (randomnessClaims) where

import Data.List (nub)
import Data.Maybe (fromMaybe, isJust, isNothing, listToMaybe)
import Data.Ratio ((%))
import Model.Claims.Consts
import Model.Functions
import Model.NumberWorld qualified as NW
import Model.SetWorld qualified as SW

-- The Randomness page on the three points as Outcomes and on their products `Ω²`, `Ω³` (a Sample).
-- A Random Variable answers each Outcome with a Rational, one Aton per fraction; `{X = x}` is
-- `DOM[@[x].X]`, read as the page writes it.

-- | A finite space: its Outcomes and a Probability Measure on them.
data Space = Space {outcomes :: [Aton], pr :: Measure}

spaceOf :: [Integer] -> Space
spaceOf w = Space points (measureOn points w)

spaces :: [Space]
spaces = map spaceOf weights

-- | The Random Variable answering `outcomes[i]` with `vals[i]`, and `Z` outside them.
rv :: [Aton] -> [Rational] -> Aton
rv os vals = literal (zipWith (\x v -> x |-> rational v) os vals ++ [star z])

at :: Aton -> Aton -> Rational
at rx ω = fromMaybe 0 (fractionOf (rx ! ω))

-- | A Random Variable built pointwise from others, on the Outcomes of `S`.
pointwise :: Space -> (Aton -> Rational) -> Aton
pointwise s f = rv (outcomes s) (map f (outcomes s))

-- | `COD[X]` over the Outcomes.
codRV :: Space -> Aton -> [Aton]
codRV s rx = filter (/= z) (nub (map (rx !) (outcomes s)))

-- | `{X = x}`: `DOM[@[x].X]`.
level :: Aton -> Aton -> Aton
level rx x = dom (dot (ton x) rx)

-- | Expected Value: `E { X -> Σx ∈ COD[X]: x · P[{X = x}] }`.
expect :: Space -> Aton -> Rational
expect s rx = sum [fromMaybe 0 (fractionOf x) * pr s (level rx x) | x <- codRV s rx]

-- | Variance: `Var { X -> E[(X − E[X])²] }`.
var :: Space -> Aton -> Rational
var s rx = expect s (pointwise s (\ω -> (at rx ω - m) * (at rx ω - m)))
  where
    m = expect s rx

-- | Covariance: `Cov { (X, Y) -> E[(X − E[X]) · (Y − E[Y])] }`.
cov :: Space -> Aton -> Aton -> Rational
cov s rx ry = expect s (pointwise s (\ω -> (at rx ω - mx) * (at ry ω - my)))
  where
    mx = expect s rx
    my = expect s ry

andE :: Aton -> Aton -> Aton
andE = dot

-- | Every cell `{X = x} ∩ {Y = y}` has the product `Probability`.
independent :: Space -> Aton -> Aton -> Bool
independent s rx ry =
  and
    [ pr s (andE (level rx x) (level ry y)) == pr s (level rx x) * pr s (level ry y)
    | x <- codRV s rx,
      y <- codRV s ry
    ]

rvs :: Space -> [Rational] -> [Aton]
rvs s vals = map (rv (outcomes s)) (tuplesOf vals (length (outcomes s)))

singles, bits :: Space -> [Aton]
singles s = rvs s [0, 1, 2]
bits s = rvs s [0, 1]

-- | `Ωⁿ` with product weights, and the Sample `S[i] { ω -> X[ω[i]] }` of `X` on it.
powerSpace :: [Integer] -> Int -> Space
powerSpace w n = Space os (measureOn os (map (foldl (\p i -> p * (w !! i)) 1) ts))
  where
    ts = tuplesOf [0 .. length points - 1] n
    os = map (NW.seqOf . map (points !!)) ts

sample :: Space -> Aton -> Int -> [Aton]
sample sn rx n = [pointwise sn (\ω -> at rx (ω ! NW.num i)) | i <- [0 .. n - 1]]

-- | Sample Mean: `X̄ₙ := (1 / n) · Σi ∈ Interval[n]: S[i]`.
mean :: Space -> [Aton] -> Aton
mean sn ss = pointwise sn (\ω -> (1 % toInteger (length ss)) * sum (map (`at` ω) ss))

sampleWeights :: [[Integer]]
sampleWeights = [[1, 1, 1], [1, 2, 0], [2, 1, 1]]

-- | `n / d` as a square of a fraction with numerator and denominator up to 60, if any.
root :: Rational -> Maybe Rational
root x = listToMaybe [n % d | d <- [1 .. 60], n <- [0 .. 60], (n % d) * (n % d) == x]

randomnessClaims :: [Claim]
randomnessClaims =
  [ Claim
      "Random Variable / RV"
      "an `Aton` from `Ω` into `ℚ` is a `Random Variable`, and its `Taxon` `{X = x}` is a `Cluster` of `Ω`"
      ( let s = spaces !! 0
         in all
              ( \rx ->
                  let intoQ = all (\ω -> isJust (fractionOf (rx ! ω))) points && rx ! outside == z
                      taxonList = map (\x -> SW.set (filter (\ω -> level rx x ! ω /= z) points)) (codRV s rx)
                   in intoQ && cluster taxonList omega
              )
              (singles s)
      ),
    Claim
      "Indicator Variable"
      "`E[1[A]] = P[A]` for every `Event` and measure, and `1[A]` answers `Z` outside `Ω`"
      ( and
          [ indicator ! outside == z && expect s (pointwise s (at indicator)) == pr s a
          | s <- spaces,
            a <- subsetList,
            -- Indicator: `1 <A> { ω -> (ω ∈ SampleSpace)[{ U | Z -> 1 | 0 }[ω ∈ A]] }`.
            let indicator =
                  Aton
                    "probability:indicator"
                    [a]
                    (\ω -> truth (elementOf omega ! ω == u) ! (literal [u |-> rational 1, z |-> rational 0] ! (elementOf a ! ω)))
          ]
      ),
    Claim
      "Distribution"
      "`Dist[X]` sums to `1` over `COD[X]`, each `x` taking the `Probability` of the `Outcomes` read as `x`"
      ( and
          [ sum [pr s (level rx x) | x <- codRV s rx] == 1
              && all (\x -> pr s (level rx x) == pr s (SW.set (filter (\ω -> rx ! ω == x) points))) (codRV s rx)
          | s <- spaces,
            rx <- singles s
          ]
      ),
    Claim
      "Joint Distribution"
      "summing `JointDist[X][Y]` over `y` gives `Dist[X]`; the two `Sample` entries of `Ω²` are `Independent`, an `X` with two values of non-zero `Probability` and itself are not"
      ( and
          [ pr s (level rx x) == sum [pr s (andE (level rx x) (level ry y)) | y <- codRV s ry]
          | s <- spaces,
            rx <- bits s,
            ry <- bits s,
            x <- codRV s rx
          ]
          && and
            [ independent s2 x0 x1
                && (length (filter (\x -> pr s2 (level x0 x) > 0) (codRV s2 x0)) < 2 || not (independent s2 x0 x0))
            | w <- sampleWeights,
              let s2 = powerSpace w 2,
              rx <- singles (spaceOf w),
              let xs = sample s2 rx 2
                  x0 = xs !! 0
                  x1 = xs !! 1
            ]
      ),
    Claim
      "Expected Value / Mean"
      "`E[X] = Σω: X[ω] · P[{ω}]`, linear, `E[X · Y] = E[X] · E[Y]` for `Independent` ones, and the table's Uniform, Bernoulli and Binomial"
      ( all
          ( \s ->
              and
                [ expect s (pointwise s (\ω -> a * at rx ω + b * at ry ω)) == a * expect s rx + b * expect s ry
                | rx <- bits s,
                  ry <- bits s,
                  a <- [0, 1, 2],
                  b <- [0, 1, 2]
                ]
                && all (\rx -> expect s rx == sum [at rx ω * pr s (SW.set [ω]) | ω <- points]) (singles s)
          )
          spaces
          && and
            [ expect s2 (pointwise s2 (\ω -> at x0 ω * at x1 ω)) == expect s2 x0 * expect s2 x1
            | w <- sampleWeights,
              let s2 = powerSpace w 2,
              rx <- singles (spaceOf w),
              let xs = sample s2 rx 2
                  x0 = xs !! 0
                  x1 = xs !! 1
            ]
          && expect (spaceOf [1, 1, 1]) (rv points [1, 2, 3]) == 2
          && and
            [ expect (spaceOf w) rx == p && expect s3 binomial == 3 * p
            | w <- sampleWeights,
              let p = pr (spaceOf w) (SW.set [pa])
                  rx = rv points [1, 0, 0]
                  s3 = powerSpace w 3
                  binomial = pointwise s3 (\ω -> sum (map (`at` ω) (sample s3 rx 3)))
            ]
      ),
    Claim
      "Variance"
      "`Var[X] = E[X²] − E[X]²`, `Var[a · X + b] = a² · Var[X]`, `Var[X + Y] = Var[X] + Var[Y] + 2 · Cov`, and the table's Uniform, Bernoulli and Binomial"
      ( all
          ( \s ->
              all
                ( \rx ->
                    var s rx == expect s (pointwise s (\ω -> at rx ω * at rx ω)) - expect s rx * expect s rx
                      && all (\a -> var s (pointwise s (\ω -> a * at rx ω + 1)) == a * a * var s rx) [0, 1, 2]
                )
                (singles s)
                && and
                  [ var s (pointwise s (\ω -> at rx ω + at ry ω)) == var s rx + var s ry + 2 * cov s rx ry
                  | rx <- bits s,
                    ry <- bits s
                  ]
          )
          spaces
          && var (spaceOf [1, 1, 1]) (rv points [1, 2, 3]) == 8 % 12
          && and
            [ var (spaceOf w) rx == pq && var s3 binomial == 3 * pq
            | w <- sampleWeights,
              let p = pr (spaceOf w) (SW.set [pa])
                  rx = rv points [1, 0, 0]
                  s3 = powerSpace w 3
                  binomial = pointwise s3 (\ω -> sum (map (`at` ω) (sample s3 rx 3)))
                  pq = p * (1 - p)
            ]
      ),
    Claim
      "Standard Deviation"
      "`SD[X]² = Var[X]` where the root is rational; `1[{a}]` under equal weights has `Var` `2/9`, which has none"
      ( and [maybe True (\sd -> sd * sd == var s rx) (root (var s rx)) | s <- spaces, rx <- singles s]
          && var (spaceOf [1, 1, 1]) (rv points [1, 0, 0]) == 2 % 9
          && isNothing (root (2 % 9))
          && isJust (root (1 % 4))
      ),
    Claim
      "Covariance"
      "`Cov = E[X · Y] − E[X] · E[Y]`, `0` for `Independent` ones, `Cov² ≤ Var[X] · Var[Y]`; `X` and `X²` on `{−1, 0, 1}` have `Cov` `0` yet are not `Independent`"
      ( let s = spaceOf [1, 1, 1]
            rx = rv points [-1, 0, 1]
            rx2 = rv points [1, 0, 1]
         in and
              [ cov t a b == expect t (pointwise t (\ω -> at a ω * at b ω)) - expect t a * expect t b
                  && (not (independent t a b) || cov t a b == 0)
                  && cov t a b * cov t a b <= var t a * var t b
              | t <- spaces,
                a <- bits t,
                b <- bits t
              ]
              && cov s rx rx2 == 0
              && not (independent s rx rx2)
      ),
    Claim
      "Sample"
      "the entries of a `Sample` on `Ωⁿ` share `Dist[X]` and are mutually `Independent`"
      ( and
          [ sameDist && mutual
          | w <- sampleWeights,
            n <- [2, 3],
            let sn = powerSpace w n
                s1 = spaceOf w,
            rx <- singles s1,
            let ss = sample sn rx n
                sameDist = all (\xi -> all (\x -> pr sn (level xi x) == pr s1 (level rx x)) (codRV s1 rx)) ss
                cells = tuplesOf (codRV s1 rx) n
                mutual =
                  all
                    ( \xs ->
                        let joint = foldl (\a (si, x) -> andE a (level si x)) u (zip ss xs)
                         in pr sn joint == foldl (\p (si, x) -> p * pr sn (level si x)) 1 (zip ss xs)
                    )
                    cells
          ]
      ),
    Claim
      "Sample Mean"
      "`E[X̄ₙ] = E[X]` and `Var[X̄ₙ] = Var[X] / n`"
      ( and
          [ expect sn xn == expect s1 rx && var sn xn == var s1 rx / fromIntegral n
          | w <- sampleWeights,
            n <- [1, 2, 3],
            let sn = powerSpace w n
                s1 = spaceOf w,
            rx <- singles s1,
            let xn = mean sn (sample sn rx n)
          ]
      ),
    Claim
      "Law of Large Numbers / LLN"
      "`Var[X̄ₙ]` falls with `n`, and `P[|X̄ₙ − E[X]| ≥ ε] ≤ Var[X] / (n · ε²)` at `ε = 1/2`"
      ( and
          [ falls && all snd vars
          | w <- sampleWeights,
            let s1 = spaceOf w,
            rx <- singles s1,
            let vars =
                  [ (var sn xn, expect sn far <= bound)
                  | n <- [1, 2, 3],
                    let sn = powerSpace w n
                        xn = mean sn (sample sn rx n)
                        far = pointwise sn (\ω -> if (at xn ω - expect s1 rx) * (at xn ω - expect s1 rx) >= 1 % 4 then 1 else 0)
                        bound = var s1 rx / (fromIntegral n * (1 % 4))
                  ]
                vs = map fst vars
                falls = var s1 rx == 0 || (vs !! 1 < vs !! 0 && vs !! 2 < vs !! 1)
          ]
      ),
    Claim
      "Central Limit Theorem / CLT"
      "the standardized `Sample Mean` has `E` `0` and `Var` `1` at every `n`: `n · Var[X̄ₙ] = Var[X]`"
      ( and
          [ expect sn xn - expect s1 rx == 0 && fromIntegral n * var sn xn == var s1 rx
          | w <- sampleWeights,
            n <- [1, 2, 3],
            let sn = powerSpace w n
                s1 = spaceOf w,
            rx <- singles s1,
            let xn = mean sn (sample sn rx n)
          ]
      )
  ]
