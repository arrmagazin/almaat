-- | The names and patterns of the Aton notation.
module Primitives (ID, idName, toID, Pattern (..), Sponse (..), Tuple (..), tupleOf) where

import Data.List (intercalate)
import Data.Set qualified as Set
import Reserved (catchAllPattern, nonsensePattern, reservedWords)

-- | A name that is no reserved word, `-` or `*`.
newtype ID = ID {idName :: String}

instance Show ID where
  show = idName

toID :: String -> Maybe ID
toID s
  | s `Set.member` reservedWords || s `elem` [nonsensePattern, catchAllPattern] = Nothing
  | otherwise = Just (ID s)

-- | `-`, a Tuple of names, or `*`.
data Pattern = Nonsense | Names (Tuple ID) | CatchAll

instance Show Pattern where
  show Nonsense = nonsensePattern
  show (Names t) = show t
  show CatchAll = catchAllPattern

-- | `-`, a name, or an Apply `f[x]` (`f[*]` when the Arg is the catch-all).
data Sponse = NoSponse | Name ID | Apply ID (Maybe ID)

instance Show Sponse where
  show NoSponse = nonsensePattern
  show (Name i) = show i
  show (Apply f x) = show f ++ "[" ++ maybe catchAllPattern show x ++ "]"

data Tuple a = Tuple {names :: [a], brackets :: (Char, Char)}

-- | A Tuple in `()`.
tupleOf :: [a] -> Tuple a
tupleOf ns = Tuple ns ('(', ')')

instance (Show a) => Show (Tuple a) where
  show (Tuple [] _) = ""
  show (Tuple [n] _) = show n
  show (Tuple ns (open, close)) = [open] ++ intercalate ", " (map show ns) ++ [close]
