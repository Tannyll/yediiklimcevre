import { notFound } from "next/navigation";
import { requireAdminSession } from "@/lib/auth/session";
import {
  contentRepository,
  dynamicContentRepository,
} from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { ProjectEditorForm } from "@/components/admin/ProjectEditorForm";

export const dynamic = "force-dynamic";

interface EditProjectPageProps {
  readonly params: Promise<{ id: string }>;
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  await requireAdminSession();
  const { id } = await params;

  const project = await dynamicContentRepository.getProjectById(id);
  if (!project) notFound();

  const services = contentRepository.getServices();

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-5 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Proje Düzenle
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">{project.title}</h1>
        </div>

        <ProjectEditorForm project={project} services={services} />
      </Container>
    </section>
  );
}
