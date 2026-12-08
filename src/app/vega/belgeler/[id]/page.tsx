import { notFound } from "next/navigation";
import { requireAdminSession } from "@/lib/auth/session";
import { certificationRepository } from "@/lib/repositories/certification-repository";
import { Container } from "@/components/ui/Container";
import { CertificationEditorForm } from "@/components/admin/CertificationEditorForm";

export const dynamic = "force-dynamic";

interface EditCertificationPageProps {
  readonly params: Promise<{ id: string }>;
}

export default async function EditCertificationPage({ params }: EditCertificationPageProps) {
  await requireAdminSession();
  const { id } = await params;

  const certification = await certificationRepository.getById(id);
  if (!certification) notFound();

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-5 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Yetki Belgesi Düzenle
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">{certification.title}</h1>
        </div>

        <CertificationEditorForm certification={certification} />
      </Container>
    </section>
  );
}
