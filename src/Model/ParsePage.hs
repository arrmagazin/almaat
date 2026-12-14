-- | Reads a page's markdown into its entities (`Model.Page`), block by block.
module Model.ParsePage (parsePage, splitOn) where

import Data.Char (chr, isHexDigit, isSpace)
import Data.List (find, isPrefixOf, isSuffixOf, stripPrefix)
import Model.Page

parsePage :: String -> Either String Page
parsePage markdown = case frontmatter markdown of
  Nothing -> Left "no frontmatter in the page shape"
  Just (t, d, ks, body) -> Right (Page t d ks (reverse (foldl step [] (splitOn "\n\n" (dropNewline body)))))
  where
    dropNewline s = if "\n" `isSuffixOf` s then init s else s
    step bs chunk
      | chunk == "---" = Rule : bs
      | Just h <- heading chunk = h : bs
      | Just t <- termOf chunk = Defines t : bs
      | Defines t : rest <- bs = Defines t {termParts = termParts t ++ [partOf chunk]} : rest
      | otherwise = Plain chunk : bs

-- | `---`, `title: "…"`, `description: "…"`, `keywords: [a, b]`, `---`, then the body.
frontmatter :: String -> Maybe (String, String, [String], String)
frontmatter md = do
  r0 <- stripPrefix "---\n" md
  (t, r1) <- line r0
  (d, r2) <- line r1
  (k, r3) <- line r2
  body <- stripPrefix "---\n" r3
  title' <- stripPrefix "title: " t >>= unquote
  description' <- stripPrefix "description: " d >>= unquote
  ks <- stripPrefix "keywords: [" k
  if "]" `isSuffixOf` ks then Just (title', description', splitOn ", " (init ks), body) else Nothing
  where
    line s = case break (== '\n') s of
      (l, '\n' : r) -> Just (l, r)
      _ -> Nothing

-- | A one-line `#{1,6} text`.
heading :: String -> Maybe Block
heading chunk = case span (== '#') chunk of
  (hs, ' ' : text) | not (null hs), length hs <= 6, not (null text), '\n' `notElem` chunk -> Just (Heading (length hs) text)
  _ -> Nothing

-- | `Name *(Gloss)*` and `: definition`, two lines.
termOf :: String -> Maybe Term
termOf chunk = case splitOn "\n" chunk of
  [first, second] | Just d <- stripPrefix ": " second, not (">" `isPrefixOf` first) ->
    let (n, g) = glossSplit first in Just (Term n g d [])
  _ -> Nothing

-- | The shortest name whose rest is glosses, each `*(…)*` or `(…)` after optional spaces.
glossSplit :: String -> (String, String)
glossSplit l = maybe (l, "") (`splitAt` l) (find (\i -> glosses (drop i l)) [0 .. length l])
  where
    glosses "" = True
    glosses s = case dropWhile isSpace s of
      '*' : '(' : r | (_, ')' : '*' : r') <- break (== ')') r -> glosses r'
      '(' : r | (_, ')' : r') <- break (== ')') r -> glosses r'
      _ -> False

partOf :: String -> Part
partOf chunk
  | all (">" `isPrefixOf`) ls = Formulas (map formula ls)
  | Just n <- stripPrefix notePrefix chunk, length ls == 1 = Note n
  | otherwise = Text chunk
  where
    ls = splitOn "\n" chunk
    formula l = case stripPrefix "> `" l of
      Just r | (c, '`' : t) <- break (== '`') r -> Right (Formula c t)
      _ -> Left l

-- | A JSON string literal's text, as `JSON.parse` reads it.
unquote :: String -> Maybe String
unquote ('"' : s) = go s
  where
    go "\"" = Just ""
    go ('\\' : 'u' : r) | (h, r') <- splitAt 4 r, length h == 4, all isHexDigit h = (chr (read ("0x" ++ h)) :) <$> go r'
    go ('\\' : c : r) = (:) <$> lookup c escapes <*> go r
    go ('"' : _) = Nothing
    go (c : r) | c >= ' ' = (c :) <$> go r
    go _ = Nothing
    escapes = zip "\"\\/bfnrt" "\"\\/\b\f\n\r\t"
unquote _ = Nothing

-- | `s.split(sep)`: the pieces between each `sep`, left to right.
splitOn :: String -> String -> [String]
splitOn sep = go
  where
    go s = case cut s of
      (a, Nothing) -> [a]
      (a, Just r) -> a : go r
    cut s | Just r <- stripPrefix sep s = ([], Just r)
    cut (c : cs) = let (a, r) = cut cs in (c : a, r)
    cut [] = ([], Nothing)
