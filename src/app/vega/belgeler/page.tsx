import Link from "next/link";
import { FileText, Pencil, Plus } from "lucide-react";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { requireAdminSession } from "@/lib/auth/session";
import { certificationRepository } from "@/lib/repositories/certification-repository";
import { deleteCertificationAction } from "@/lib/actions/panel-actions";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";

export const dynamic = "force-dynamic";

export default async function AdminCertificationsPage() {
  await requireAdminSession();
  const certifications = await certificationRepository.list({ bypassCache: true });

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
              Yetki ve Akreditasyonlar
            </p>
            <h1 className="font-editorial text-3xl text-forest-900">
              Yetki Belgeleri ve Standartlar ({certifications.length})
            </h1>
          </div>

          <ActionLink href={PANEL_PATHS.newCertification} variant="primary" size="sm">
            <Plus className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>Yeni Belge Ekle</span>
          </ActionLink>
        </div>

        <div className="bg-paper border border-hairline rounded-xs divide-y divide-hairline">
          {certifications.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-500">
              Henüz kayıtlı belge bulunmuyor.
            </div>
          ) : (
            certifications.map((cert) => {
              const handleDelete = deleteCertificationAction.bind(null, cert.id);
              return (
                <div
                  key={cert.id}
                  className="p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tabular-meta text-xs font-semibold text-gold-600">
                        {cert.code}
                      </span>
                      <Tag tone="leaf">{cert.category}</Tag>
                      <Tag tone={cert.status === "Aktif" ? "neutral" : "gold"}>
                        {cert.status}
                      </Tag>
                      {cert.documentUrl ? (
                        <a
                          href={cert.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold bg-gold-100 text-gold-600 border border-gold-400/50 rounded-xs hover:bg-gold-400 hover:text-forest-950 transition-colors"
                        >
                          <FileText className="h-3 w-3" aria-hidden="true" />
                          <span>PDF Ekli</span>
                        </a>
                      ) : null}
                    </div>
                    <h2 className="text-base font-semibold text-forest-900">{cert.title}</h2>
                    <p className="text-xs text-ink-500">{cert.authority}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={PANEL_PATHS.editCertification(cert.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-forest-900 border border-hairline bg-paper hover:border-forest-900 transition-colors rounded-xs"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Düzenle</span>
                    </Link>
                    <DeleteConfirmButton itemLabel={cert.title} onConfirm={handleDelete} />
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
