import { buildPageMetadata } from "@/lib/seo";
import { contentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsExplorer } from "@/components/domain/ProjectsExplorer";
import { CtaBand } from "@/components/domain/CtaBand";

export const metadata = buildPageMetadata({
  title: "Projeler ve Referanslar",
  description:
    "Enerji, sanayi, altyapı, lojistik, madencilik ve gıda sektörlerinde yürüttüğümüz çevre danışmanlığı, ÇED, izin-lisans ve karbon ayak izi çalışmaları.",
  path: "/projeler",
});

export default function ProjectsPage() {
  const projects = contentRepository.getProjects();
  const sectors = contentRepository.getProjectSectors();

  return (
    <>
      <PageHeader
        code="PRJ-03 / SAHA ÇALIŞMALARI"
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
