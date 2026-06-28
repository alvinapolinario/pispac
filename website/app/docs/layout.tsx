import { DocsShell } from "@/components/DocsShell";
import { buildSearchIndex } from "@/lib/documents";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchIndex = buildSearchIndex();

  return <DocsShell searchIndex={searchIndex}>{children}</DocsShell>;
}
