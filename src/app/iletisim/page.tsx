import { Suspense } from "react";
import { Building2, Globe2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { contentRepository } from "@/lib/repositories/content-repository";
import { settingsRepository } from "@/lib/repositories/settings-repository";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactInfoList } from "@/components/ui/ContactInfoList";
import { ContactForm } from "@/components/domain/ContactForm";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "İletişim",
  description:
    "Yedi İklim Çevre Danışmanlık İstanbul merkez ofis iletişim bilgileri, çalışma saatleri ve teknik ön değerlendirme talep formu.",
  path: "/iletisim",
});

export default async function ContactPage() {
  const services = contentRepository.getServices();
  const contact = await settingsRepository.getContactSettings();

  return (
    <>
      <PageHeader
        eyebrow="İletişim"
        title="Projeniz veya tesisiniz için mühendislik ekibimizle görüşün."
        description="Çevre danışmanlığı, ÇED, izin-lisans veya GSM süreçleriniz için aşağıdaki formu doldurabilir ya da merkez ofisimizle doğrudan iletişime geçebilirsiniz."
        breadcrumbs={[{ label: "İletişim" }]}
      />

      <Section tone="alabaster" spacing="lg" bordered={false}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <aside className="lg:col-span-5 space-y-6">
              <div className="border border-hairline bg-paper p-7 sm:p-8 rounded-xs space-y-6">
                <div className="space-y-1.5 border-b border-hairline pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-leaf-600">
                    Doğrudan İletişim Kanalları
                  </p>
                  <h2 className="font-editorial text-2xl text-forest-900">
                    {siteConfig.brandName}
                  </h2>
                </div>

                <ContactInfoList contact={contact} tone="light" showTaxInfo />
              </div>

              <div className="border border-hairline bg-sage-50 p-6 sm:p-7 rounded-xs space-y-4">
                <div className="flex items-start gap-3">
                  <Building2 className="h-4 w-4 mt-0.5 text-forest-900 shrink-0" aria-hidden="true" />
                  <div className="space-y-1 text-xs">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-600">
                      Ticari Sicil ve Fatura Bilgileri
                    </p>
                    <p className="text-ink-900 font-semibold">{siteConfig.legalName}</p>
                    <p className="text-ink-700">
                      {siteConfig.registry.taxOffice} —{" "}
                      <span className="tabular-meta font-medium text-ink-900">
                        {siteConfig.registry.taxNumber}
                      </span>
                    </p>
                    <p className="text-ink-700">{siteConfig.registry.chamber}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline flex items-start gap-3">
                  <Globe2 className="h-4 w-4 mt-0.5 text-forest-900 shrink-0" aria-hidden="true" />
                  <div className="space-y-1 text-xs">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-600">
                      Saha Hizmet Kapsamı
                    </p>
                    <p className="leading-relaxed text-ink-700">{contact.serviceCoverage}.</p>
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-hairline bg-paper p-10 rounded-xs text-sm text-ink-500">
                    İletişim formu yükleniyor...
                  </div>
                }
              >
                <ContactForm services={services} />
              </Suspense>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
