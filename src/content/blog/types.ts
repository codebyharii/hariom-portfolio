export type BlogBlock =
  | { type: "text"; html: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "steps"; items: readonly (readonly [title: string, text: string])[] }
  | { type: "code"; code: string; source?: string }
  | { type: "table"; head: readonly string[]; rows: readonly (readonly string[])[]; caption?: string }
  | { type: "note"; html: string };

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tag: string;
  blocks: readonly BlogBlock[];
}
