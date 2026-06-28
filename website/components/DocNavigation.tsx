import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { NavItem } from "@/lib/types";

export function DocNavigation({
  prev,
  next,
}: {
  prev: NavItem | null;
  next: NavItem | null;
}) {
  return (
    <div className="mt-12 grid gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2 print:hidden">
      {prev ? (
        <Link
          href={`/docs/${prev.slug}`}
          className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/50 dark:border-slate-800 dark:hover:border-blue-900 dark:hover:bg-blue-950/20"
        >
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <ChevronLeft className="h-4 w-4" /> Previous
          </span>
          <p className="mt-2 font-medium text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
            {prev.title}
          </p>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/docs/${next.slug}`}
          className="group rounded-xl border border-slate-200 p-4 text-right transition hover:border-blue-200 hover:bg-blue-50/50 dark:border-slate-800 dark:hover:border-blue-900 dark:hover:bg-blue-950/20 sm:col-start-2"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Next <ChevronRight className="h-4 w-4" />
          </span>
          <p className="mt-2 font-medium text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
            {next.title}
          </p>
        </Link>
      ) : null}
    </div>
  );
}
