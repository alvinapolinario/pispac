"use client";

import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { SearchEntry } from "@/lib/types";

export function SearchDialog({ index }: { index: SearchEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(index, {
        keys: ["title", "excerpt", "category"],
        threshold: 0.35,
        includeScore: true,
      }),
    [index],
  );

  const results = query.trim()
    ? fuse.search(query, { limit: 12 }).map((result) => result.item)
    : [];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full max-w-md items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-500 transition hover:border-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-800"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left">Search documentation...</span>
        <kbd className="hidden rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 sm:inline dark:border-slate-700">
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-900/50 p-4 pt-[10vh] backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-800">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search titles, headings, and content..."
                className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {!query.trim() && (
                <p className="px-3 py-6 text-center text-sm text-slate-500">
                  Type to search across all PISPAC framework documents.
                </p>
              )}
              {query.trim() && results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-slate-500">
                  No results found for &ldquo;{query}&rdquo;.
                </p>
              )}
              {results.map((result) => (
                <Link
                  key={result.id}
                  href={
                    result.anchor
                      ? `/docs/${result.slug}#${result.anchor}`
                      : `/docs/${result.slug}`
                  }
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-blue-50 dark:hover:bg-blue-950/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-slate-900 dark:text-white">
                      {result.title}
                    </p>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {result.category}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                    {result.excerpt}
                  </p>
                  {result.type === "heading" && (
                    <p className="mt-1 text-xs text-blue-700 dark:text-blue-400">
                      Section in document
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
