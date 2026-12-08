"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { logoutAction } from "@/lib/actions/panel-actions";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

const ADMIN_LINKS = [
  { label: "Genel Bakış", href: PANEL_PATHS.root, exact: true },
  { label: "Vitrin", href: PANEL_PATHS.heroSlides, exact: false },
  { label: "Projeler", href: PANEL_PATHS.projects, exact: false },
  { label: "Mevzuat", href: PANEL_PATHS.articles, exact: false },
  { label: "Belgeler", href: PANEL_PATHS.certifications, exact: false },
  { label: "Talepler", href: PANEL_PATHS.requests, exact: false, showBadge: true },
  { label: "Ayarlar", href: PANEL_PATHS.settings, exact: false },
] as const;

interface AdminNavProps {
  readonly adminEmail: string;
  readonly newRequestsCount: number;
}

export function AdminNav({ adminEmail, newRequestsCount }: AdminNavProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-forest-950 text-alabaster border-b border-white/10 shadow-sm">
      {/* Unmistakable top management-mode champagne-gold bar */}
      <div className="h-[3px] w-full bg-gold-400" aria-hidden="true" />

      <Container className="flex flex-wrap items-center justify-between gap-4 py-3.5">
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href={PANEL_PATHS.root}
            className="inline-flex items-center gap-3 pr-5 border-r border-white/15 shrink-0"
          >
            <Image
              src="/logo-light.png"
              alt="Yedi İklim Çevre Danışmanlık"
              width={132}
              height={35}
              priority
              className="h-8 w-auto object-contain"
            />
            <span className="tabular-meta px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] bg-gold-400 text-forest-950 rounded-xs">
              VEGA PANEL
            </span>
          </Link>

          <nav aria-label="Yönetim paneli menüsü" className="flex flex-wrap items-center gap-1">
            {ADMIN_LINKS.map((item) => {
              const active = item.exact
                ? pathname === item.href || pathname === `${item.href}/`
                : pathname.startsWith(item.href);
              const showBadge = "showBadge" in item && item.showBadge && newRequestsCount > 0;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xs transition-colors",
                    active
                      ? "bg-gold-400/20 text-gold-300 border border-gold-400/40"
                      : "text-sage-200/80 hover:text-alabaster hover:bg-white/8 border border-transparent"
                  )}
                >
                  <span>{item.label}</span>
                  {showBadge ? (
                    <span className="tabular-meta px-1.5 py-0.5 text-[10px] font-semibold bg-gold-400 text-forest-950 rounded-xs leading-none">
                      {newRequestsCount}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3.5 text-xs">
          <span className="hidden xl:inline text-sage-200/70 tabular-meta">{adminEmail}</span>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-sage-100 hover:text-gold-300 transition-colors"
          >
            <span>Canlı Site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-xs font-medium text-alabaster hover:bg-white/10 transition-colors rounded-xs cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
              <span>Çıkış</span>
            </button>
          </form>
        </div>
      </Container>
    </header>
  );
}
