"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/types/domain";
import { cn } from "@/lib/cn";

interface AccordionProps {
  readonly items: readonly FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-start justify-between gap-4 py-5 text-left cursor-pointer group"
            >
              <span className="text-[15px] font-medium text-forest-900 group-hover:text-leaf-600 transition-colors">
                {item.question}
              </span>
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border rounded-xs transition-colors",
                  isOpen
                    ? "border-forest-900 bg-forest-900 text-alabaster"
                    : "border-hairline text-ink-500 group-hover:border-forest-900"
                )}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>
            {isOpen ? (
              <div className="pb-5 pr-10 text-sm leading-relaxed text-ink-700">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
