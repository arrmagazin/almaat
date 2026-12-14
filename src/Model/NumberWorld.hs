-- | The Numbers of 05-numerals.md as Atons: `n` is `Plus` composed `n` times, `0` is `U`. Two
-- Compositions of one length answer alike, so the world reads a numeral by its value, as the
-- page's notes give it: no two `Numerals` are the same, and `Plus^n IS n`. A world reads values
-- up to its `limit`, and an Aton it builds names that limit in its term.
module Model.NumberWorld where

import Model.Functions

-- | An Integer by its two Numbers: `(p, q)` stands for `Integer[p][q]`.
type IntPair = (Aton, Aton)

-- | `limit`: the largest value the world reads.
newtype NumberWorld = NumberWorld {limit :: Int}

-- | The term name of an Aton the world builds.
named :: NumberWorld -> String -> String
named w n = n ++ "/" ++ show (limit w)

-- | `Plus^k` for every `k`.
numerals :: [Aton]
numerals = iterate (dot plus) u

-- | `Plus^k`.
num :: Int -> Aton
num k = numerals !! k

-- | `0` to the limit.
nums :: NumberWorld -> [Aton]
nums w = take (limit w + 1) numerals

-- | A probe that only `Plus` steps from.
probe :: Aton
probe = point "probe"

-- | The `k` with `A` answering both probes as `Plus^k` does, or `-1`.
value :: NumberWorld -> Aton -> Int
value w a = case [k | (k, step) <- zip [0 .. limit w] (iterate (plus !) u), a ! u == step] of
  k : _ -> if a ! probe == iterate (plus !) probe !! k then k else -1
  [] -> -1

-- | The numeral `A` reads as, or `A` itself.
canon :: NumberWorld -> Aton -> Aton
canon w a = let k = value w a in if k < 0 then a else num k

-- | The numeral of a Number `A`; past the limit it fails, as a check would read it as no Number.
numeral :: NumberWorld -> Aton -> Aton
numeral w a
  | k < 0 = error ("a Number past the world's limit " ++ show (limit w))
  | otherwise = num k
  where
    k = value w a

-- | `IS` for Numbers: one value.
same :: NumberWorld -> Aton -> Aton -> Bool
same w a b = canon w a == canon w b

-- | Add: `n + m := Plus^n.Plus^m`.
add :: Aton -> Aton -> Aton
add = dot

-- | Power: `A^U = U, A^(Plus.n) = A.A^n`.
power :: NumberWorld -> Aton -> Aton -> Aton
power w a n = let k = value w n in if k <= 0 then u else dot a (power w a (num (k - 1)))

-- | Times: `n · m := (Plus^n)^m`.
times :: NumberWorld -> Aton -> Aton -> Aton
times = power

-- | less than: `a < b ⟺ b ∈ COD[{ c -> a.c }.(Numerals ∖ @[U])]`.
lt :: NumberWorld -> Aton -> Aton -> Bool
lt w a b = any (\c -> same w (dot a c) b) (drop 1 (nums w))

-- | `a − b` as a Number, or `Z` below `0`.
minus :: NumberWorld -> Aton -> Aton -> Aton
minus w a b = let k = value w a - value w b in if k < 0 || value w a < 0 then z else num k

-- | Integer: `Integer <p,q> { (r, s) -> (p + s IS r + q)[(r, s)] }`.
integer :: NumberWorld -> Aton -> Aton -> Aton
integer w p q = Aton (named w "Integer") [p, q] (\t -> truth (same w (add p (t ! plus)) (add (t ! u) q)) ! t)

-- | Integer Arithmetic: `Integer[p][q] + Integer[r][s] := Integer[p + r][q + s]`.
integerAdd :: NumberWorld -> IntPair -> IntPair -> IntPair
integerAdd w (p, q) (r, s) = (numeral w (add p r), numeral w (add q s))

-- | Integer Arithmetic: `Integer[p][q] · Integer[r][s] := Integer[p · r + q · s][p · s + q · r]`.
integerTimes :: NumberWorld -> IntPair -> IntPair -> IntPair
integerTimes w (p, q) (r, s) =
  (numeral w (add (times w p r) (times w q s)), numeral w (add (times w p s) (times w q r)))

-- | `IS` for Integers: `Integer[p][q]` holds `(r, s)`.
integerSame :: NumberWorld -> IntPair -> IntPair -> Bool
integerSame w (p, q) (r, s) = integer w p q ! tuple r s /= z

-- | The order of Integers: `Integer[p][q] < Integer[r][s] ⟺ p + s < r + q`.
integerLt :: NumberWorld -> IntPair -> IntPair -> Bool
integerLt w (p, q) (r, s) = lt w (add p s) (add r q)

-- | Interval: `Interval <N> { n -> (n < N)[n] }`.
interval :: NumberWorld -> Aton -> Aton
interval w n = Aton (named w "Interval") [n] (\m -> truth (lt w m n) ! m)

-- | Ray: `Ray <N> { n -> (n ≥ N)[n] }`.
ray :: NumberWorld -> Aton -> Aton
ray w n = Aton (named w "Ray") [n] (\m -> notA ! truth (lt w m n) ! m)

-- | Range: `Range <N, M> { n -> (N < n ≤ M)[n] }`.
range :: NumberWorld -> Aton -> Aton -> Aton
range w n m = Aton (named w "Range") [n, m] (\k -> truth (lt w n k && not (lt w m k)) ! k)

-- | The Tuple of `xs`: `{ 0 | 1 | … | * -> x₀ | x₁ | … | Z }`; `()` is `Z`, the only empty Aton.
seqOf :: [Aton] -> Aton
seqOf [] = z
seqOf xs = literal (zipWith (|->) numerals xs ++ [star z])

-- | `|DOM[T]|`: how many Numbers `T` answers.
len :: NumberWorld -> Aton -> Int
len w t = count t (nums w)

-- | The Tuple that `T` is entry by entry: a Slice `T.M` read as one Aton.
entries :: NumberWorld -> Aton -> Aton
entries w t = seqOf (map (t !) (take (len w t) numerals))

-- | `x ∈ Tuple[n]`: a Tuple whose `Domain` is `Interval[n]`.
isTuple :: NumberWorld -> Aton -> Int -> Bool
isTuple w x n = extEq (dom x) (interval w (num n)) (nums w)

-- | Codomain over the Numbers: `COD <A> { y -> #[DOM[@[y].A]][y] }`, empty as `Z`.
cod :: NumberWorld -> Aton -> Aton
cod w t = Aton (named w "COD") [t] answer
  where
    answer y =
      let args = dom (dot (ton y) t)
       in hash ! (if all (\i -> args ! i == z) (nums w) then z else args) ! y

-- | Concatenation: `⧺ <a,b> { i -> { U | Z -> a[i] | b[i − |DOM[a]|] }[i < |DOM[a]|] }`.
concatenate :: NumberWorld -> Aton -> Aton -> Aton
concatenate w a b = Aton (named w "⧺") [a, b] answer
  where
    n = num (len w a)
    answer i = literal [u |-> a ! i, z |-> b ! minus w i n] ! truth (lt w i n)
