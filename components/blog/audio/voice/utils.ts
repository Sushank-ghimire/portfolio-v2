import { MAX_CHUNK } from "./constants";

export type Chunk = { text: string; el: HTMLElement };

/* Splits a paragraph into sentence-sized pieces */
export function splitText(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g) ?? [text];
  const parts: string[] = [];
  let current = "";

  for (const sentence of sentences) {
    if (current && (current + sentence).length > MAX_CHUNK) {
      parts.push(current.trim());
      current = sentence;
    } else {
      current += sentence;
    }
  }
  if (current.trim()) parts.push(current.trim());

  return parts.flatMap((part) =>
    part.length > MAX_CHUNK * 1.5
      ? (part.match(/.{1,200}(\s|$)/g) ?? [part]).map((p) => p.trim())
      : [part],
  );
}

/* Reads the article from the page itself, skipping code blocks and figures */
export function collectChunks(root: HTMLElement): Chunk[] {
  const chunks: Chunk[] = [];
  const blocks = root.querySelectorAll<HTMLElement>(
    "h1,h2,h3,h4,h5,h6,p,li,blockquote",
  );

  blocks.forEach((el) => {
    if (el.closest("pre,figure,nav,[aria-hidden='true']")) return;
    // li / blockquote that wrap a <p> are read through that <p>
    if (el.matches("li,blockquote") && el.querySelector("p,li,blockquote"))
      return;

    const text = (el.textContent ?? "")
      .replace(/\s+/g, " ")
      .replace(/#$/, "")
      .trim();
    if (text.length < 2) return;

    splitText(text).forEach((part) => chunks.push({ text: part, el }));
  });

  return chunks;
}
