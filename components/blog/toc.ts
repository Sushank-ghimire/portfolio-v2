import GithubSlugger from "github-slugger";

export interface TocItem {
  id: string;
  title: string;
  level: 2 | 3;
}

const HEADING = /^(#{2,3})\s+(.+?)\s*#*\s*$/;
const FENCE = /^\s*(`{3,}|~{3,})/;

/** Strips inline markdown so the title matches the rendered heading text. */
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links
    .replace(/`([^`]+)`/g, "$1") // inline code
    .replace(/(\*\*|__)(.*?)\1/g, "$2") // bold
    .replace(/(\*|_)(.*?)\1/g, "$2") // italic
    .replace(/~~(.*?)~~/g, "$1") // strikethrough
    .replace(/<[^>]+>/g, "") // inline html
    .trim();
}

export function getTableOfContents(content: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];

  let fence: string | null = null;

  for (const line of content.split(/\r?\n/)) {
    const fenceMatch = line.match(FENCE);

    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (fence === null) fence = marker;
      else if (fence === marker) fence = null;
      continue;
    }

    if (fence !== null) continue;

    const match = line.match(HEADING);
    if (!match) continue;

    const title = stripInlineMarkdown(match[2]);
    if (!title) continue;

    items.push({
      id: slugger.slug(title),
      title,
      level: match[1].length as 2 | 3,
    });
  }

  return items;
}
