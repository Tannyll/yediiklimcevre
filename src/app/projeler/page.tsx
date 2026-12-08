import { buildPageMetadata } from "@/lib/seo";
import { dynamicContentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsExplorer } from "@/components/domain/ProjectsExplorer";
import { CtaBand } from "@/components/domain/CtaBand";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Projeler ve Referanslar",
  description:
    "Enerji, sanayi, altyapı, lojistik, madencilik ve gıda sektörlerinde yürüttüğümüz çevre danışmanlığı, ÇED, izin-lisans ve karbon ayak izi çalışmaları.",
  path: "/projeler",
});

export default async function ProjectsPage() {
  const [projects, sectors] = await Promise.all([
    dynamicContentRepository.getProjects(),
    dynamicContentRepository.getProjectSectors(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Projeler & Referanslar"
        title="Sektör bazlı tamamlanmış çevre mühendisliği çalışmaları."
        description="Gizlilik sözleşmeleri gereği kurum ünvanları anonimleştirilerek; lokasyon, sektör, mevzuat kapsamı ve teknik çıktılar ekseninde özetlenen örnek proje seçkimiz."
        breadcrumbs={[{ label: "Projeler" }]}
      />

      <Section tone="alabaster" spacing="lg" bordered={false}>
        <Container>
          <ProjectsExplorer projects={projects} sectors={sectors} />
        </Container>
      </Section>

      <CtaBand
        title="Sektörünüze özel referans listemizi paylaşalım."
        description="Yatırım veya tesis türünüze benzer izin, ÇED ve sürekli danışmanlık deneyimlerimizi teknik toplantıda detaylı olarak aktarabiliriz."
      />
    </>
  );
}
