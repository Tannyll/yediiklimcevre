"use client";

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
    <div className="bg-forest-950 text-alabaster border-b border-white/10">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-3.5">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2.5 pr-4 border-r border-white/15">
            <span className="h-2 w-2 rounded-full bg-gold-400" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              İçerik Yönetimi
            </span>
          </div>

          <nav aria-label="Yönetim paneli menüsü" className="flex flex-wrap items-center gap-1.5">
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
                      ? "bg-white/12 text-alabaster"
                      : "text-sage-200/80 hover:text-alabaster hover:bg-white/5"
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

        <div className="flex items-center gap-4 text-xs">
          <span className="hidden lg:inline text-sage-200/75 tabular-meta">{adminEmail}</span>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-sage-100 hover:text-gold-300 transition-colors"
          >
            <span>Siteyi Gör</span>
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
    </div>
  );
}
