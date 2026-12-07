import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleItem } from "@/types/domain";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ActionLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

interface HomeLegislationSectionProps {
  readonly articles: readonly ArticleItem[];
}

export function HomeLegislationSection({ articles }: HomeLegislationSectionProps) {
  const [featuredArticle, ...digestArticles] = articles;

  return (
    <Section tone="alabaster" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="Mevzuat ve Teknik Notlar"
          title="İşletmeleri ilgilendiren güncel yönetmelik değerlendirmeleri."
          action={
            <ActionLink href="/mevzuat" variant="secondary" size="md">
              <span>Tüm Yayınlar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        {featuredArticle ? (
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Lead broadsheet analysis */}
            <article className="lg:col-span-6 bg-paper border border-hairline p-7 sm:p-9 rounded-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <Tag tone="gold">{featuredArticle.category}</Tag>
                  <span className="text-xs text-ink-500">{featuredArticle.publishedAt}</span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-[1.75rem] leading-[1.2] text-forest-900 hover:text-leaf-600 transition-colors">
                  <Link href={`/mevzuat/${featuredArticle.slug}`}>{featuredArticle.title}</Link>
                </h3>

                <p className="text-sm leading-relaxed text-ink-700">{featuredArticle.excerpt}</p>

                <ul className="space-y-2 pt-3 border-t border-hairline text-[13px] text-ink-700">
                  {featuredArticle.keyTakeaways.slice(0, 2).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-500" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-ink-500">
                  {featuredArticle.regulationRef}
                </span>
                <Link
                  href={`/mevzuat/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-leaf-600"
                >
                  <span>Yazıyı Oku</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Right editorial digest list */}
            <div className="lg:col-span-6 divide-y divide-hairline border-y border-hairline flex flex-col justify-between">
              {digestArticles.map((article) => (
                <article key={article.slug} className="group py-6 first:pt-2 last:pb-2 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500">
                    <span className="font-semibold text-leaf-600">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.regulationRef}</span>
                  </div>

                  <h3 className="font-editorial text-xl leading-snug text-forest-900 group-hover:text-leaf-600 transition-colors">
                    <Link href={`/mevzuat/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="text-sm leading-relaxed text-ink-700 line-clamp-2">
                    {article.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
