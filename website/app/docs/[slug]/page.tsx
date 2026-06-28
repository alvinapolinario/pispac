import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DocNavigation } from "@/components/DocNavigation";
import { DocumentRenderer } from "@/components/DocumentRenderer";
import { PdfButton, PrintButton } from "@/components/PrintButton";
import { ReadingProgress } from "@/components/ReadingProgress";
import { BackToTop } from "@/components/BackToTop";
import { TableOfContents } from "@/components/TableOfContents";
import {
  getAdjacentDocs,
  getNavItem,
} from "@/lib/navigation";
import {
  getAllDocumentSlugs,
  getDocumentBySlug,
} from "@/lib/documents";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDocumentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const nav = getNavItem(slug);
  if (!nav) return {};

  return {
    title: nav.title,
    description: nav.description,
    openGraph: {
      title: nav.title,
      description: nav.description,
    },
  };
}

export default async function DocumentPage({ params }: PageProps) {
  const { slug } = await params;
  const document = getDocumentBySlug(slug);

  if (!document) notFound();

  const { prev, next } = getAdjacentDocs(slug);

  return (
    <>
      <ReadingProgress />
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl gap-10">
          <div className="min-w-0 flex-1">
            <Breadcrumbs category={document.category} title={document.title} />

            <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 print:border-0 print:shadow-none">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      {document.category}
                    </span>
                    {document.documentId && (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {document.documentId}
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    {document.title}
                  </h1>
                  <p className="mt-3 max-w-3xl text-base text-slate-600 dark:text-slate-400">
                    {document.description}
                  </p>
                  <p className="mt-4 text-sm text-slate-500">
                    Last updated: {document.lastUpdated}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 print:hidden">
                  <PrintButton />
                  <PdfButton />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8 print:border-0 print:p-0 print:shadow-none">
              <DocumentRenderer content={document.content} />
            </div>

            <DocNavigation prev={prev} next={next} />
          </div>

          <TableOfContents headings={document.headings} />
        </div>
      </div>
      <BackToTop />
    </>
  );
}
