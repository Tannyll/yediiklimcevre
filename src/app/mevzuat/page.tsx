import { buildPageMetadata } from "@/lib/seo";
import { dynamicContentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArticlesExplorer } from "@/components/domain/ArticlesExplorer";
import { CtaBand } from "@/components/domain/CtaBand";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Mevzuat ve Yayınlar",
  description:
    "Çevre mevzuatı güncellemeleri, EÇBS beyan takvimleri, ÇED süreçleri, Sıfır Atık uygulamaları ve AB SKDM (CBAM) üzerine teknik incelemeler.",
  path: "/mevzuat",
});

export default async function LegislationPage() {
  const [articles, categories] = await Promise.all([
    dynamicContentRepository.getArticles(),
    dynamicContentRepository.getArticleCategories(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Mevzuat & Teknik Yayınlar"
        title="Çevre mevzuatındaki değişimleri işletmeler için özetliyoruz."
        description="Sanayi ve yatırım süreçlerini doğrudan etkileyen yönetmelik hükümleri, beyan tarihleri ve sürdürülebilirlik standartlarına ilişkin teknik değerlendirme notları."
        breadcrumbs={[{ label: "Mevzuat & Yayınlar" }]}
      />

      <Section tone="alabaster" spacing="lg" bordered={false}>
        <Container>
          <ArticlesExplorer articles={articles} categories={categories} />
        </Container>
      </Section>

      <CtaBand
        title="Mevzuat değişikliklerinin tesisinize etkisini öğrenin."
        description="Yeni yönetmelik hükümleri ve beyan takvimleri hakkında tesisinize özel değerlendirme talep edebilirsiniz."
      />
    </>
  );
}
