import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

interface PageHeaderProps {
  readonly code?: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly breadcrumbs: readonly BreadcrumbItem[];
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <header className="bg-paper border-b border-hairline pt-10 pb-14 md:pt-14 md:pb-18">
      <Container>
        <nav
          aria-label="Sayfa konumu"
          className="flex items-center gap-1.5 text-xs text-ink-500 mb-10"
        >
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Ana Sayfa
          </Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-ink-500/60" aria-hidden="true" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-forest-900 transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-forest-900 font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
              {eyebrow}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl leading-[1.08] text-forest-900">
              {title}
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-gold-400">
            <p className="text-[15px] leading-relaxed text-ink-700">{description}</p>
          </div>
        </div>
      </Container>
    </header>
  );
}
