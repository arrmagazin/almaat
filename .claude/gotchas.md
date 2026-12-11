# Almaat gotchas

timestamp: 2026-12-11

## Notation

| Id | Trigger | Rule | Why | Hits | LastHit |
| --- | --- | --- | --- | --- | --- |
| A1 | Revising `09-azon-notation.md` (or any reference page that describes other pages) | first `git diff` the pages it describes (`00-azon.md`, `01-sets.md`), and grep each reserved name and each formula form over `docs/01-math`; the page follows the formulas as they stand, uncommitted edits too | the user's uncommitted `00-azon.md` had dropped `X1`–`X3`, added a literal without braces (`{ A -> B -> x -> … }`) and a glued symbol (`#P`): the committed grammar parsed none of them | 0 | 2026-12-11 |
