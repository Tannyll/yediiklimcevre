import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText, Scale } from "lucide-react";
import {
  contentRepository,
  dynamicContentRepository,
} from "@/lib/repositories/content-repository";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ActionLink } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { ProjectCard } from "@/components/domain/ProjectCard";

interface ServiceDetailPageProps {
  readonly params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return contentRepository.getServices().map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = contentRepository.getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({ title: "Hizmet Bulunamadı" });
  }

  return buildPageMetadata({
    title: service.title,
    description: service.summary,
    path: `/hizmetlerimiz/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = contentRepository.getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = await dynamicContentRepository.getProjectsByServiceSlug(service.slug);
  const allServices = contentRepository.getServices();

  return (
    <>
      <PageHeader
        code={`${service.code} / HİZMET DETAYI`}
        eyebrow={`Hizmet ${service.index}`}
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
          { label: service.shortTitle },
        ]}
      />

      <Section tone="alabaster" spacing="lg" bordered={false}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Main technical specification column */}
            <div className="lg:col-span-8 space-y-12">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-hairline bg-forest-950 rounded-xs">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <p className="tabular-meta text-[11px] uppercase tracking-[0.18em] text-gold-600">
                  Genel Bakış
                </p>
                <p className="text-base leading-relaxed text-ink-700">{service.overview}</p>
              </div>

              {/* Scope checklist */}
              <div className="border border-hairline bg-paper p-7 sm:p-8 rounded-xs space-y-5">
                <h2 className="font-editorial text-2xl sm:text-3xl text-forest-900">
                  Hizmet Kapsamı
                </h2>
                <ul className="space-y-3.5">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                      <CheckCircle2
                        className="h-4 w-4 mt-0.5 text-leaf-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4-step workflow */}
              <div className="space-y-6">
                <h2 className="font-editorial text-2xl sm:text-3xl text-forest-900">
                  Uygulama ve Teslim Süreci
                </h2>
                <div className="divide-y divide-hairline border-y border-hairline bg-paper px-6 rounded-xs">
                  {service.process.map((step) => (
                    <div key={step.stepNumber} className="py-6 grid gap-2 sm:grid-cols-12">
                      <span className="sm:col-span-2 tabular-meta text-xs text-gold-600 font-medium">
                        ADIM {step.stepNumber}
                      </span>
                      <div className="sm:col-span-10 space-y-1.5">
                        <h3 className="font-medium text-forest-900 text-[15px]">{step.title}</h3>
                        <p className="text-sm leading-relaxed text-ink-700">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-5">
                <h2 className="font-editorial text-2xl sm:text-3xl text-forest-900">
                  Sık Sorulan Teknik Sorular
                </h2>
                <Accordion items={service.faqs} />
              </div>

              <div className="pt-2">
                <Link
                  href="/hizmetlerimiz"
                  className="inline-flex items-center gap-2 text-sm font-medium text-forest-900 hover:text-leaf-600 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Tüm Hizmetlere Dön</span>
                </Link>
              </div>
            </div>

            {/* Sticky sidebar with legal basis, deliverables & tailored CTA */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="bg-forest-950 text-alabaster p-7 rounded-xs space-y-5 border border-forest-800">
                <p className="tabular-meta text-[11px] uppercase tracking-[0.16em] text-gold-300">
                  Teklif ve Kapsam Görüşmesi
                </p>
                <h3 className="font-editorial text-2xl leading-snug">
                  {service.shortTitle} için ön değerlendirme alın.
                </h3>
                <p className="text-sm leading-relaxed text-sage-200/85">
                  Tesis bilgilerinizi paylaştığınızda ilgili mevzuat yükümlülüklerini ve süreç
                  takvimini çıkarıp size iletiyoruz.
                </p>
                <ActionLink
                  href={`/iletisim?hizmet=${service.slug}`}
                  variant="gold"
                  size="md"
                  className="w-full"
                >
                  <span>Bu Hizmet İçin İletişime Geç</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ActionLink>
              </div>

              <div className="border border-hairline bg-paper p-6 rounded-xs space-y-4">
                <div className="flex items-center gap-2 text-forest-900">
                  <Scale className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  <h3 className="tabular-meta text-[11px] uppercase tracking-[0.15em] font-medium">
                    İlgili Mevzuat Dayanakları
                  </h3>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-ink-700">
                  {service.regulations.map((reg) => (
                    <li key={reg} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold-500" aria-hidden="true" />
                      <span>{reg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-hairline bg-paper p-6 rounded-xs space-y-4">
                <div className="flex items-center gap-2 text-forest-900">
                  <FileText className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  <h3 className="tabular-meta text-[11px] uppercase tracking-[0.15em] font-medium">
                    Teslim Edilen Çıktılar
                  </h3>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-ink-700">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-leaf-500" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-hairline bg-sage-50 p-6 rounded-xs space-y-3">
                <p className="tabular-meta text-[11px] uppercase tracking-[0.15em] text-ink-500">
                  Diğer Uzmanlık Alanları
                </p>
                <ul className="space-y-2 text-sm">
                  {allServices
                    .filter((item) => item.slug !== service.slug)
                    .map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/hizmetlerimiz/${other.slug}`}
                          className="text-ink-700 hover:text-forest-900 hover:underline underline-offset-4 transition-colors"
                        >
                          {other.index}. {other.shortTitle}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {relatedProjects.length > 0 ? (
        <Section tone="sage" spacing="md">
          <Container>
            <div className="mb-8 space-y-2">
              <p className="tabular-meta text-[11px] uppercase tracking-[0.16em] text-gold-600">
                İlgili Saha Uygulamaları
              </p>
              <h2 className="font-editorial text-3xl text-forest-900">
                Bu hizmet kapsamında yürütülen örnek çalışmalar
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
