import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, FolderKanban, Globe, Inbox, Plus } from "lucide-react";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { requireAdminSession } from "@/lib/auth/session";
import { contactRequestRepository } from "@/lib/repositories/contact-request-repository";
import { dynamicContentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

const LIVE_PAGE_LINKS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Projeler ve Referanslar", href: "/projeler" },
  { label: "Mevzuat ve Yayınlar", href: "/mevzuat" },
  { label: "İletişim", href: "/iletisim" },
] as const;

export default async function AdminDashboardPage() {
  await requireAdminSession();

  const [projects, articles, requests] = await Promise.all([
    dynamicContentRepository.getProjects({ includeDrafts: true }),
    dynamicContentRepository.getArticles({ includeDrafts: true }),
    contactRequestRepository.list(),
  ]);

  const publishedProjectsCount = projects.filter((p) => p.published !== false).length;
  const draftProjectsCount = projects.length - publishedProjectsCount;
  const publishedArticlesCount = articles.filter((a) => a.published !== false).length;
  const draftArticlesCount = articles.length - publishedArticlesCount;
  const newRequestsCount = requests.filter((r) => r.status === "new").length;

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
              Genel Bakış
            </p>
            <h1 className="font-editorial text-3xl text-forest-900">
              Yedi İklim İçerik Yönetimi
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ActionLink href={PANEL_PATHS.newProject} variant="primary" size="sm">
              <Plus className="h-4 w-4 text-gold-300" aria-hidden="true" />
              <span>Yeni Proje</span>
            </ActionLink>
            <ActionLink href={PANEL_PATHS.newArticle} variant="secondary" size="sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Yeni Mevzuat Notu</span>
            </ActionLink>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="bg-paper border border-hairline p-6 rounded-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-ink-500">
                <span className="text-xs font-semibold uppercase tracking-[0.1em]">Talepler</span>
                <Inbox className="h-4 w-4 text-gold-600" aria-hidden="true" />
              </div>
              <p className="font-editorial text-4xl text-forest-900">{requests.length}</p>
              <p className="text-xs text-ink-500">
                {newRequestsCount > 0
                  ? `${newRequestsCount} yeni talep yanıt bekliyor.`
                  : "Bekleyen yeni talep bulunmuyor."}
              </p>
            </div>
            <Link
              href={PANEL_PATHS.requests}
              className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-forest-900 hover:text-leaf-600"
            >
              <span>Gelen Kutusunu Aç</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-paper border border-hairline p-6 rounded-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-ink-500">
                <span className="text-xs font-semibold uppercase tracking-[0.1em]">Projeler</span>
                <FolderKanban className="h-4 w-4 text-forest-900" aria-hidden="true" />
              </div>
              <p className="font-editorial text-4xl text-forest-900">{projects.length}</p>
              <p className="text-xs text-ink-500">
                {publishedProjectsCount} yayında · {draftProjectsCount} taslak
              </p>
            </div>
            <Link
              href={PANEL_PATHS.projects}
              className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-forest-900 hover:text-leaf-600"
            >
              <span>Projeleri Yönet</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-paper border border-hairline p-6 rounded-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-ink-500">
                <span className="text-xs font-semibold uppercase tracking-[0.1em]">Mevzuat</span>
                <FileText className="h-4 w-4 text-forest-900" aria-hidden="true" />
              </div>
              <p className="font-editorial text-4xl text-forest-900">{articles.length}</p>
              <p className="text-xs text-ink-500">
                {publishedArticlesCount} yayında · {draftArticlesCount} taslak
              </p>
            </div>
            <Link
              href={PANEL_PATHS.articles}
              className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-forest-900 hover:text-leaf-600"
            >
              <span>Mevzuatları Yönet</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-paper border border-hairline p-6 rounded-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-ink-500">
                <span className="text-xs font-semibold uppercase tracking-[0.1em]">
                  Canlı Sayfalar
                </span>
                <Globe className="h-4 w-4 text-leaf-600" aria-hidden="true" />
              </div>
              <ul className="divide-y divide-hairline">
                {LIVE_PAGE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      target="_blank"
                      className="flex items-center justify-between py-2 text-xs font-medium text-forest-900 hover:text-leaf-600 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="h-3 w-3 text-ink-500" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
