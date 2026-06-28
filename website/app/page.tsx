import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  Shield,
  Users,
} from "lucide-react";
import { CategoryCard } from "@/components/CategoryCard";
import { DocumentCard } from "@/components/DocumentCard";
import { SearchDialog } from "@/components/Search";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  CATEGORY_DESCRIPTIONS,
  CATEGORY_ORDER,
  NAVIGATION,
  SITE_DESCRIPTION,
  SITE_NAME,
  getNavByCategory,
} from "@/lib/navigation";
import { buildSearchIndex } from "@/lib/documents";

export default function HomePage() {
  const grouped = getNavByCategory();
  const searchIndex = buildSearchIndex();
  const featured = NAVIGATION.filter((item) =>
    [
      "executive-summary",
      "constitution-and-by-laws",
      "dtip-compliance-manual",
      "quality-assurance-manual",
      "framework-index",
    ].includes(item.slug),
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-3 shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{SITE_NAME}</p>
              <p className="text-xs text-slate-500">PISPAC Sultan Kudarat</p>
            </div>
          </Link>
          <div className="hidden flex-1 justify-center md:flex">
            <SearchDialog index={searchIndex} />
          </div>
          <ThemeToggle />
        </div>
      </header>

      <section className="border-b border-slate-200 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm backdrop-blur">
                <BookOpen className="h-4 w-4" />
                Official Operational Framework
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {SITE_NAME}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-50">
                {SITE_DESCRIPTION}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/docs/executive-summary"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                  Start Reading
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/docs/framework-index"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Document Index
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-100">
                Quick Stats
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <StatCard icon={<FileCheck2 />} label="Documents" value="33" />
                <StatCard icon={<Users />} label="Categories" value="7" />
                <StatCard icon={<Shield />} label="Compliance" value="Core" />
                <StatCard icon={<BookOpen />} label="Plan Period" value="2026–30" />
              </div>
            </div>
          </div>

          <div className="mt-10 max-w-2xl">
            <SearchDialog index={searchIndex} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Featured Documents
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Start with the most important governance and compliance materials.
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((item) => (
            <DocumentCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Browse by Category
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Professional documentation grouped for governance, compliance, operations, and member services.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {CATEGORY_ORDER.map((category) => (
              <CategoryCard
                key={category}
                category={category}
                description={CATEGORY_DESCRIPTIONS[category]}
                items={grouped[category]}
              />
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
          <p>
            Provincial Internet Service Providers Alliance Corporation of Sultan Kudarat
          </p>
          <p>{NAVIGATION.length} framework documents · Draft for Review</p>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white/10 p-4">
      <div className="mb-2 text-blue-100">{icon}</div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-blue-100">{label}</p>
    </div>
  );
}
