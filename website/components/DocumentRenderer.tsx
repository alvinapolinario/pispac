"use client";

import { Link2 } from "lucide-react";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { slugify } from "@/lib/utils";
import { Callout, detectCalloutVariant } from "./Callout";

function extractText(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const element = node as { props?: { children?: ReactNode } };
    return extractText(element.props?.children ?? "");
  }
  return "";
}

function CopyLinkButton({ id }: { id: string }) {
  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    await navigator.clipboard.writeText(url);
  };

  return (
    <button
      type="button"
      onClick={copyLink}
      className="ml-2 inline-flex opacity-0 transition group-hover:opacity-100 focus:opacity-100"
      aria-label="Copy link to section"
    >
      <Link2 className="h-4 w-4 text-slate-400 hover:text-blue-600" />
    </button>
  );
}

function Heading({
  level,
  children,
}: {
  level: 2 | 3 | 4;
  children: ReactNode;
}) {
  const text = extractText(children).replace(/\*\*/g, "");
  const id = slugify(text);
  const Tag = `h${level}` as "h2" | "h3" | "h4";

  const className =
    level === 2
      ? "group scroll-mt-28 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
      : level === 3
        ? "group scroll-mt-28 text-xl font-semibold text-slate-900 dark:text-white"
        : "group scroll-mt-28 text-lg font-semibold text-slate-800 dark:text-slate-100";

  return (
    <Tag id={id} className={className}>
      <a
        href={`#${id}`}
        className="inline-flex items-center no-underline hover:text-blue-700 dark:hover:text-blue-400"
      >
        {children}
        <CopyLinkButton id={id} />
      </a>
    </Tag>
  );
}

function createComponents() {
  return {
    h1: () => null,
    h2: ({ children }: { children?: ReactNode }) => (
      <Heading level={2}>{children}</Heading>
    ),
    h3: ({ children }: { children?: ReactNode }) => (
      <Heading level={3}>{children}</Heading>
    ),
    h4: ({ children }: { children?: ReactNode }) => (
      <Heading level={4}>{children}</Heading>
    ),
    table: ({ children }: { children?: ReactNode }) => (
      <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }: { children?: ReactNode }) => (
      <thead className="bg-slate-50 dark:bg-slate-900/60">{children}</thead>
    ),
    th: ({ children }: { children?: ReactNode }) => (
      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
        {children}
      </th>
    ),
    td: ({ children }: { children?: ReactNode }) => (
      <td className="px-4 py-3 align-top text-slate-700 dark:text-slate-300">
        {children}
      </td>
    ),
    tr: ({ children }: { children?: ReactNode }) => (
      <tr className="border-b border-slate-100 last:border-0 dark:border-slate-800/80">
        {children}
      </tr>
    ),
    blockquote: ({ children }: { children?: ReactNode }) => {
      const text = extractText(children);
      const variant = detectCalloutVariant(text);
      if (variant) {
        return <Callout variant={variant}>{children}</Callout>;
      }
      return (
        <blockquote className="my-6 border-l-4 border-blue-500 bg-slate-50 px-4 py-3 italic text-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
          {children}
        </blockquote>
      );
    },
    pre: ({ children }: { children?: ReactNode }) => (
      <pre className="my-6 overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 text-sm text-slate-100 dark:border-slate-800">
        {children}
      </pre>
    ),
    code: ({
      className,
      children,
    }: {
      className?: string;
      children?: ReactNode;
    }) => {
      const isInline = !className;
      return isInline ? (
        <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-blue-800 dark:bg-slate-800 dark:text-blue-300">
          {children}
        </code>
      ) : (
        <code className={className}>{children}</code>
      );
    },
    ul: ({ children }: { children?: ReactNode }) => (
      <ul className="my-4 list-disc space-y-2 pl-6">{children}</ul>
    ),
    ol: ({ children }: { children?: ReactNode }) => (
      <ol className="my-4 list-decimal space-y-2 pl-6">{children}</ol>
    ),
    li: ({ children }: { children?: ReactNode }) => (
      <li className="leading-7 text-slate-700 dark:text-slate-300">{children}</li>
    ),
    p: ({ children }: { children?: ReactNode }) => (
      <p className="my-4 leading-7 text-slate-700 dark:text-slate-300">{children}</p>
    ),
    hr: () => <hr className="my-10 border-slate-200 dark:border-slate-800" />,
    a: ({ href, children }: { href?: string; children?: ReactNode }) => (
      <a
        href={href}
        className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900 dark:text-blue-400 dark:decoration-blue-700"
      >
        {children}
      </a>
    ),
    input: ({ type, checked }: { type?: string; checked?: boolean }) =>
      type === "checkbox" ? (
        <input
          type="checkbox"
          checked={checked}
          readOnly
          className="mr-2 accent-blue-600"
        />
      ) : null,
  };
}

export function DocumentRenderer({ content }: { content: string }) {
  const stripped = content.replace(/^#\s+.+\n/m, "");

  return (
    <article className="prose-pispac max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={createComponents()}
      >
        {stripped}
      </ReactMarkdown>
    </article>
  );
}
