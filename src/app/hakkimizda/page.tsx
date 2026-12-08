import Image from "next/image";
import { buildPageMetadata } from "@/lib/seo";
import { certificationRepository } from "@/lib/repositories/certification-repository";
import { SITE_MEDIA } from "@/data/media";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CertificationGrid } from "@/components/domain/CertificationGrid";
import { CtaBand } from "@/components/domain/CtaBand";

export const metadata = buildPageMetadata({
  title: "Hakkımızda ve Yetki Belgeleri",
  description:
    "Yedi İklim Çevre Danışmanlık Limited Şirketi kurumsal yapısı, mühendislik ilkeleri, multidisipliner uzmanlık alanları ve yetki belgeleri.",
  path: "/hakkimizda",
});

const CORPORATE_PRINCIPLES = [
  {
    code: "ILK-01",
    title: "Bağımsız Mühendislik Etiği",
    description:
      "Çevresel ölçüm, değerlendirme ve raporlama süreçlerinde bilimsel doğruluğu ve mevzuat bütünlüğünü her türlü kısa vadeli yaklaşımın üzerinde tutarız.",
  },
  {
    code: "ILK-02",
    title: "Önleyici Mevzuat Yönetimi",
    description:
      "İdari yaptırım ya da denetim krizi doğmadan önce tesis içi uygunsuzlukları saptayan, takvimli ve izlenebilir bir uyum sistemi kurarız.",
  },
  {
    code: "ILK-03",
    title: "Şeffaf ve Denetlenebilir Dokümantasyon",
    description:
      "Hazırlanan tüm EÇBS kayıtları, atık planları, PTD dosyaları ve karbon hesaplamaları kurum içi veya üçüncü taraf denetime hazır açık veri iziyle teslim edilir.",
  },
] as const;

const DISCIPLINES = [
  { role: "Çevre Mühendisliği & Müşavirlik", focus: "Ön fizibilite, sürekli çevre yönetimi, iç tetkik, denetim ve personel eğitimleri" },
  { role: "ÇED, İzin & GSM Ruhsatlandırma", focus: "ÇED görüş yazıları, PTD, İl Müdürlüğü uygunluk, GFB, Çevre İzni ve GSM ruhsat süreçleri" },
  { role: "Atık & Sıfır Atık Yönetimi", focus: "Endüstriyel Atık Yönetim Planları, MoTAT/TABS beyanları ve Sıfır Atık kurulumu" },
  { role: "İklim & Karbon Uzmanlığı", focus: "ISO 14064-1 envanteri, ISO 14067 ürün ayak izi ve AB SKDM (CBAM) raporlaması" },
] as const;

export const revalidate = 3600;

export default async function AboutPage() {
  const certifications = await certificationRepository.list();

  return (
    <>
      <PageHeader
        code="KRM-01 / KURUMSAL"
        eyebrow="Hakkımızda"
        title="Yedi coğrafi bölgede, tek mühendislik standardı."
        description="Yedi İklim Çevre Danışmanlık; sanayi yatırımlarının çevre mevzuatına tam uyumlu, öngörülebilir ve sürdürülebilir biçimde faaliyet göstermesi için çalışan bağımsız bir mühendislik kuruluşudur."
        breadcrumbs={[{ label: "Hakkımızda" }]}
      />

      {/* Corporate story & image split */}
      <Section tone="alabaster" spacing="lg" bordered={false}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-gold-400" aria-hidden="true" />
                <span className="tabular-meta text-[11px] uppercase tracking-[0.18em] text-gold-600 font-medium">
                  Kurumsal Kimlik
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl leading-[1.15] text-forest-900">
                Üretim gücü ile doğal kaynakların dengesini teknik doğrulukla kuruyoruz.
              </h2>
              <div className="space-y-4 text-[15px] leading-relaxed text-ink-700">
                <p>
                  <strong className="font-medium text-ink-900">{siteConfig.legalName}</strong>,
                  İstanbul merkezli kurumsal yapılanmasıyla Marmara sanayi havzası başta olmak üzere
                  Türkiye’nin yedi bölgesindeki sanayi tesislerine, enerji yatırımcılarına ve
                  altyapı projelerine çevre danışmanlığı hizmeti sunar.
                </p>
                <p>
                  Çevre mevzuatını yalnızca yerine getirilmesi gereken bürokratik bir zorunluluk
                  olarak değil; tesisin yatırım güvenliğini, uluslararası ihracat kabiliyetini ve
                  kaynak verimliliğini koruyan stratejik bir mühendislik disiplini olarak ele
                  alıyoruz.
                </p>
                <p>
                  Her işletmenin proses karakteristiklerinin farklı olduğunun bilinciyle, hazır
                  şablonlar yerine doğrudan saha verisine dayanan uygulanabilir yönetim planları
                  geliştiriyoruz.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-forest-950 rounded-xs">
                <Image
                  src={SITE_MEDIA.energyWind}
                  alt="Yenilenebilir enerji ve çevre mühendisliği saha perspektifi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 border border-hairline bg-paper p-5 rounded-xs text-xs">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-600">
                    Ticari Ünvan
                  </p>
                  <p className="text-ink-900 font-medium">{siteConfig.legalName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-600">
                    Vergi Dairesi &amp; VKN
                  </p>
                  <p className="text-ink-900 font-medium">
                    {siteConfig.registry.taxOffice} —{" "}
                    <span className="tabular-meta">{siteConfig.registry.taxNumber}</span>
                  </p>
                </div>
                <div className="sm:col-span-2 pt-3 border-t border-hairline space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-600">
                    Merkez Adres
                  </p>
                  <p className="text-ink-700">{siteConfig.contact.headquarters.fullAddress}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Core principles */}
      <Section tone="sage" spacing="md">
        <Container>
          <SectionHeader
            eyebrow="İlkelerimiz"
            title="Danışmanlık yaklaşımımızı belirleyen temel standartlar."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CORPORATE_PRINCIPLES.map((principle, idx) => (
              <div
                key={principle.code}
                className="bg-paper border border-hairline p-7 rounded-xs space-y-3"
              >
                <span className="tabular-meta text-xs text-gold-600 font-medium">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial text-xl text-forest-900">{principle.title}</h3>
                <p className="text-sm leading-relaxed text-ink-700">{principle.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Multidisciplinary team structure */}
      <Section tone="paper" spacing="md">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-gold-400" aria-hidden="true" />
                <span className="tabular-meta text-[11px] uppercase tracking-[0.18em] text-gold-600">
                  Teknik Kadro Yapısı
                </span>
              </div>
              <h2 className="font-editorial text-3xl text-forest-900 leading-tight">
                Multidisipliner mühendislik uzmanlığı.
              </h2>
              <p className="text-sm leading-relaxed text-ink-700">
                Projeler tek bir uzmanın değil; mevzuat, saha ölçümü, atık yönetimi ve iklim
                raporlaması alanlarında uzmanlaşmış ekiplerin ortak kontrolüyle ilerler.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
              {DISCIPLINES.map((discipline, idx) => (
                <div
                  key={discipline.role}
                  className="py-5 grid gap-2 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="sm:col-span-1 tabular-meta text-xs text-gold-600">
                    0{idx + 1}
                  </span>
                  <h3 className="sm:col-span-4 font-medium text-forest-900 text-[15px]">
                    {discipline.role}
                  </h3>
                  <p className="sm:col-span-7 text-sm text-ink-700">{discipline.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Dedicated Certifications & Accreditations anchor section */}
      <Section id="belgeler" tone="alabaster" spacing="lg">
        <Container>
          <SectionHeader
            eyebrow="Yetki Belgeleri & Standartlar"
            title="Resmi yeterlik çerçevesi, standartlar ve mesleki kayıtlar."
            description="İlgili belge veya standart kartını seçerek mevzuat dayanağını ve yürütülen teknik hizmet kapsamını inceleyebilirsiniz."
          />

          <div className="mt-10">
            <CertificationGrid certifications={certifications} tone="light" />
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Kurumsal tanıtım dosyamızı ve hizmet kapsamımızı talep edin."
        description="Tesisinizin faaliyet koduna göre gerekli çevre danışmanlığı, ÇED ve belge süreçlerini netleştirmek için ekibimizle iletişime geçebilirsiniz."
      />
    </>
  );
}
