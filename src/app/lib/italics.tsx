// Text with *asterisks* around words that should be italic, such as a book's title, as in the
// project data, and links written [like this](https://example.com). Splitting on the link pattern
// alternates plain runs, labels, and addresses; each plain run is then split for italics, where the
// odd pieces are italic
const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/;
const LINK_CLASS = "underline decoration-1 underline-offset-4 hover:text-quiet-link hover:decoration-2";

function italics(text: string, key: string) {
  return text.split(/\*([^*]+)\*/).map((piece, i) => (i % 2 ? <em key={`${key}-${i}`}>{piece}</em> : piece));
}

export function withItalics(text: string) {
  const parts = text.split(new RegExp(LINK_PATTERN.source, "g"));
  const out = [];
  for (let i = 0; i < parts.length; i += 3) {
    out.push(...italics(parts[i], `t${i}`));
    if (i + 2 < parts.length) {
      out.push(<a key={`a${i}`} href={parts[i + 2]} className={LINK_CLASS}>{italics(parts[i + 1], `l${i}`)}</a>);
    }
  }
  return out;
}

// The same text with the asterisks dropped and links reduced to their labels, for places that can't
// show either, like a page description
export function plain(text: string) {
  return text.replace(new RegExp(LINK_PATTERN.source, "g"), "$1").replace(/\*([^*]+)\*/g, "$1");
}
