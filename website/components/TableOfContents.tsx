"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { TocHeading } from "@/lib/types";

export function TableOfContents({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="hidden xl:block xl:w-56 xl:shrink-0"
    >
      <div className="sticky top-28">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          On this page
        </p>
        <ul className="space-y-2 border-l border-slate-200 dark:border-slate-800">
          {headings.map((heading) => (
            <li
              key={heading.id}
              style={{ paddingLeft: `${(heading.level - 2) * 12 + 12}px` }}
            >
              <a
                href={`#${heading.id}`}
                className={cn(
                  "block border-l-2 py-1 pl-3 text-sm transition -ml-px",
                  activeId === heading.id
                    ? "border-blue-600 font-medium text-blue-700 dark:border-blue-400 dark:text-blue-400"
                    : "border-transparent text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400",
                )}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
