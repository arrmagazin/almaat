-- | The Structures page. Dependencies and Keys run over every Origin of the 9 Points of the Space
-- `(full, full)` on the three points, under every Mask of it; Operations and the laws of the table
-- over the Numbers 0, 1, 2 with arithmetic mod 3, Jacobi over the vectors of Z₂³. Tuples are `NW.seqOf`,
-- one Aton per entry list.
module Model.Claims.Structures (structuresClaims) where

import Data.Bits (shiftR, testBit, (.&.))
import Data.List (find, nub)
import Data.Maybe (fromMaybe, isJust)
import Model.Claims.Consts (Claim (..), maskOf, points, sliceOf)
import Model.Functions
import Model.NumberWorld (NumberWorld (..), num)
import Model.NumberWorld qualified as NW

w :: NumberWorld
w = NumberWorld 8

pair :: Aton -> Aton -> Aton
pair x y = NW.seqOf [x, y]

at :: Aton -> Int -> Aton
at t i = t ! num i

slice :: Aton -> Aton -> Aton
slice p m = NW.entries w (sliceOf w m p)

volume :: [Aton]
volume = [pair x y | x <- points, y <- points]

origins :: [[Aton]]
origins = [[v | (i, v) <- zip [0 ..] volume, testBit k i] | k <- [0 .. 2 ^ length volume - 1 :: Int]]

masks :: [Aton]
masks = map maskOf [[0], [1], [0, 1]]

idMask :: Aton
idMask = masks !! 2

-- | The `D` an Origin gives: each Slice under `SM` to the Slice under `TM` of the first Point read with it.
readOff :: [Aton] -> Aton -> Aton -> Aton
readOff origin sm tm = Aton "structures:readOff" (sm : tm : origin) (\x -> fromMaybe z (lookup x table))
  where
    table = [(slice p sm, slice p tm) | p <- origin]

-- | Dependency: `{ p -> p ∈ Origin ⟹ Dependency[Slice[SourceMask][p]] IS Slice[TargetMask][p] }`.
isDependency :: Aton -> [Aton] -> Aton -> Aton -> Bool
isDependency d origin sm tm = all (\p -> d ! slice p sm == slice p tm) origin

-- | KeyMask: `|{ D -> (|Origin ∖ { p -> (D[Slice[KeyMask][p]] IS p)[p] }| < 1)[D] }| > 0`, tried on the `D` read off.
isKeyMask :: Aton -> [Aton] -> Bool
isKeyMask m origin = length (filter (\p -> d ! slice p m /= p) origin) < 1
  where
    d = readOff origin m idMask

sameUnder :: Aton -> Aton -> Aton -> Bool
sameUnder p q m = slice p m == slice q m

-- The Numbers mod 3, a binary Operation as an Aton on pairs, and a relation as one into `U` or `Z`.
-- An Operation's name carries the label of its function `f`, as two `f` are two behaviours.
s3 :: [Aton]
s3 = map num [0, 1, 2]

value :: Aton -> Int
value = NW.value w

inS :: Aton -> Bool
inS x = x `elem` s3

op :: String -> (Int -> Int -> Int) -> Aton
op what f = Aton ("structures:op/" ++ what) [] answer
  where
    answer t
      | NW.len w t == 2 && inS (at t 0) && inS (at t 1) = num (f (value (at t 0)) (value (at t 1)))
      | otherwise = z

rel :: String -> (Int -> Int -> Bool) -> Aton
rel what f = op ("rel " ++ what) (\x y -> if f x y then 1 else 0)

-- | TS `holds(O, a, b)`, renamed: `holds` is the `Claim` field.
holdsOn :: Aton -> Aton -> Aton -> Bool
holdsOn o a b = o ! pair a b == num 1

add, mul, sub, maxOp, minOp, leq, lt, same :: Aton
add = op "add" (\x y -> (x + y) `rem` 3)
mul = op "mul" (\x y -> (x * y) `rem` 3)
sub = op "sub" (\x y -> (x - y + 3) `rem` 3)
maxOp = op "max" max
minOp = op "min" min
leq = rel "leq" (<=)
lt = rel "lt" (<)
same = rel "same" (==)

o2 :: Aton -> Aton -> Aton -> Aton
o2 o a b = o ! pair a b

every :: (Aton -> Aton -> Aton -> Bool) -> Bool
every f = and [f a b c | a <- s3, b <- s3, c <- s3]

-- | The laws of the table, each as its formula reads, `a`, `b`, `c` ranging over `S`.
neutral :: Aton -> Maybe Aton
neutral o = find (\e -> length (filter (\a -> not (o2 o e a == a && o2 o a e == a)) s3) < 1) s3

laws :: String -> Aton -> Aton -> Bool
laws law o p = case law of
  "Neutral" -> isJust (neutral o)
  "Inverse" -> maybe False (\e -> all (\a -> any (\b -> o2 o a b == e && o2 o b a == e) s3) s3) (neutral o)
  "Idempotent" -> all (\a -> o2 o a a == a) s3
  "Reflexive" -> all (\a -> holdsOn o a a) s3
  "Symmetric" -> every (\a b _ -> not (holdsOn o a b) || holdsOn o b a)
  "Antisymmetric" -> every (\a b _ -> not (holdsOn o a b && holdsOn o b a) || a == b)
  "Transitive" -> every (\a b c -> not (holdsOn o a b && holdsOn o b c) || holdsOn o a c)
  "Equivalence" -> laws "Reflexive" o p && laws "Symmetric" o p && laws "Transitive" o p
  "PartialOrder" -> laws "Reflexive" o p && laws "Antisymmetric" o p && laws "Transitive" o p
  "Associative" -> every (\a b c -> o2 o (o2 o a b) c == o2 o a (o2 o b c))
  "Commutative" -> every (\a b _ -> o2 o a b == o2 o b a)
  "Distributive" -> every (\a b c -> o2 o a (o2 p b c) == o2 p (o2 o a b) (o2 o a c))
  "Absorption" -> every (\a b _ -> o2 o a (o2 p a b) == a && o2 p a (o2 o a b) == a)
  "LatinSquare" ->
    every (\a b _ -> length (filter (\x -> o2 o a x == b) s3) == 1 && length (filter (\y -> o2 o y a == b) s3) == 1)
  _ -> error ("no law " ++ law)

-- Jacobi needs a `+` and a `0` of its own: over the vectors of Z₂³, `+` adds by place and `0` is
-- `(0, 0, 0)`. Mod 3 would not do, as a cyclic sum of three equal terms is 0 there for any `O`.
vec :: [Int] -> Aton
vec v = NW.seqOf (map num v)

vs :: [Aton]
vs = [vec [k .&. 1, (k `shiftR` 1) .&. 1, (k `shiftR` 2) .&. 1] | k <- [0 .. 7]]

coords :: Aton -> [Int]
coords x = map (value . at x) [0, 1, 2]

vop :: String -> ([Int] -> [Int] -> [Int]) -> Aton
vop what f = Aton ("structures:vop/" ++ what) [] answer
  where
    answer t
      | NW.len w t == 2 && at t 0 `elem` vs && at t 1 `elem` vs =
          vec (map (\c -> ((c `rem` 2) + 2) `rem` 2) (f (coords (at t 0)) (coords (at t 1))))
      | otherwise = z

vadd, cross, byPlace :: Aton
vadd = vop "add" (zipWith (+))
cross = vop "cross" crossOf
  where
    crossOf [a1, a2, a3] [b1, b2, b3] = [a2 * b3 - a3 * b2, a3 * b1 - a1 * b3, a1 * b2 - a2 * b1]
    crossOf _ _ = error "the cross product takes two vectors of three"
byPlace = vop "byPlace" (zipWith (*))

-- | Jacobi: `O[(a, O[(b, c)])] + O[(b, O[(c, a)])] + O[(c, O[(a, b)])] = 0`, `a`, `b`, `c` ranging over `V`.
jacobi :: Aton -> Bool
jacobi o =
  and
    [ o2 vadd (o2 vadd (o2 o a (o2 o b c)) (o2 o b (o2 o c a))) (o2 o c (o2 o a b)) == vec [0, 0, 0]
    | a <- vs,
      b <- vs,
      c <- vs
    ]

-- | Each law with an Operation it holds on and one it fails on, both over `S3`.
lawExamples :: [(String, (Aton, Aton), (Aton, Aton))]
lawExamples =
  [ ("Neutral", (add, add), (sub, sub)),
    ("Inverse", (add, add), (mul, mul)),
    ("Idempotent", (maxOp, maxOp), (add, add)),
    ("Reflexive", (leq, leq), (lt, lt)),
    ("Symmetric", (same, same), (leq, leq)),
    ("Antisymmetric", (leq, leq), (rel "true" (\_ _ -> True), rel "true" (\_ _ -> True))),
    ("Transitive", (lt, lt), (rel "differ" (/=), rel "differ" (/=))),
    ("Equivalence", (same, same), (leq, leq)),
    ("PartialOrder", (leq, leq), (lt, lt)),
    ("Associative", (add, add), (sub, sub)),
    ("Commutative", (mul, mul), (sub, sub)),
    ("Distributive", (mul, add), (add, mul)),
    ("Absorption", (maxOp, minOp), (add, mul)),
    ("LatinSquare", (add, add), (mul, mul))
  ]

structuresClaims :: [Claim]
structuresClaims =
  [ Claim
      "Dependency"
      "the `Origin` holds a `Dependency` exactly when `Points` sharing a `Slice` under `SourceMask` share it under `TargetMask`"
      ( and
          [ isDependency (readOff origin sm tm) origin sm tm
              == all (\p -> all (\q -> not (sameUnder p q sm) || sameUnder p q tm) origin) origin
          | origin <- origins,
            sm <- masks,
            tm <- masks
          ]
      ),
    Claim
      "KeyMask"
      "`M` is a `KeyMask` of the `Origin` exactly when no two of its `Points` share a `Slice` under `M`, that is, `Dependency[Origin][M][Id]` holds"
      ( and
          [ isKeyMask m origin == all (\p -> all (\q -> p == q || not (sameUnder p q m)) origin) origin
              && isKeyMask m origin == isDependency (readOff origin m idMask) origin m idMask
          | origin <- origins,
            m <- masks
          ]
      ),
    Claim
      "Key"
      "under a `KeyMask` the `Keys` of the `Origin` are as many as its `Points`"
      ( and
          [ length (nub (map (`slice` m) origin)) == length origin
          | origin <- origins,
            m <- filter (`isKeyMask` origin) masks
          ]
      ),
    Claim
      "Operation"
      "`O: S×² ⇒ S`: `add` and `mul` mod 3 have their `Domain` in `S×²` and `Codomain` in `S`; `+` cut to `S×²` leaves `S`; the table's examples answer `Z` outside `S`"
      ( let args = [pair x y | [x, y] <- tuplesOf (s3 ++ [num 3] ++ points) 2]
            square = [pair x y | [x, y] <- tuplesOf s3 2]
            isOperation o = all (\t -> o ! t == z || t `elem` square) args && all (\t -> inS (o ! t)) square
            -- The table's examples on S = the Numbers 0 to 7: `inc { a -> (a ∈ S)[a + 1] }`,
            -- `add { (a, b) -> ({a, b} ⊆ S)[a + b] }`, and `unit { Z | * -> 1 | Z }` on the empty Tuple alone.
            inN a = NW.value w a >= 0 && NW.value w a < 8
            inc = Aton "structures:inc" [] (\a -> truth (inN a) ! NW.add a (num 1))
            plusEx = Aton "structures:plus" [] (\t -> truth (NW.len w t == 2 && inN (at t 0) && inN (at t 1)) ! NW.add (at t 0) (at t 1))
            unit = literal [z |-> num 1, star z]
            nums = take 8 NW.numerals
            examples =
              all (\a -> ((inc ! a == z) == not (inN a)) && (not (inN a) || NW.value w (inc ! a) == NW.value w a + 1)) (nums ++ points)
                && all (\t -> (plusEx ! t == z) == not (inN (at t 0) && inN (at t 1))) args
                && unit ! z == num 1
                && all (\a -> unit ! a == z) (nums ++ points)
         in isOperation add && isOperation mul && not (isOperation (op "sum" (+))) && examples
      ),
    Claim
      "Structure"
      "each law of the table holds on its classical example and fails on a counterexample, over the Numbers mod 3; Jacobi holds on the cross product over Z₂³ and fails on the product by place"
      ( all (\(law, (o, p), (q, r)) -> laws law o p && not (laws law q r)) lawExamples
          && jacobi cross
          && not (jacobi byPlace)
      )
  ]
