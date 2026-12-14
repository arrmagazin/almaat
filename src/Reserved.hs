-- | Reserved names: one constructor per Aton, named after it.
module Reserved (Reserved (..), spellings, reservedWords, nonsensePattern, catchAllPattern) where

import Data.Set (Set)
import Data.Set qualified as Set

data Reserved
  = Puston
  | Proston
  | Indicator
  | Invertor
  | Verum
  | Tvor
  | Conjunction
  | Disjunction
  | Implication
  | Ton
  | IntensionalEquality
  | ExtensionalEquality
  | Equality
  | Law
  | Definition
  | Membership
  | NonMembership
  | Containment
  | Subset
  | Domain
  | Codomain
  | Intersection
  | Union
  | Complement
  | Difference
  | Addition
  | Subtraction
  | Multiplication
  | Division
  | Concatenation
  | Less
  | LessOrEqual
  | Greater
  | GreaterOrEqual
  deriving (Bounded, Enum, Eq, Show)

-- | How a reserved Aton is written: `∩` and `⋃` have two forms each.
spellings :: Reserved -> [String]
spellings r = case r of
  Puston -> ["Z"]
  Proston -> ["U"]
  Indicator -> ["#"]
  Invertor -> ["!"]
  Verum -> ["⊤"]
  Tvor -> ["."]
  Conjunction -> ["∧"]
  Disjunction -> ["∨"]
  Implication -> ["⟹"]
  Ton -> ["@"]
  IntensionalEquality -> ["==="]
  ExtensionalEquality -> ["=="]
  Equality -> ["="]
  Law -> ["::"]
  Definition -> [":="]
  Membership -> ["∈"]
  NonMembership -> ["∉"]
  Containment -> ["∋"]
  Subset -> ["⊆"]
  Domain -> ["DOM"]
  Codomain -> ["COD"]
  Intersection -> ["∩", "⋂"]
  Union -> ["∪", "⋃"]
  Complement -> ["∁"]
  Difference -> ["∖"]
  Addition -> ["+"]
  Subtraction -> ["−"]
  Multiplication -> ["·"]
  Division -> ["/"]
  Concatenation -> ["⧺"]
  Less -> ["<"]
  LessOrEqual -> ["≤"]
  Greater -> [">"]
  GreaterOrEqual -> ["≥"]

reservedWords :: Set String
reservedWords = Set.fromList (concatMap spellings [minBound .. maxBound])

nonsensePattern, catchAllPattern :: String
nonsensePattern = "-"
catchAllPattern = "*"
