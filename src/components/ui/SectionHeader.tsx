import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
  readonly action?: ReactNode;
  readonly tone?: "light" | "dark";
  readonly className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between md:pb-10",
        className
      )}
    >
      <div className="max-w-2xl space-y-3">
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.14em]",
            isDark ? "text-gold-300" : "text-leaf-600"
          )}
        >
          {eyebrow}
        </p>
        <h2
          className={cn(
            "font-editorial text-3xl sm:text-4xl leading-[1.12]",
            isDark ? "text-alabaster" : "text-forest-900"
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "text-[15px] leading-relaxed max-w-xl",
              isDark ? "text-sage-200/80" : "text-ink-500"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
