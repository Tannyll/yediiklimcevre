import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TagTone = "neutral" | "leaf" | "gold" | "dark";

const TONE_MAP: Record<TagTone, string> = {
  neutral: "bg-sage-50 text-ink-700 border-hairline",
  leaf: "bg-sage-100 text-forest-900 border-sage-200",
  gold: "bg-gold-100 text-gold-600 border-gold-400/40",
  dark: "bg-white/10 text-gold-300 border-white/15",
};

interface TagProps {
  readonly tone?: TagTone;
  readonly className?: string;
  readonly children: ReactNode;
}

export function Tag({ tone = "neutral", className, children }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium tracking-[0.04em] border rounded-xs",
        TONE_MAP[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
