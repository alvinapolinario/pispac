export type DocCategory =
  | "Corporate Governance"
  | "Regulatory Compliance"
  | "Technical Standards"
  | "Operations"
  | "Finance"
  | "Member Services"
  | "Strategy & Reference";

export interface NavItem {
  title: string;
  slug: string;
  category: DocCategory;
  file: string;
  description: string;
  order: number;
  documentId?: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export interface DocumentMeta extends NavItem {
  content: string;
  lastUpdated: string;
  headings: TocHeading[];
}

export interface SearchEntry {
  id: string;
  title: string;
  slug: string;
  category: DocCategory;
  excerpt: string;
  anchor?: string;
  type: "document" | "heading" | "content";
}
