-- | A finite world of Atons where an Aton that answers `Z` to every Aton of the world *is* `Z`
-- (empty is Puston). `cod` and `join` test a Set for emptiness by applying `#` or `!` to the
-- Set itself, so they hold only under this assumption, the note on `Puston` in 00-aton.md.
-- `set` builds one literal per member list, so a literal's Sameness is its members'.
module Model.SetWorld (SetWorld (..), set, holding, normal, normalWithin, cod, meet, join, intersect, union) where

import Data.Maybe (fromMaybe)
import Data.Set qualified as Set
import Model.Functions

-- | The world by its Atons: the points, and every Set literal and `∋[x]` a check reads.
newtype SetWorld = SetWorld {universe :: [Aton]}

-- | The Set literal `{a, b}`, one Aton per member list; `{}` is `Z`, the only empty Aton.
set :: [Aton] -> Aton
set [] = z
set members = setOf (Set.toAscList (Set.fromList members))

-- | `∋[x]`, the Set of the Sets holding `x`.
holding :: Aton -> Aton
holding = containing

-- | `A`, or `Z` when `A` answers `Z` to every Aton of the world.
normal :: SetWorld -> Aton -> Aton
normal w = normalWithin (universe w)

-- | `A`, or `Z` when `A` answers `Z` to every Aton `within`.
normalWithin :: [Aton] -> Aton -> Aton
normalWithin xs a = if all (\x -> a ! x == z) xs then z else a

-- | Where `K` can answer: its members if it is a Set literal, else the whole world.
within :: SetWorld -> Aton -> [Aton]
within w k = fromMaybe (universe w) (membersOf k)

-- | Codomain: `COD <A> { y -> #[DOM[@[y].A]][y] }`.
cod :: SetWorld -> Aton -> Aton
cod w a = Aton "COD" (a : universe w) (\y -> hash ! normal w (dom (dot (ton y) a)) ! y)

-- | Intersection: `⋂ <K> := S₁.S₂.….Sₙ`, the Composition of the Sets of a listed `K`; `⋂[{}]` is `U`.
meet :: Aton -> Aton
meet k
  | k == z = u
  | otherwise = maybe (error "⋂ composes the Sets of a Set literal") (foldl dot u) (membersOf k)

-- | Union: `⋃ <K> { x -> #[K ∩ ∋[x]][x] }`.
join :: SetWorld -> Aton -> Aton
join w k = Aton "⋃" (k : universe w) (\x -> hash ! normalWithin (within w k) (intersect k (holding x)) ! x)

-- | `∩ <A,B> := A.B`.
intersect :: Aton -> Aton -> Aton
intersect = dot

-- | `∪ <A,B> := ⋃[{A, B}]`.
union :: SetWorld -> Aton -> Aton -> Aton
union w a b = join w (set [a, b])
