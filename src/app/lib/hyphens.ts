// Keeps hyphenated words in a title on one line ("information-rich", "self-hosting"), so a title never
// breaks as "information-" / "rich?". Swaps the hyphen between two letters for a non-breaking one
// (U+2011), which Archivo draws the same. Only for display: the data keeps the plain hyphen
export const keepHyphens = (title: string) => title.replace(/(\p{L})-(\p{L})/gu, "$1‑$2");
