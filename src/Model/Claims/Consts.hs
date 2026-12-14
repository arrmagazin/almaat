-- | Shared fixtures of the claims: the finite universes and the forms read off the formulas.
module Model.Claims.Consts where

import Control.Monad (guard)
import Data.Bits (testBit)
import Data.Char (isSpace)
import Data.List (find, isSuffixOf, nub, stripPrefix)
import Data.Ratio ((%))
import Model.Functions
import Model.NumberWorld (IntPair, NumberWorld (..), num)
import Model.NumberWorld qualified as NW
import Model.Page (Term (..), code, formulas)
import Model.ParsePage (splitOn)
import Model.SetWorld (SetWorld (..))
import Model.SetWorld qualified as SW

-- | What a page claims, tied to its `Term` by name. A check runs over a finite universe, so a
-- failure is a counterexample and a pass is evidence, not proof.
data Claim = Claim
  { -- | The `Term` the claim belongs to, by its name on the page.
    term :: String,
    says :: String,
    holds :: Bool
  }

-- The Aton page: Z, U, ⊤, their Sameness probes, and every Composition of two of them.
atons :: [Aton]
atons = universeOf [z, u, top]

pairs :: [(Aton, Aton)]
pairs = [(x, y) | x <- atons, y <- atons]

few :: [Aton]
few = take 12 atons

triples :: [(Aton, Aton, Aton)]
triples = [(x, y, w) | x <- few, y <- few, w <- few]

-- The Sets page: three points and their eight subsets.
pa, pb, pc :: Aton
pa = point "a"
pb = point "b"
pc = point "c"

points :: [Aton]
points = [pa, pb, pc]

world :: SetWorld
world = SetWorld points

-- | Each subset of the points as a world literal, with its members.
subsets :: [(Aton, [Aton])]
subsets = [(SW.set ms, ms) | ms <- [[], [pa], [pb], [pc], [pa, pb], [pa, pc], [pb, pc], [pa, pb, pc]]]

setPairs :: [((Aton, [Aton]), (Aton, [Aton]))]
setPairs = [(x, y) | x <- subsets, y <- subsets]

has :: [Aton] -> Aton -> Bool
has members x = x `elem` members

-- | `A` answers each point with itself exactly when the point is one of `members`.
isSetOf :: Aton -> [Aton] -> Bool
isSetOf a members = all (\x -> (a ! x == x) == has members x) points

sub :: [Aton] -> [Aton] -> Bool
sub am bm = all (has bm) am

-- The Composition page: every partial map from the three points into them, 4³ = 64.

-- | Each map with its graph.
maps :: [(Aton, [(Aton, Aton)])]
maps =
  [ (literal ([x |-> y | (x, y) <- graph] ++ [star z]), graph)
  | ta <- targets,
    tb <- targets,
    tc <- targets,
    let graph = [(x, y) | (x, Just y) <- zip points [ta, tb, tc]]
  ]
  where
    targets = map Just points ++ [Nothing]

mapPairs :: [((Aton, [(Aton, Aton)]), (Aton, [(Aton, Aton)]))]
mapPairs = [(x, y) | x <- maps, y <- maps]

-- | `Fitted <A,B> := COD[B] == DOM[A]`.
fitted :: Aton -> Aton -> Bool
fitted a b = extEq (SW.cod world b) (dom a) points

-- | `A⁻¹ :: A⁻¹.A == DOM[A], A.A⁻¹ == COD[A]`: some map is an `Inverse` of `A`.
hasInverse :: Aton -> Bool
hasInverse a = any (\(g, _) -> extEq (dot g a) (dom a) points && extEq (dot a g) (SW.cod world a) points) maps

-- | The graph of a map as a Predicate over Tuples: `{ (x, y) -> f[x] IS y }`.
graphOf :: Aton -> Aton
graphOf f = Aton "graph" [f] (\t -> is (t ! plus) ! (f ! (t ! u)))

-- The rest of the Sets page: Collections of up to three of the subsets, and the classical forms.
subsetList :: [Aton]
subsetList = map fst subsets

subsetMembers :: Aton -> [Aton]
subsetMembers t = maybe [] snd (find ((== t) . fst) subsets)

collections :: [[Aton]]
collections =
  [ k
  | (i, x) <- zip [0 ..] subsetList,
    k <- [x] : concat [[x, y] : [[x, y, w] | w <- drop (i + j + 2) subsetList] | (j, y) <- zip [0 ..] (drop (i + 1) subsetList)]
  ]

sameMembers :: [Aton] -> [Aton] -> Bool
sameMembers p q = sub p q && sub q p

domOf, codOf :: [(Aton, Aton)] -> [Aton]
domOf = map fst
codOf = map snd

-- | `∨` as its `TT`: `{ Z | U -> U | ⊤ }`.
orA :: Aton
orA = literal [z |-> u, u |-> top]

-- | Presence: `APPEAR <a> { X -> (a ∈ DOM[X] ∨ a ∈ COD[X])[X] }`.
appear :: Aton -> Aton
appear p = Aton "APPEAR" [p] (\x -> orA ! (elementOf (dom x) ! p) ! (elementOf (SW.cod world x) ! p) ! x)

-- | Absence: `Absence <P> { x -> (x ∉ P)[x] }`.
absence :: Aton -> Aton
absence p = Aton "Absence" [p] (\x -> notElementOf p ! x ! x)

-- | `non-intersecting`: two `Sets` of `K` that share an `Element` are one `Set`.
nonIntersecting :: [Aton] -> Bool
nonIntersecting k =
  and [not (elementOf s1 ! x == u && elementOf s2 ! x == u) || s1 == s2 | s1 <- k, s2 <- k, x <- points]

-- | `saturated <S> :: ⋃[saturated] == S`.
saturated :: [Aton] -> Aton -> Bool
saturated k s = extEq (SW.join world (SW.set k)) s points

-- | `Cluster <S> :: Cluster ∈ non-intersecting, Cluster ∈ saturated[S]`.
cluster :: [Aton] -> Aton -> Bool
cluster k s = nonIntersecting k && saturated k s

-- | The classical partition: disjoint, covering `S`.
partition :: [Aton] -> [Aton] -> Bool
partition k s =
  and [i == j || not (any (has (subsetMembers y)) (subsetMembers x)) | (i, x) <- zip [0 :: Int ..] k, (j, y) <- zip [0 ..] k]
    && sameMembers (concatMap subsetMembers k) s

-- | The `Fragments` of a map: one per `Spond`, holding the `Args` that get it.
fibers :: [(Aton, Aton)] -> [Aton]
fibers graph = [SW.set [x | (x, v) <- graph, v == y] | y <- nub (codOf graph)]

-- | `Taxon <A> := COD[{ y -> DOM[@[y].A] }]`, `y` over the points; a `Puston` `DOM` drops out.
taxonOf :: Aton -> [Aton]
taxonOf a =
  [SW.set [x | x <- points, f ! x /= z] | y <- points, let f = dom (dot (ton y) a), any (\x -> f ! x /= z) points]

-- | The classical Taxon: a `Cluster` of `DOM[A]` whose `Fragments` are the classes of equal `Sponds`.
taxon :: [Aton] -> Aton -> Bool
taxon k a =
  cluster k (dom a)
    && and
      [ not (elementOf f1 ! p == u && elementOf f2 ! q == u) || ((a ! p == a ! q) == (f1 == f2))
      | f1 <- k,
        f2 <- k,
        p <- points,
        q <- points
      ]

-- The equalities and the Law as Atons, read off their formulas.

-- | `== <A,B> { x -> A[x] IS B[x] }`.
extEqAton :: Aton -> Aton -> Aton
extEqAton a b = Aton "==" [a, b] (\x -> is (b ! x) ! (a ! x))

-- | `=== <A,B> { x -> x[A] IS x[B] }`.
intEqAton :: Aton -> Aton -> Aton
intEqAton a b = Aton "===" [a, b] (\x -> is (x ! b) ! (x ! a))

-- | `= <A,B> { x -> (A === B)[x][(A == B)[x]] }`.
eqAton :: Aton -> Aton -> Aton
eqAton a b = Aton "=" [a, b] (\x -> intEqAton a b ! x ! (extEqAton a b ! x))

-- | `:: <D> { E<D> -> E[D] == ⊤ }`.
law :: Aton -> Aton -> [Aton] -> Bool
law d e = extEq (e ! d) top

-- | The Set law as an Aton: `{ x -> (@[x].Set)[x] IS Set[x] }` for a given `Set`.
setLaw :: Aton
setLaw = Aton "Set law" [] (\d -> Aton "Set law[]" [d] (\x -> is (d ! x) ! (dot (ton x) d ! x)))

isPredicate :: Aton -> Bool
isPredicate p = all (\x -> p ! x == u || p ! x == z) atons

-- The Logitrons of 02-predicates.md, read from the page: `Name <P, Q> := Logitron<TT, P, Q>`.

-- | The page's own Logitron named `n`: `(P, Q) => { x -> TT[#P[x]][#Q[x]] }`.
logitronOf :: [Term] -> String -> Aton -> Aton -> Aton
logitronOf ts n = case find ((== n) . termName) ts >>= parse of
  Nothing -> error ("no Logitron formula for " ++ n)
  Just tt -> \p q -> Aton "Logitron" [tt, p, q] (\x -> tt ! (hash ! (p ! x)) ! (hash ! (q ! x)))
  where
    truths = [("Z", z), ("U", u), ("!", notA), ("⊤", top)]
    parse t = do
      f : _ <- Just (formulas t)
      let (hd, rest) = break isSpace (code f)
      inner <- stripPrefix " <P, Q> := Logitron<{ " rest >>= stripSuffix " }, P, Q>"
      (ps, rs) <- lastSplit " -> " inner
      guard (not (null hd || null ps || null rs))
      let pattern p = if p == "*" then Star else maybe Dash Only (lookup p truths)
          response r = maybe (error ("no truth " ++ r)) Gives (lookup r truths)
      Just (literal (zip (map pattern (splitOn " | " ps)) (map response (splitOn " | " rs))))
    stripSuffix sfx s = if sfx `isSuffixOf` s then Just (take (length s - length sfx) s) else Nothing
    lastSplit sep s = case splitOn sep s of
      xs@(_ : _ : _) -> Just (concatWith sep (init xs), last xs)
      _ -> Nothing
    concatWith sep = foldr1 (\x y -> x ++ sep ++ y)

-- | A binary Predicate's truth table at `a`, by `(P, Q)` = `(⊤, ⊤)`, `(⊤, Z)`, `(Z, ⊤)`, `(Z, Z)`: `1` where it holds.
tableOf :: (Aton -> Aton -> Aton) -> String
tableOf l = [if l p q ! pa == u then '1' else '0' | (p, q) <- [(top, top), (top, z), (z, top), (z, z)]]

-- Probability: exact fractions as `Rational`, a Rational as one Aton per fraction, and measures by Outcome weights.

-- | The Rational `x` as an Aton, one per fraction.
rational :: Rational -> Aton
rational x = point ("ℚ " ++ show x)

fractionOf :: Aton -> Maybe Rational
fractionOf x = read <$> stripPrefix "ℚ " (name x)

-- | Probability: `Probability { x -> (x ∈ ℚ ∧ 0 ≤ x ≤ 1)[x] }`.
probability :: Aton
probability = Aton "Probability" [] (\x -> truth (maybe False (\v -> 0 <= v && v <= 1) (fractionOf x)) ! x)

-- | The SampleSpace `Ω = {a, b, c}` of the Probability and Randomness pages.
omega :: Aton
omega = last subsetList

-- | A point outside the SampleSpace: `d { * -> d }`.
outside :: Aton
outside = point "probability:d"

-- | Every weighing of the three Outcomes by 0, 1 or 2 that is not all 0.
weights :: [[Integer]]
weights = filter (any (/= 0)) (tuplesOf [0, 1, 2] 3)

-- | A Probability Measure by Outcome weights: `P[A] = Σω ∈ A: w[ω] / Σw`, over any finite `outcomes`.
type Measure = Aton -> Rational

measureOn :: [Aton] -> [Integer] -> Measure
measureOn outcomes ws a = sum [w | (x, w) <- zip outcomes ws, elementOf a ! x == u] % sum ws

-- The Numerals, Sequences and Arithmetic pages: Numbers up to 24 cover sums and products; `w200`, up to 200,
-- the cross-products of Rational Arithmetic over Integers. A Number reads by its value in either world, so the
-- order `<`, whose formula tries every Number below the limit, runs in `w24`. Loops of 9 and 4 keep the checks short.
w24, w200 :: NumberWorld
w24 = NumberWorld 24
w200 = NumberWorld 200

small, tiny :: [Int]
small = [0 .. 8]
tiny = [0 .. 3]

-- | Integers `Integer[p][q]` for `p`, `q` up to 2, so the values −2 to 2, most by several pairs.
ints :: [IntPair]
ints = [(num p, num q') | p <- [0 .. 2], q' <- [0 .. 2]]

integerZero :: IntPair
integerZero = (u, u)

signed :: IntPair -> Int
signed (p, q') = NW.value w200 p - NW.value w200 q'

-- Masks as Predicates over the places of a Number world, and the Slice that reads a Tuple through one.

-- | The Mask that picks `places`: `U` there, `Z` elsewhere.
maskOf :: [Int] -> Aton
maskOf places = Aton "Mask" (map num places) (\x -> if any (\k -> num k == x) places then u else z)

-- | Rank: the places where `A` answers, ascending, as a Tuple; for a Set its Elements, for a Mask what it picks.
rankOf :: NumberWorld -> Aton -> Aton
rankOf w a = NW.seqOf [i | i <- NW.nums w, a ! i /= z]

-- | Slice: `T.Rank[DOM[M]]`.
sliceOf :: NumberWorld -> Aton -> Aton -> Aton
sliceOf w m t = dot t (rankOf w m)

-- | Every Mask over `{i < n}` that picks at least one place.
masksOver :: Int -> [Aton]
masksOver n = [maskOf [i | i <- [0 .. n - 1], testBit k i] | k <- [1 .. 2 ^ n - 1 :: Int]]
