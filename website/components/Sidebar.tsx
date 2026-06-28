"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CATEGORY_ORDER,
  getNavByCategory,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-react";

export function Sidebar({
  mobileOpen,
  onMobileClose,
}: {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}) {
  const pathname = usePathname();
  const grouped = getNavByCategory();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggleCategory = (category: string) => {
    setCollapsed((current) => ({
      ...current,
      [category]: !current[category],
    }));
  };

  const navContent = (
    <nav className="space-y-6">
      {CATEGORY_ORDER.map((category) => {
        const items = grouped[category];
        const isCollapsed = collapsed[category] ?? false;
        return (
          <div key={category}>
            <button
              type="button"
              onClick={() => toggleCategory(category)}
              className="mb-2 flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              {category}
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {!isCollapsed && (
              <ul className="space-y-1">
                {items.map((item) => {
                  const href = `/docs/${item.slug}`;
                  const active = pathname === href;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={href}
                        onClick={onMobileClose}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-sm transition",
                          active
                            ? "bg-blue-600 font-medium text-white"
                            : "text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-blue-950/40 dark:hover:text-blue-400",
                        )}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-slate-50/80 lg:block dark:border-slate-800 dark:bg-slate-950/50 print:hidden">
        <div className="sticky top-[4.5rem] h-[calc(100vh-4.5rem)] overflow-y-auto px-4 py-6">
          {navContent}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-[75] lg:hidden print:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/50"
            onClick={onMobileClose}
            aria-label="Close sidebar"
          />
          <aside className="absolute left-0 top-0 h-full w-[min(100%,20rem)] overflow-y-auto border-r border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-semibold">Documentation</p>
              <button type="button" onClick={onMobileClose} aria-label="Close">
                ✕
              </button>
            </div>
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
