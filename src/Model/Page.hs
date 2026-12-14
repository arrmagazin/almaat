-- | A book page as typed entities: `parsePage` reads the markdown, `render` writes it back.
-- The page shape is in ../gumanitarium/.claude/CLAUDE.md: frontmatter, then blocks one blank
-- line apart. A block the entities do not model stays a `Text`, so every page round-trips.
module Model.Page where

import Data.Char (ord)
import Data.List (intercalate)
import Text.Printf (printf)

notePrefix :: String
notePrefix = "*NOTE*: "

-- | One `> formula` line: its code span and what follows it (` — infix …`).
data Formula = Formula {code :: String, after :: String}

-- | A block of a Term: `>` lines (a line with no code span stays a string), a note, or other text.
data Part = Formulas [Either String Formula] | Note String | Text String

-- | A definition: `Name *(Gloss)*`, `: definition`, then its formulas, notes and other blocks.
data Term = Term {termName :: String, gloss :: String, definition :: String, termParts :: [Part]}

-- | A heading, a `---` rule, a Term, or any block the entities do not model.
data Block = Heading Int String | Rule | Defines Term | Plain String

data Page = Page {title :: String, description :: String, keywords :: [String], blocks :: [Block]}

formulas :: Term -> [Formula]
formulas t = [f | Formulas ls <- termParts t, Right f <- ls]

notes :: Term -> [String]
notes t = [n | Note n <- termParts t]

terms :: Page -> [Term]
terms p = [t | Defines t <- blocks p]

renderFormula :: Formula -> String
renderFormula (Formula c t) = "> `" ++ c ++ "`" ++ t

renderPart :: Part -> String
renderPart (Formulas ls) = intercalate "\n" (map (either id renderFormula) ls)
renderPart (Note n) = notePrefix ++ n
renderPart (Text raw) = raw

renderTerm :: Term -> String
renderTerm (Term n g d ps) = intercalate "\n\n" ((n ++ g ++ "\n: " ++ d) : map renderPart ps)

renderBlock :: Block -> String
renderBlock (Heading level text) = replicate level '#' ++ " " ++ text
renderBlock Rule = "---"
renderBlock (Defines t) = renderTerm t
renderBlock (Plain raw) = raw

render :: Page -> String
render (Page t d ks bs) = front ++ intercalate "\n\n" (map renderBlock bs) ++ "\n"
  where
    front = "---\ntitle: " ++ quote t ++ "\ndescription: " ++ quote d ++ "\nkeywords: [" ++ intercalate ", " ks ++ "]\n---\n"

-- | A JSON string, as `JSON.stringify` writes it.
quote :: String -> String
quote s = "\"" ++ concatMap escape s ++ "\""
  where
    escape c = case c of
      '"' -> "\\\""
      '\\' -> "\\\\"
      '\b' -> "\\b"
      '\f' -> "\\f"
      '\n' -> "\\n"
      '\r' -> "\\r"
      '\t' -> "\\t"
      _ | ord c < 0x20 -> printf "\\u%04x" (ord c)
      _ -> [c]
