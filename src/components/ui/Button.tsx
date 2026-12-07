import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline-dark" | "gold" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const BASE_STYLES =
  "inline-flex items-center justify-center gap-2.5 font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 rounded-xs cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-forest-900 text-alabaster hover:bg-forest-800 border border-forest-900",
  secondary:
    "bg-paper text-forest-900 hover:bg-sage-50 border border-forest-900/20",
  "outline-dark":
    "bg-transparent text-alabaster hover:bg-white/10 border border-white/25",
  gold:
    "bg-gold-400 text-forest-950 hover:bg-gold-300 border border-gold-400 font-semibold",
  ghost:
    "bg-transparent text-forest-900 hover:text-leaf-600 px-0",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "text-[13px] px-4 py-2",
  md: "text-sm px-5 py-2.5",
  lg: "text-[15px] px-6 py-3.5",
};

interface SharedStyleProps {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  className?: string;
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    SharedStyleProps {}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        BASE_STYLES,
        VARIANT_STYLES[variant],
        variant === "ghost" ? "text-sm py-1" : SIZE_STYLES[size],
        className
      )}
      {...props}
    />
  );
}

interface ActionLinkProps extends SharedStyleProps {
  readonly href: string;
  readonly children: ReactNode;
}

export function ActionLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        BASE_STYLES,
        VARIANT_STYLES[variant],
        variant === "ghost" ? "text-sm py-1" : SIZE_STYLES[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
