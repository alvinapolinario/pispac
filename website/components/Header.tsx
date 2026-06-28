"use client";

import Link from "next/link";
import { BookOpen, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_NAME } from "@/lib/navigation";
import type { SearchEntry } from "@/lib/types";
import { SearchDialog } from "./Search";
import { ThemeToggle } from "./ThemeToggle";

export function Header({
  searchIndex,
  compact = false,
}: {
  searchIndex: SearchEntry[];
  compact?: boolean;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 print:static print:border-0">
      <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-3 shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-slate-900 dark:text-white">{SITE_NAME}</p>
            <p className="text-xs text-slate-500">PISPAC Sultan Kudarat</p>
          </div>
        </Link>

        {!compact && (
          <div className="hidden flex-1 justify-center md:flex">
            <SearchDialog index={searchIndex} />
          </div>
        )}

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {pathname.startsWith("/docs") && (
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 lg:hidden dark:border-slate-700"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {!compact && (
        <div className="border-t border-slate-200 px-4 py-3 md:hidden dark:border-slate-800">
          <SearchDialog index={searchIndex} />
        </div>
      )}

      {mobileOpen && (
        <MobileMenuOverlay onClose={() => setMobileOpen(false)} />
      )}
    </header>
  );
}

function MobileMenuOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/50"
        onClick={onClose}
        aria-label="Close menu overlay"
      />
      <div className="absolute right-0 top-0 h-full w-[min(100%,20rem)] bg-white shadow-xl dark:bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <p className="font-semibold">Menu</p>
          <button type="button" onClick={onClose} aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-4">
          <Link
            href="/"
            onClick={onClose}
            className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
