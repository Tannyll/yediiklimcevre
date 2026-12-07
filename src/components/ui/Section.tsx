import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionTone = "alabaster" | "paper" | "sage" | "forest";

interface SectionProps {
  readonly id?: string;
  readonly tone?: SectionTone;
  readonly spacing?: "sm" | "md" | "lg";
  readonly bordered?: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}

const TONE_STYLES: Record<SectionTone, string> = {
  alabaster: "bg-alabaster text-ink-900",
  paper: "bg-paper text-ink-900",
  sage: "bg-sage-50 text-ink-900",
  forest: "bg-forest-950 text-alabaster",
};

const SPACING_STYLES = {
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-20 md:py-28",
} as const;

export function Section({
  id,
  tone = "alabaster",
  spacing = "md",
  bordered = true,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        TONE_STYLES[tone],
        SPACING_STYLES[spacing],
        bordered && (tone === "forest" ? "border-t border-white/10" : "border-t border-hairline"),
        className
      )}
    >
      {children}
    </section>
  );
}
