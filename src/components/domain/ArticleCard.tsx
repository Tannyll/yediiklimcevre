import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleItem } from "@/types/domain";
import { Tag } from "@/components/ui/Tag";

interface ArticleCardProps {
  readonly article: ArticleItem;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex flex-col justify-between bg-paper border border-hairline p-6 sm:p-7 rounded-xs hover:border-forest-900/35 transition-colors">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Tag tone="gold">{article.category}</Tag>
          <span className="text-xs text-ink-500">{article.publishedAt}</span>
        </div>

        <h3 className="font-editorial text-xl sm:text-[22px] leading-[1.24] text-forest-900 group-hover:text-leaf-600 transition-colors">
          <Link href={`/mevzuat/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-sm leading-relaxed text-ink-700">{article.excerpt}</p>
      </div>

      <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-4">
        <p className="text-xs text-ink-500 line-clamp-1">{article.regulationRef}</p>

        <Link
          href={`/mevzuat/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest-900 group-hover:text-leaf-600 shrink-0"
        >
          <span>İncele</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
