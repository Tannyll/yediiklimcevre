import { unstable_cache } from "next/cache";
import type { Row } from "@libsql/client";
import { articlesData } from "@/data/articles";
import { certificationsData } from "@/data/certifications";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";
import { ensureDatabaseReady } from "@/lib/db/client";
import type {
  ArticleCategory,
  ArticleItem,
  ArticleSection,
  CertificationItem,
  ProjectItem,
  ProjectSector,
  ServiceItem,
} from "@/types/domain";

export const CACHE_TAGS = {
  projects: "projects",
  articles: "articles",
  settings: "settings",
  certifications: "certifications",
  heroSlides: "hero-slides",
} as const;

function safeParseJson<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapRowToProject(row: Row): ProjectItem {
  return {
    id: String(row.id),
    code: String(row.code),
    title: String(row.title),
    clientType: String(row.client_type),
    sector: String(row.sector) as ProjectSector,
    location: String(row.location),
    year: String(row.year),
    serviceSlugs: safeParseJson<string[]>(row.service_slugs_json, []),
    scopeSummary: String(row.scope_summary),
    outcome: String(row.outcome),
    image: String(row.image),
    imageAlt: String(row.image_alt),
    featured: Number(row.featured) === 1,
    published: row.published === undefined ? true : Number(row.published) === 1,
  };
}

function mapRowToArticle(row: Row): ArticleItem {
  return {
    slug: String(row.slug),
    code: String(row.code),
    title: String(row.title),
    category: String(row.category) as ArticleCategory,
    publishedAt: String(row.published_at),
    readTime: String(row.read_time),
    regulationRef: String(row.regulation_ref),
    excerpt: String(row.excerpt),
    keyTakeaways: safeParseJson<string[]>(row.key_takeaways_json, []),
    sections: safeParseJson<ArticleSection[]>(row.sections_json, []),
    published: row.published === undefined ? true : Number(row.published) === 1,
  };
}

async function queryAllProjects(): Promise<ProjectItem[]> {
  try {
    const db = await ensureDatabaseReady();
    const result = await db.execute(
      "SELECT * FROM projects ORDER BY sort_order DESC, updated_at DESC"
    );
    return result.rows.map(mapRowToProject);
  } catch (error) {
    console.error("[content-repository] Projects read failed, using static fallback:", error);
    return [...projectsData];
  }
}

async function queryAllArticles(): Promise<ArticleItem[]> {
  try {
    const db = await ensureDatabaseReady();
    const result = await db.execute(
      "SELECT * FROM articles ORDER BY sort_order DESC, updated_at DESC"
    );
    return result.rows.map(mapRowToArticle);
  } catch (error) {
    console.error("[content-repository] Articles read failed, using static fallback:", error);
    return [...articlesData];
  }
}

const getCachedProjects = unstable_cache(queryAllProjects, ["yediiklim-projects-all"], {
  tags: [CACHE_TAGS.projects],
  revalidate: 3600,
});

const getCachedArticles = unstable_cache(queryAllArticles, ["yediiklim-articles-all"], {
  tags: [CACHE_TAGS.articles],
  revalidate: 3600,
});

export interface StaticCatalogRepository {
  getServices(): readonly ServiceItem[];
  getServiceBySlug(slug: string): ServiceItem | undefined;
  getCertifications(): readonly CertificationItem[];
}

export interface DynamicContentRepository {
  getProjects(options?: { includeDrafts?: boolean }): Promise<readonly ProjectItem[]>;
  getProjectById(id: string): Promise<ProjectItem | undefined>;
  getFeaturedProjects(limit?: number): Promise<readonly ProjectItem[]>;
  getProjectSectors(): Promise<readonly ProjectSector[]>;
  getProjectsByServiceSlug(serviceSlug: string): Promise<readonly ProjectItem[]>;
  upsertProject(project: ProjectItem): Promise<void>;
  deleteProject(id: string): Promise<void>;

  getArticles(options?: { includeDrafts?: boolean }): Promise<readonly ArticleItem[]>;
  getLatestArticles(limit?: number): Promise<readonly ArticleItem[]>;
  getArticleBySlug(slug: string, options?: { includeDrafts?: boolean }): Promise<ArticleItem | undefined>;
  getRelatedArticles(currentSlug: string, limit?: number): Promise<readonly ArticleItem[]>;
  getArticleCategories(): Promise<readonly ArticleCategory[]>;
  upsertArticle(article: ArticleItem, previousSlug?: string): Promise<void>;
  deleteArticle(slug: string): Promise<void>;
}

class StaticCatalog implements StaticCatalogRepository {
  getServices(): readonly ServiceItem[] {
    return servicesData;
  }

  getServiceBySlug(slug: string): ServiceItem | undefined {
    return servicesData.find((service) => service.slug === slug);
  }

  getCertifications(): readonly CertificationItem[] {
    return certificationsData;
  }
}

class LibsqlContentRepository implements DynamicContentRepository {
  async getProjects(options?: { includeDrafts?: boolean }): Promise<readonly ProjectItem[]> {
    const all = options?.includeDrafts ? await queryAllProjects() : await getCachedProjects();
    if (options?.includeDrafts) return all;
    return all.filter((project) => project.published !== false);
  }

  async getProjectById(id: string): Promise<ProjectItem | undefined> {
    const db = await ensureDatabaseReady();
    const result = await db.execute({
      sql: "SELECT * FROM projects WHERE id = ? LIMIT 1",
      args: [id],
    });
    return result.rows[0] ? mapRowToProject(result.rows[0]) : undefined;
  }

  async getFeaturedProjects(limit = 3): Promise<readonly ProjectItem[]> {
    const projects = await this.getProjects();
    const featured = projects.filter((project) => project.featured);
    return (featured.length > 0 ? featured : projects).slice(0, limit);
  }

  async getProjectSectors(): Promise<readonly ProjectSector[]> {
    const projects = await this.getProjects();
    return Array.from(new Set(projects.map((project) => project.sector)));
  }

  async getProjectsByServiceSlug(serviceSlug: string): Promise<readonly ProjectItem[]> {
    const projects = await this.getProjects();
    return projects.filter((project) => project.serviceSlugs.includes(serviceSlug));
  }

  async upsertProject(project: ProjectItem): Promise<void> {
    const db = await ensureDatabaseReady();
    const existing = await db.execute({
      sql: "SELECT sort_order FROM projects WHERE id = ? LIMIT 1",
      args: [project.id],
    });

    let sortOrder: number;
    if (existing.rows[0]) {
      sortOrder = Number(existing.rows[0].sort_order ?? 0);
    } else {
      const maxRes = await db.execute("SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM projects");
      sortOrder = Number(maxRes.rows[0]?.max_order ?? 0) + 1;
    }

    await db.execute({
      sql: `
        INSERT INTO projects (
          id, code, title, client_type, sector, location, year,
          service_slugs_json, scope_summary, outcome, image, image_alt,
          featured, published, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          code = excluded.code,
          title = excluded.title,
          client_type = excluded.client_type,
          sector = excluded.sector,
          location = excluded.location,
          year = excluded.year,
          service_slugs_json = excluded.service_slugs_json,
          scope_summary = excluded.scope_summary,
          outcome = excluded.outcome,
          image = excluded.image,
          image_alt = excluded.image_alt,
          featured = excluded.featured,
          published = excluded.published,
          updated_at = excluded.updated_at
      `,
      args: [
        project.id,
        project.code,
        project.title,
        project.clientType,
        project.sector,
        project.location,
        project.year,
        JSON.stringify(project.serviceSlugs),
        project.scopeSummary,
        project.outcome,
        project.image,
        project.imageAlt,
        project.featured ? 1 : 0,
        project.published === false ? 0 : 1,
        sortOrder,
        new Date().toISOString(),
      ],
    });
  }

  async deleteProject(id: string): Promise<void> {
    const db = await ensureDatabaseReady();
    await db.execute({
      sql: "DELETE FROM projects WHERE id = ?",
      args: [id],
    });
  }

  async getArticles(options?: { includeDrafts?: boolean }): Promise<readonly ArticleItem[]> {
    const all = options?.includeDrafts ? await queryAllArticles() : await getCachedArticles();
    if (options?.includeDrafts) return all;
    return all.filter((article) => article.published !== false);
  }

  async getLatestArticles(limit = 4): Promise<readonly ArticleItem[]> {
    const articles = await this.getArticles();
    return articles.slice(0, limit);
  }

  async getArticleBySlug(
    slug: string,
    options?: { includeDrafts?: boolean }
  ): Promise<ArticleItem | undefined> {
    try {
      const db = await ensureDatabaseReady();
      const result = await db.execute({
        sql: "SELECT * FROM articles WHERE slug = ? LIMIT 1",
        args: [slug],
      });
      if (!result.rows[0]) return undefined;
      const article = mapRowToArticle(result.rows[0]);
      if (!options?.includeDrafts && article.published === false) {
        return undefined;
      }
      return article;
    } catch (error) {
      console.error("[content-repository] Article lookup failed, using static fallback:", error);
      return articlesData.find((article) => article.slug === slug);
    }
  }

  async getRelatedArticles(currentSlug: string, limit = 2): Promise<readonly ArticleItem[]> {
    const articles = await this.getArticles();
    return articles.filter((article) => article.slug !== currentSlug).slice(0, limit);
  }

  async getArticleCategories(): Promise<readonly ArticleCategory[]> {
    const articles = await this.getArticles();
    return Array.from(new Set(articles.map((article) => article.category)));
  }

  async upsertArticle(article: ArticleItem, previousSlug?: string): Promise<void> {
    const db = await ensureDatabaseReady();
    const lookupSlug = previousSlug || article.slug;
    const existing = await db.execute({
      sql: "SELECT sort_order FROM articles WHERE slug = ? LIMIT 1",
      args: [lookupSlug],
    });

    let sortOrder: number;
    if (existing.rows[0]) {
      sortOrder = Number(existing.rows[0].sort_order ?? 0);
    } else {
      const maxRes = await db.execute("SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM articles");
      sortOrder = Number(maxRes.rows[0]?.max_order ?? 0) + 1;
    }

    if (previousSlug && previousSlug !== article.slug) {
      await db.execute({
        sql: "DELETE FROM articles WHERE slug = ?",
        args: [previousSlug],
      });
    }

    await db.execute({
      sql: `
        INSERT INTO articles (
          slug, code, title, category, published_at, read_time,
          regulation_ref, excerpt, key_takeaways_json, sections_json,
          published, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(slug) DO UPDATE SET
          code = excluded.code,
          title = excluded.title,
          category = excluded.category,
          published_at = excluded.published_at,
          read_time = excluded.read_time,
          regulation_ref = excluded.regulation_ref,
          excerpt = excluded.excerpt,
          key_takeaways_json = excluded.key_takeaways_json,
          sections_json = excluded.sections_json,
          published = excluded.published,
          updated_at = excluded.updated_at
      `,
      args: [
        article.slug,
        article.code,
        article.title,
        article.category,
        article.publishedAt,
        article.readTime,
        article.regulationRef,
        article.excerpt,
        JSON.stringify(article.keyTakeaways),
        JSON.stringify(article.sections),
        article.published === false ? 0 : 1,
        sortOrder,
        new Date().toISOString(),
      ],
    });
  }

  async deleteArticle(slug: string): Promise<void> {
    const db = await ensureDatabaseReady();
    await db.execute({
      sql: "DELETE FROM articles WHERE slug = ?",
      args: [slug],
    });
  }
}

export const contentRepository: StaticCatalogRepository = new StaticCatalog();
export const dynamicContentRepository: DynamicContentRepository = new LibsqlContentRepository();
