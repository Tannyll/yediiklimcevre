"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 w-full bg-paper/95 backdrop-blur-md border-b border-hairline">
      <Container className="flex h-20 items-center justify-between gap-8">
        <BrandLogo tone="dark" size="md" />

        <nav aria-label="Ana menü" className="hidden lg:flex items-center gap-8">
          {siteConfig.navigation.map((item) => {
            const active = isActivePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1.5 text-[14px] transition-colors",
                  active
                    ? "text-forest-900 font-semibold"
                    : "text-ink-700 font-medium hover:text-forest-900"
                )}
              >
                {item.label}
                {active ? (
                  <span
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-gold-400"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href="/iletisim"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-forest-900 border border-forest-900/25 px-4 py-2.5 hover:bg-forest-900 hover:text-alabaster transition-colors rounded-xs"
          >
            <span>Bize Ulaşın</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex lg:hidden h-10 w-10 items-center justify-center border border-hairline text-forest-900 rounded-xs cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {mobileMenuOpen ? (
        <div className="lg:hidden border-t border-hairline bg-paper">
          <Container className="py-5 space-y-1">
            {siteConfig.navigation.map((item) => {
              const active = isActivePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between py-3 text-[15px] border-b border-hairline/70 last:border-b-0",
                    active ? "text-forest-900 font-semibold" : "text-ink-700 font-medium"
                  )}
                >
                  <span>{item.label}</span>
                  {active ? <span className="h-1.5 w-5 bg-gold-400" aria-hidden="true" /> : null}
                </Link>
              );
            })}

            <div className="pt-4">
              <Link
                href="/iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-forest-900 text-alabaster py-3 text-sm font-medium rounded-xs"
              >
                <span>Bize Ulaşın</span>
                <ArrowUpRight className="h-4 w-4 text-gold-300" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
