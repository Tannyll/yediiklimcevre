import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Scale } from "lucide-react";
import { contentRepository } from "@/lib/repositories/content-repository";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tag } from "@/components/ui/Tag";
import { ArticleCard } from "@/components/domain/ArticleCard";
import { CtaBand } from "@/components/domain/CtaBand";

interface ArticleDetailPageProps {
  readonly params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return contentRepository.getArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = contentRepository.getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({ title: "Yayın Bulunamadı" });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/mevzuat/${article.slug}`,
  });
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = contentRepository.getArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = contentRepository.getRelatedArticles(article.slug, 2);

  return (
    <>
      <PageHeader
        code={`${article.code} / TEKNİK NOT`}
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Mevzuat & Yayınlar", href: "/mevzuat" },
          { label: article.code },
        ]}
      />

      <Section tone="alabaster" spacing="lg" bordered={false}>
        <Container narrow>
          {/* Metadata strip */}
          <div className="flex flex-wrap items-center gap-6 pb-8 mb-10 border-b border-hairline text-xs text-ink-500 tabular-meta">
            <Tag tone="gold">{article.category}</Tag>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              {article.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-forest-900">
              <Scale className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              {article.regulationRef}
            </span>
          </div>

          {/* Executive summary / key takeaways */}
          <div className="mb-12 bg-sage-50 border border-hairline border-l-[3px] border-l-gold-500 p-6 sm:p-8 rounded-xs space-y-4">
            <p className="tabular-meta text-[11px] uppercase tracking-[0.16em] text-forest-900 font-medium">
              Öne Çıkan Teknik Noktalar
            </p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-ink-700">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-forest-900" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article body */}
          <article className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-editorial text-2xl sm:text-3xl text-forest-900 leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15.5px] leading-[1.8] text-ink-700"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="space-y-2.5 pt-2 pl-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-700"
                      >
                        <span
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-gold-500"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>

          {/* Legal disclaimer */}
          <div className="mt-14 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs leading-relaxed text-ink-500 max-w-xl">
              Bu teknik not bilgilendirme amaçlıdır. Tesisinizin özel koşulları ve güncel Resmi
              Gazete değişiklikleri için doğrudan uzman mühendis görüşü alınması önerilir.
            </p>
            <Link
              href="/mevzuat"
              className="inline-flex items-center gap-2 text-sm font-medium text-forest-900 hover:text-leaf-600 shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Tüm Yayınlar</span>
            </Link>
          </div>
        </Container>
      </Section>

      {relatedArticles.length > 0 ? (
        <Section tone="sage" spacing="md">
          <Container>
            <div className="mb-8 space-y-2">
              <p className="tabular-meta text-[11px] uppercase tracking-[0.16em] text-gold-600">
                İlgili Teknik Notlar
              </p>
              <h2 className="font-editorial text-3xl text-forest-900">Diğer mevzuat yayınları</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedArticles.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand />
    </>
  );
}
