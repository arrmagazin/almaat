-- | The forms of an Aton definition: `Id <params> { patterns -> responses }`.
module Aton (AtonParams (..), Bind (..), AtonBody (..), Aton (..)) where

import Data.List (intercalate)
import Primitives (ID, Pattern, Sponse)

newtype AtonParams = AtonParams [ID]

instance Show AtonParams where
  show (AtonParams []) = ""
  show (AtonParams ns) = " <" ++ intercalate "," (map show ns) ++ ">"

data Bind = Bind {pattern :: Pattern, response :: Sponse}

instance Show Bind where
  show (Bind p r) = "{ " ++ show p ++ " -> " ++ show r ++ " }"

newtype AtonBody = AtonBody [Bind]

instance Show AtonBody where
  show (AtonBody bs) = "{ " ++ joined (map pattern bs) ++ " -> " ++ joined (map response bs) ++ " }"
    where
      joined :: (Show a) => [a] -> String
      joined = intercalate " | " . map show

data Aton = Aton {atonId :: ID, body :: AtonBody, params :: Maybe AtonParams}

instance Show Aton where
  show (Aton i b ps) = show i ++ maybe "" show ps ++ " " ++ show b
