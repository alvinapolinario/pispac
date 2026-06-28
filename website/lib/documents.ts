import fs from "fs";
import path from "path";
import { NAVIGATION, getNavItem } from "./navigation";
import type { DocumentMeta, SearchEntry, TocHeading } from "./types";
import { slugify } from "./utils";

const CONTENT_DIR = path.join(process.cwd(), "content");

function parseLastUpdated(content: string, filePath: string): string {
  const revisionMatch = content.match(
    /\|\s*1\.0\s*\|\s*([^|]+)\s*\|/i,
  );
  if (revisionMatch?.[1]?.trim() && !revisionMatch[1].includes("[Date]")) {
    return revisionMatch[1].trim();
  }

  const effectiveMatch = content.match(
    /\|\s*Effective Date\s*\|\s*([^|]+)\s*\|/i,
  );
  if (
    effectiveMatch?.[1]?.trim() &&
    !effectiveMatch[1].includes("[") &&
    !effectiveMatch[1].includes("Determined")
  ) {
    return effectiveMatch[1].trim();
  }

  try {
    const stat = fs.statSync(filePath);
    return stat.mtime.toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "June 2026";
  }
}

export function extractHeadings(content: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = content.split("\n");
  const slugCounts = new Map<string, number>();

  for (const line of lines) {
    const match = line.match(/^(#{2,4})\s+(.+)$/);
    if (!match) continue;

    const level = match[1].length;
    const text = match[2].replace(/\*\*/g, "").trim();
    let id = slugify(text);

    const count = slugCounts.get(id) ?? 0;
    if (count > 0) id = `${id}-${count}`;
    slugCounts.set(slugify(text), count + 1);

    headings.push({ id, text, level });
  }

  return headings;
}

export function getDocumentBySlug(slug: string): DocumentMeta | null {
  const nav = getNavItem(slug);
  if (!nav) return null;

  const filePath = path.join(CONTENT_DIR, nav.file);
  if (!fs.existsSync(filePath)) return null;

  const content = fs.readFileSync(filePath, "utf-8");
  const headings = extractHeadings(content);
  const lastUpdated = parseLastUpdated(content, filePath);

  return {
    ...nav,
    content,
    lastUpdated,
    headings,
  };
}

export function getAllDocumentSlugs(): string[] {
  return NAVIGATION.map((item) => item.slug);
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const nav of NAVIGATION) {
    const filePath = path.join(CONTENT_DIR, nav.file);
    if (!fs.existsSync(filePath)) continue;

    const content = fs.readFileSync(filePath, "utf-8");
    const plain = content
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[#>*|`_-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    entries.push({
      id: `${nav.slug}-doc`,
      title: nav.title,
      slug: nav.slug,
      category: nav.category,
      excerpt: nav.description,
      type: "document",
    });

    for (const heading of extractHeadings(content)) {
      entries.push({
        id: `${nav.slug}-${heading.id}`,
        title: heading.text,
        slug: nav.slug,
        category: nav.category,
        excerpt: nav.description,
        anchor: heading.id,
        type: "heading",
      });
    }

    const chunks = plain.match(/.{1,180}(?:\s|$)/g) ?? [];
    chunks.slice(0, 40).forEach((chunk, index) => {
      entries.push({
        id: `${nav.slug}-chunk-${index}`,
        title: nav.title,
        slug: nav.slug,
        category: nav.category,
        excerpt: chunk.trim(),
        type: "content",
      });
    });
  }

  return entries;
}
