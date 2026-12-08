import Link from "next/link";
import { Pencil, Plus, Star } from "lucide-react";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { requireAdminSession } from "@/lib/auth/session";
import { dynamicContentRepository } from "@/lib/repositories/content-repository";
import { deleteProjectAction } from "@/lib/actions/panel-actions";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  await requireAdminSession();
  const projects = await dynamicContentRepository.getProjects({ includeDrafts: true });

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
              Projeler Yönetimi
            </p>
            <h1 className="font-editorial text-3xl text-forest-900">
              Tamamlanan Projeler ({projects.length})
            </h1>
          </div>

          <ActionLink href={PANEL_PATHS.newProject} variant="primary" size="sm">
            <Plus className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>Yeni Proje Ekle</span>
          </ActionLink>
        </div>

        <div className="bg-paper border border-hairline rounded-xs divide-y divide-hairline">
          {projects.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-500">
              Henüz kayıtlı proje bulunmuyor.
            </div>
          ) : (
            projects.map((project) => {
              const handleDelete = deleteProjectAction.bind(null, project.id);
              return (
                <div
                  key={project.id}
                  className="p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag tone={project.published === false ? "neutral" : "leaf"}>
                        {project.published === false ? "Taslak" : "Yayında"}
                      </Tag>
                      <Tag tone="neutral">{project.sector}</Tag>
                      <span className="text-xs text-ink-500">
                        {project.location} · {project.year}
                      </span>
                      {project.featured ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-600">
                          <Star className="h-3 w-3 fill-gold-400 text-gold-500" aria-hidden="true" />
                          Ana Sayfada Öne Çıkan
                        </span>
                      ) : null}
                    </div>
                    <h2 className="text-base font-semibold text-forest-900 leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-xs text-ink-500 line-clamp-1">{project.scopeSummary}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={PANEL_PATHS.editProject(project.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-forest-900 border border-hairline bg-paper hover:border-forest-900 transition-colors rounded-xs"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Düzenle</span>
                    </Link>
                    <DeleteConfirmButton itemLabel={project.title} onConfirm={handleDelete} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Container>
    </section>
  );
}
