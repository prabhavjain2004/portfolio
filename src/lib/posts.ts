import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Posts are Markdown files in content/under-the-hood. The file name becomes the URL.
const dir = path.join(process.cwd(), "content/under-the-hood");

export interface Post {
  slug: string;
  title: string;
  date: string;
  summary: string;
  minutes: number;
  html: string;
}

function parse(file: string): Post & { draft: boolean } {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`content/under-the-hood/${file}: missing --- front matter block`);

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  for (const key of ["title", "date", "summary"]) {
    if (!meta[key]) throw new Error(`content/under-the-hood/${file}: missing "${key}"`);
  }

  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    date: meta.date,
    summary: meta.summary,
    draft: meta.draft === "true",
    minutes: Math.max(1, Math.round(match[2].split(/\s+/).length / 220)),
    html: marked.parse(match[2], { async: false }),
  };
}

// Files starting with "_" are ignored. Drafts show in `next dev` only. Newest first.
export function getPosts(): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(parse)
    .filter((p) => !p.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
