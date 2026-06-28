import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs({
  category,
  title,
}: {
  category: string;
  title: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
      <Link
        href="/"
        className="inline-flex items-center gap-1 hover:text-blue-700 dark:hover:text-blue-400"
      >
        <Home className="h-4 w-4" />
        Home
      </Link>
      <ChevronRight className="h-4 w-4" />
      <span>{category}</span>
      <ChevronRight className="h-4 w-4" />
      <span className="font-medium text-slate-800 dark:text-slate-200">{title}</span>
    </nav>
  );
}
