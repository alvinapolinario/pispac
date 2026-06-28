import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

type CalloutVariant = "info" | "warning" | "policy" | "danger";

const styles: Record<
  CalloutVariant,
  { container: string; icon: ReactNode; label: string }
> = {
  info: {
    container:
      "border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100",
    icon: <Info className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />,
    label: "Notice",
  },
  warning: {
    container:
      "border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100",
    icon: (
      <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
    ),
    label: "Validation Notice",
  },
  policy: {
    container:
      "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100",
    icon: (
      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
    ),
    label: "Corporate Policy",
  },
  danger: {
    container:
      "border-red-200 bg-red-50 text-red-950 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100",
    icon: (
      <ShieldAlert className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
    ),
    label: "Important",
  },
};

export function Callout({
  variant,
  children,
}: {
  variant: CalloutVariant;
  children: ReactNode;
}) {
  const style = styles[variant];
  return (
    <div
      className={cn(
        "my-6 flex gap-3 rounded-xl border px-4 py-4 not-prose",
        style.container,
      )}
    >
      {style.icon}
      <div className="min-w-0 text-sm leading-6 [&>p]:m-0">{children}</div>
    </div>
  );
}

export function detectCalloutVariant(text: string): CalloutVariant | null {
  if (/validation notice/i.test(text)) return "warning";
  if (/corporate policy|legal requirement/i.test(text)) return "policy";
  if (/business recommendation/i.test(text)) return "info";
  if (/critical|must not|prohibited/i.test(text)) return "danger";
  return null;
}
