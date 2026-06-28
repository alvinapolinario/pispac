import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { NavItem } from "@/lib/types";

export function DocumentCard({ item }: { item: NavItem }) {
  return (
    <Link
      href={`/docs/${item.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          <FileText className="h-5 w-5" />
        </div>
        {item.documentId && (
          <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {item.documentId}
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {item.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-blue-400">
        Read document
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
