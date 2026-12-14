module Model.Claims.Probability (probabilityClaims) where

import Data.Maybe (fromMaybe)
import Data.Ratio ((%))
import Model.Claims.Consts
import Model.Functions
import Model.NumberWorld (NumberWorld (..))
import Model.NumberWorld qualified as NW
import Model.SetWorld (SetWorld (..))
import Model.SetWorld qualified as SW

-- The Probability page on the three points as Outcomes: the SampleSpace `Ω = {a, b, c}`, its 8
-- Events (the world's subsets), and every Probability Measure that weighs the Outcomes by 0, 1 or 2.
-- A Probability is an Aton, one per reduced fraction: `ℚ`'s arithmetic is checked on 07-arithmetic.

-- The SampleSpace's Events and the Set algebra on them, every result read back as a world literal.
events :: [Aton]
events = subsetList

ev :: Aton -> Aton
ev a = SW.set [x | x <- points, elementOf a ! x == u]

andE, orE :: Aton -> Aton -> Aton
andE a b = ev (SW.intersect a b)
orE a b = ev (SW.union world a b)

notE :: Aton -> Aton
notE a = ev (diff omega a)

clusters :: [[Aton]]
clusters = filter (`cluster` omega) collections

measureOf :: [Integer] -> Measure
measureOf = measureOn points

measures :: [Measure]
measures = map measureOf weights

-- | Conditional Probability: `Pc <B> { A -> P[A ∩ B] / P[B] }, P[B] > 0`.
condP :: Measure -> Aton -> Measure
condP p b a = p (andE a b) / p b

positive :: Measure -> [Aton]
positive p = filter (\b -> p b > 0) events

each2 :: (Aton -> Aton -> Bool) -> Bool
each2 f = all (\a -> all (f a) events) events

-- | The four axioms and their consequences, on `P`.
axioms :: Measure -> Bool
axioms p =
  all (\a -> p a >= 0 && probability ! rational (p a) /= z) events
    && p omega == 1
    && each2 (\a b -> andE a b /= z || p (orE a b) == p a + p b)
    && all (\k -> p (ev (SW.join world (SW.set k))) == sum (map p k)) (filter nonIntersecting collections)

-- Tuples of Probabilities.
w8 :: NumberWorld
w8 = NumberWorld 8

halves :: [Aton]
halves = map rational [0, 1 % 2, 1]

-- | Stochastic Vector: `StochasticVector ∈ Tuple[n], COD ⊆ Probability, Σi ∈ Interval[n]: SV[i] = 1`.
isStochastic :: Aton -> Int -> Bool
isStochastic v len =
  NW.isTuple w8 v len
    && subsetOf (NW.cod w8 v) probability (halves ++ NW.nums w8)
    && sum [fromMaybe (-1) (fractionOf (v ! i)) | i <- take len NW.numerals] == 1

-- | Point Mass: `δ <a> { A -> { U | Z -> 1 | 0 }[a ∈ A] }`.
delta :: Aton -> Aton
delta a =
  Aton
    "probability:δ"
    [a]
    (\e -> truth (subsetOf e omega points) ! (literal [u |-> rational 1, z |-> rational 0] ! (elementOf e ! a)))

-- | Support: `Support <D,K> { A -> (A ∈ K ∧ D[A] > 0)[A] }`, as its Events. `S` reads `P` on the
-- Events alone, so its term names `P` by those values.
support :: Measure -> [Aton] -> [Aton]
support p k = filter (\a -> s ! a /= z) events
  where
    ks = setOf k
    s = Aton ("probability:support/" ++ show (map p events)) [ks] (\a -> truth (ks ! a /= z && p a > 0) ! a)

probabilityClaims :: [Claim]
probabilityClaims =
  [ Claim
      "SampleSpace"
      "the `Outcomes` of a `SampleSpace` are mutually exclusive: their `Tons` are a `Cluster` of it"
      (cluster (map (\x -> SW.set [x]) points) omega),
    Claim
      "Outcome"
      "an `Outcome` is an `Element` of the `SampleSpace`; another point is not"
      (all (\x -> elementOf omega ! x == u) points && elementOf omega ! outside == z),
    Claim
      "Event"
      "`Events` are closed under `∩`, `∪` and `∁`; mutually exclusive is `A ∩ B IS Z`, a complete group is a `Cluster`"
      ( each2
          ( \a b ->
              all (\e -> subsetOf e omega points) [andE a b, orE a b, notE a]
                && (andE a b == z) == not (any (`elem` subsetMembers b) (subsetMembers a))
          )
          && all (\k -> all (\x -> length (filter (\a -> elementOf a ! x == u) k) == 1) points) clusters
      ),
    Claim
      "Context"
      "a `Tuple` of `Outcomes` or `Z` is a `Context`; a `Tuple` holding another point is not"
      ( let isContext c =
              c == z || (NW.isTuple w8 c (NW.len w8 c) && subsetOf (NW.cod w8 c) omega (points ++ [outside]))
         in all (\k -> all (isContext . NW.seqOf) (tuplesOf points k)) [1, 2]
              && isContext z
              && not (isContext (NW.seqOf [pa, outside]))
      ),
    Claim
      "Conditional Event"
      "`(c, A)` reads back its `Context` at `0` and its `Event` at `1`"
      ( and
          [ ce ! NW.num 0 == c && ce ! NW.num 1 == a
          | t <- tuplesOf points 2,
            a <- filter (/= z) events,
            let c = NW.seqOf t
                ce = NW.seqOf [c, a]
          ]
      ),
    Claim
      "CompleteGroup"
      "`CompleteGroup[c][K]` holds exactly the `(c, A)` for `A ∈ K`, and each `Outcome` is in exactly one of its `Events`"
      ( let c = NW.seqOf [pa]
         in all
              ( \k ->
                  let condEvents = [NW.seqOf [c, a] | a <- events, a /= z]
                      cw = SetWorld (condEvents ++ events)
                      ks = setOf k
                      g = SW.cod cw (Aton "probability:pairWith" [ks, c] (\a -> if ks ! a == z then z else NW.seqOf [c, a]))
                   in all (\p -> (g ! p /= z) == (p ! NW.num 1 `elem` k)) condEvents
                        && all (\x -> length (filter (\a -> elementOf a ! x == u) k) == 1) points
              )
              clusters
      ),
    Claim
      "Probability"
      "`Probability` holds exactly the `Rationals` from `0` to `1`"
      (and [(probability ! rational (n % d) /= z) == (n >= 0 && n <= d) | n <- [-2 .. 3], d <- [1 .. 3 :: Integer]]),
    Claim
      "Probability Measure / P"
      "a measure by `Outcome` weights meets the four axioms and every rule derived from them"
      ( all
          ( \p ->
              axioms p
                && p z == 0
                && all (\a -> p (notE a) == 1 + (-1) * p a) events
                && each2
                  ( \a b ->
                      (not (subsetOf a b points) || p a <= p b)
                        && p (orE a b) == p a + p b + (-1) * p (andE a b)
                  )
                && all (\a -> p a == sum (map (\x -> p (SW.set [x])) (subsetMembers a))) events
          )
          measures
          && all (\a -> measureOf [1, 1, 1] a == toInteger (length (subsetMembers a)) % 3) events
      ),
    Claim
      "Probability Space"
      "`(SampleSpace, P)` reads back `Ω` and `P`"
      ( let p = Aton ("probability:P/" ++ show (weights !! 0)) [] (rational . (measures !! 0))
            space = NW.seqOf [omega, p]
         in space ! NW.num 0 == omega && space ! NW.num 1 == p
      ),
    Claim
      "Normalization"
      "the `Probabilities` over a `Cluster` of `Ω` sum to `1`; over two overlapping `Events` they need not"
      ( let ab = SW.set [pa, pb]
            bc = SW.set [pb, pc]
         in all (\p -> all (\k -> sum (map p k) == 1) clusters) measures
              && sum (map (measureOf [1, 1, 1]) [ab, bc]) /= 1
      ),
    Claim
      "Probability Distribution / PD"
      "`P` cut to a `Cluster` is a `PD`; a `PD` over the `Tons` gives `P` by summation"
      ( all
          ( \p ->
              all (\k -> all (\a -> probability ! rational (p a) /= z) k && sum (map p k) == 1) clusters
                && all (\a -> p a == sum (map (\x -> p (SW.set [x])) (subsetMembers a))) events
          )
          measures
      ),
    Claim
      "Stochastic Vector"
      "a `Tuple` of `Probabilities` is a `Stochastic Vector` exactly when its entries sum to `1`"
      ( and
          [ isStochastic (NW.seqOf t) len == (sum (map (fromMaybe 0 . fractionOf) t) == 1)
          | len <- [1, 2, 3],
            t <- tuplesOf halves len
          ]
      ),
    Claim
      "Stochastic Matrix"
      "every row of a `Stochastic Matrix` is a `Stochastic Vector`, and `π · M` is one again"
      ( let rows = filter (\t -> isStochastic (NW.seqOf t) 2) (tuplesOf halves 2)
            v r i = fromMaybe 0 (fractionOf (r !! i))
         in and
              [ all (\row -> isStochastic (NW.seqOf row) 2) m && isStochastic (NW.seqOf next) 2
              | m <- tuplesOf rows 2,
                piRow <- rows,
                let next = [rational (sum [v piRow i * v (m !! i) j | i <- [0, 1]]) | j <- [0, 1]]
              ]
      ),
    Claim
      "Support"
      "`Support[P][K]` holds exactly the `Events` of `K` with non-zero `Probability`"
      (and [(a `elem` support p k) == (a `elem` k && p a > 0) | p <- measures, k <- clusters, a <- events]),
    Claim
      "Point Mass / δ"
      "`δ[a]` is a `PD` over every `Cluster`, its `Support` is one `Event`, the one holding `a`, and it answers `Z` to an `Aton` that is no `Event`"
      ( all (\a -> delta a ! top == z && delta a ! outside == z) points
          && and
            [ sum (map p k) == 1 && length (filter (\e -> p e > 0) k) == 1
            | a <- points,
              k <- clusters,
              let p e = fromMaybe (-1) (fractionOf (delta a ! e))
            ]
      ),
    Claim
      "Conditional Probability"
      "`Pc[B]` is a `Probability Measure` with `B` as the certain `Event`"
      (all (\p -> all (\b -> axioms (condP p b) && condP p b b == 1) (positive p)) measures),
    Claim
      "Chain Rule / Multiplication Rule"
      "`P[A₁ ∩ A₂ ∩ A₃] = P[A₁] · Pc[A₁][A₂] · Pc[A₁ ∩ A₂][A₃]` where the conditions have non-zero `Probability`"
      ( and
          [ p (andE a1 a2) == 0
              || all (\a3 -> p (andE (andE a1 a2) a3) == p a1 * condP p a1 a2 * condP p (andE a1 a2) a3) events
          | p <- measures,
            a1 <- positive p,
            a2 <- events
          ]
      ),
    Claim
      "Law of Total Probability / LTP"
      "`P[A] = ΣB ∈ Support[P][K]: Pc[B][A] · P[B]` over every `Cluster`"
      (and [p a == sum [condP p b a * p b | b <- support p k] | p <- measures, k <- clusters, a <- events]),
    Claim
      "Bayes' Theorem"
      "`Pc[B][A] = Pc[A][B] · P[A] / P[B]` where `P[A]` and `P[B]` are not zero, with `P[B] = ΣH ∈ Support[P][K]: Pc[H][B] · P[H]`"
      ( all
          ( \p ->
              and [condP p b a == condP p a b * p a / p b | a <- positive p, b <- positive p]
                && and [p b == sum [condP p h b * p h | h <- support p k] | k <- clusters, b <- events]
          )
          measures
      ),
    Claim
      "Independent Events / Independent"
      "`P[A ∩ B] = P[A] · P[B]` exactly when `Pc[B][A] = P[A]`; `non-intersecting` `Events` of non-zero `Probability` never are"
      ( all
          ( \p ->
              each2
                ( \a b ->
                    let independent = p (andE a b) == p a * p b
                        apart = andE a b == z && p a > 0 && p b > 0
                     in (p b == 0 || independent == (condP p b a == p a)) && (not apart || not independent)
                )
          )
          measures
      ),
    Claim
      "Conditional Distribution / Kernel"
      "`Kernel[c] := Pc[c]` cut to `K` is a `PD` for every condition `c`, and meets the `Kernel` law"
      ( and
          [ sum (map (condP p c) k) == 1 && all (\a -> probability ! rational (condP p c a) /= z) k
          | p <- measures,
            k <- clusters,
            c <- positive p
          ]
      )
  ]
