"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ArticleCategory, ArticleItem } from "@/types/domain";
import { FilterTabs, type FilterOption } from "@/components/ui/FilterTabs";
import { ArticleCard } from "@/components/domain/ArticleCard";

type CategoryFilterValue = "ALL" | ArticleCategory;

interface ArticlesExplorerProps {
  readonly articles: readonly ArticleItem[];
  readonly categories: readonly ArticleCategory[];
}

export function ArticlesExplorer({ articles, categories }: ArticlesExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilterValue>("ALL");
  const [query, setQuery] = useState("");

  const filterOptions = useMemo<readonly FilterOption<CategoryFilterValue>[]>(() => {
    const categoryOptions = categories.map((category) => ({
      value: category as CategoryFilterValue,
      label: category,
      count: articles.filter((a) => a.category === category).length,
    }));

    return [{ value: "ALL", label: "Tüm Yayınlar", count: articles.length }, ...categoryOptions];
  }, [articles, categories]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");
    return articles.filter((article) => {
      const matchesCategory = activeCategory === "ALL" || article.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = `${article.title} ${article.excerpt} ${article.regulationRef}`.toLocaleLowerCase("tr-TR");
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, articles, query]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between pb-6 border-b border-hairline">
        <FilterTabs
          options={filterOptions}
          activeValue={activeCategory}
          onChange={setActiveCategory}
          ariaLabel="Kategoriye göre mevzuat yayınlarını filtrele"
        />

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Mevzuat, yönetmelik veya konu ara..."
            aria-label="Yayınlarda ara"
            className="w-full bg-paper border border-hairline pl-10 pr-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 rounded-xs focus:border-forest-900 focus:outline-none"
          />
        </div>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="border border-hairline bg-paper p-10 text-center space-y-2 rounded-xs">
          <p className="font-editorial text-2xl text-forest-900">Eşleşen kayıt bulunamadı</p>
          <p className="text-sm text-ink-500">
            Arama terimini değiştirerek veya tüm kategorileri seçerek yeniden deneyebilirsiniz.
          </p>
        </div>
      )}
    </div>
  );
}
