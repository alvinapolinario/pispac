"use client";

import { Menu } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import type { SearchEntry } from "@/lib/types";

export function DocsShell({
  children,
  searchIndex,
}: {
  children: ReactNode;
  searchIndex: SearchEntry[];
}) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header searchIndex={searchIndex} />
      <div className="mx-auto flex max-w-[1600px]">
        <div className="fixed bottom-6 left-6 z-40 lg:hidden print:hidden">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-lg"
          >
            <Menu className="h-4 w-4" />
            Browse
          </button>
        </div>
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
        />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
