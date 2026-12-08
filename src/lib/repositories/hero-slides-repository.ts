import { unstable_cache } from "next/cache";
import { heroSlidesData, type HeroSlide } from "@/data/hero-slides";
import { ensureDatabaseReady } from "@/lib/db/client";
import { CACHE_TAGS } from "@/lib/repositories/content-repository";

async function queryHeroSlides(): Promise<HeroSlide[]> {
  try {
    const db = await ensureDatabaseReady();
    const res = await db.execute({
      sql: "SELECT value_json FROM site_settings WHERE key = 'hero_slides' LIMIT 1",
      args: [],
    });

    const raw = res.rows[0]?.value_json;
    if (typeof raw !== "string") {
      return [...heroSlidesData];
    }

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((slide, idx) => ({
        id: String(slide.id || `slide-${idx + 1}`),
        index: String(idx + 1).padStart(2, "0"),
        image: String(slide.image || heroSlidesData[0].image),
        imageAlt: String(slide.imageAlt || slide.label || "Yedi İklim Çevre Danışmanlık"),
        label: String(slide.label || ""),
        caption: String(slide.caption || ""),
        href: String(slide.href || "/hizmetlerimiz"),
      }));
    }
  } catch (error) {
    console.error("[hero-slides-repository] Hero slides read failed, using static fallback:", error);
  }

  return [...heroSlidesData];
}

const getCachedHeroSlides = unstable_cache(
  queryHeroSlides,
  ["yediiklim-hero-slides"],
  {
    tags: [CACHE_TAGS.heroSlides],
    revalidate: 3600,
  }
);

export interface HeroSlidesRepository {
  list(options?: { bypassCache?: boolean }): Promise<readonly HeroSlide[]>;
  save(slides: readonly HeroSlide[]): Promise<void>;
}

class LibsqlHeroSlidesRepository implements HeroSlidesRepository {
  async list(options?: { bypassCache?: boolean }): Promise<readonly HeroSlide[]> {
    return options?.bypassCache ? queryHeroSlides() : getCachedHeroSlides();
  }

  async save(slides: readonly HeroSlide[]): Promise<void> {
    const db = await ensureDatabaseReady();
    const normalized: HeroSlide[] = slides.map((slide, idx) => ({
      ...slide,
      index: String(idx + 1).padStart(2, "0"),
    }));

    await db.execute({
      sql: `
        INSERT INTO site_settings (key, value_json, updated_at)
        VALUES ('hero_slides', ?, ?)
        ON CONFLICT(key) DO UPDATE SET
          value_json = excluded.value_json,
          updated_at = excluded.updated_at
      `,
      args: [JSON.stringify(normalized), new Date().toISOString()],
    });
  }
}

export const heroSlidesRepository: HeroSlidesRepository = new LibsqlHeroSlidesRepository();
