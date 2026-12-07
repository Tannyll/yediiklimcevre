import { buildPageMetadata } from "@/lib/seo";
import { contentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIndexRow } from "@/components/domain/ServiceIndexRow";
import { CtaBand } from "@/components/domain/CtaBand";

export const metadata = buildPageMetadata({
  title: "Hizmetlerimiz",
  description:
    "Çevre danışmanlık, ÇED ve PTD hazırlama, çevre izin ve lisans, atık yönetimi, sıfır atık, karbon ayak izi (SKDM) ve ölçüm koordinasyonu hizmetlerimiz.",
  path: "/hizmetlerimiz",
});

export default function ServicesPage() {
  const services = contentRepository.getServices();

  return (
    <>
      <PageHeader
        code="HZM-02 / HİZMET KATALOĞU"
        eyebrow="Hizmetlerimiz"
        title="Sanayi ve yatırımlar için uçtan uca çevre mühendisliği."
        description="2872 Sayılı Çevre Kanunu ve ilgili tüm yönetmelikler çerçevesinde, yatırım öncesi izinlerden işletme dönemi sürekli yönetime kadar uzmanlık alanlarımız."
        breadcrumbs={[{ label: "Hizmetlerimiz" }]}
      />

      <Section tone="alabaster" spacing="lg" bordered={false}>
        <Container>
          <SectionHeader
            eyebrow="7 Temel Uzmanlık Alanı"
            title="Proje ön fizibilitesinden işletme dönemi denetimlerine kadar tüm süreçler."
          />

          <div className="mt-2">
            {services.map((service) => (
              <ServiceIndexRow key={service.slug} service={service} showRegulations />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Hangi yönetmelik kapsamında olduğunuzdan emin değil misiniz?"
        description="Tesisinizin NACE kodu, kapasite raporu ve mevcut izin belgelerini paylaşın; Ek-1, Ek-2 veya muafiyet durumunuzu teknik olarak değerlendirelim."
      />
    </>
  );
}
