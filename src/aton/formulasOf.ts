// The formulas of a page, read from its ```aton fences.

const COMMENT = /\s*\/\/.*$/;

/** The formulas of a page's ```aton fences, each with the 1-based number of its first line: a blank line ends a
 * formula, any other line continues it, and `//` starts a comment that runs to the end of its line. */
export function formulasOf(page: string): { line: number; text: string }[] {
  const formulas: { line: number; text: string }[] = [];
  let fence: string | undefined;
  let open: { line: number; text: string } | undefined;
  page.split("\n").forEach((raw, n) => {
    if (fence === undefined) {
      if (raw.startsWith("```")) fence = raw.slice(3).trim();
      return;
    }
    if (raw.startsWith("```")) fence = undefined;
    if (fence !== "aton" || !raw.trim()) {
      open = undefined;
      return;
    }
    const code = raw.replace(COMMENT, "");
    if (!code.trim()) return;
    if (open) open.text += `\n${code}`;
    else formulas.push((open = { line: n + 1, text: code }));
  });
  return formulas;
}
