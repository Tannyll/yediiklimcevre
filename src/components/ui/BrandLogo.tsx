import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  readonly tone?: "dark" | "light";
  readonly size?: "sm" | "md" | "lg";
  readonly className?: string;
}

const SIZE_MAP = {
  sm: { width: 148, height: 39, heightClass: "h-9" },
  md: { width: 176, height: 47, heightClass: "h-11" },
  lg: { width: 210, height: 56, heightClass: "h-13" },
} as const;

export function BrandLogo({ tone = "dark", size = "md", className }: BrandLogoProps) {
  const dimensions = SIZE_MAP[size];
  const src = tone === "light" ? "/logo-light.png" : "/logo.png";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.brandName} — Ana Sayfa`}
      className={cn("inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-xs", className)}
    >
      <Image
        src={src}
        alt={siteConfig.brandName}
        width={dimensions.width}
        height={dimensions.height}
        priority
        className={cn("w-auto object-contain", dimensions.heightClass)}
      />
    </Link>
  );
}
