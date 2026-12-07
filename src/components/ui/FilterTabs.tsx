"use client";

import { cn } from "@/lib/cn";

export interface FilterOption<T extends string> {
  readonly value: T;
  readonly label: string;
  readonly count?: number;
}

interface FilterTabsProps<T extends string> {
  readonly options: readonly FilterOption<T>[];
  readonly activeValue: T;
  readonly onChange: (value: T) => void;
  readonly ariaLabel: string;
}

export function FilterTabs<T extends string>({
  options,
  activeValue,
  onChange,
  ariaLabel,
}: FilterTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((option) => {
        const isActive = option.value === activeValue;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex items-center gap-2 px-3.5 py-2 text-[13px] font-medium border rounded-xs transition-colors cursor-pointer",
              isActive
                ? "bg-forest-900 text-alabaster border-forest-900"
                : "bg-paper text-ink-700 border-hairline hover:border-forest-900/40 hover:text-forest-900"
            )}
          >
            <span>{option.label}</span>
            {typeof option.count === "number" ? (
              <span
                className={cn(
                  "tabular-meta text-[11px]",
                  isActive ? "text-gold-300" : "text-ink-500"
                )}
              >
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
