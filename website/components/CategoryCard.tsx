import Link from "next/link";
import { ArrowRight, FolderOpen } from "lucide-react";
import type { DocCategory, NavItem } from "@/lib/types";

export function CategoryCard({
  category,
  description,
  items,
}: {
  category: DocCategory;
  description: string;
  items: NavItem[];
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-blue-600 p-2 text-white">
          <FolderOpen className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            {category}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
      </div>
      <ul className="space-y-2">
        {items.slice(0, 5).map((item) => (
          <li key={item.slug}>
            <Link
              href={`/docs/${item.slug}`}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-blue-950/40 dark:hover:text-blue-400"
            >
              <span>{item.title}</span>
              <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
      {items.length > 5 && (
        <p className="mt-3 text-xs text-slate-500">+ {items.length - 5} more documents</p>
      )}
    </div>
  );
}
