import { articlesData } from "@/data/articles";
import { certificationsData } from "@/data/certifications";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";
import type {
  ArticleCategory,
  ArticleItem,
  CertificationItem,
  ProjectItem,
  ProjectSector,
  ServiceItem,
} from "@/types/domain";

export interface ContentRepository {
  getServices(): readonly ServiceItem[];
  getServiceBySlug(slug: string): ServiceItem | undefined;
  getProjects(): readonly ProjectItem[];
  getFeaturedProjects(limit?: number): readonly ProjectItem[];
  getProjectSectors(): readonly ProjectSector[];
  getProjectsByServiceSlug(serviceSlug: string): readonly ProjectItem[];
  getArticles(): readonly ArticleItem[];
  getLatestArticles(limit?: number): readonly ArticleItem[];
  getArticleBySlug(slug: string): ArticleItem | undefined;
  getRelatedArticles(currentSlug: string, limit?: number): readonly ArticleItem[];
  getArticleCategories(): readonly ArticleCategory[];
  getCertifications(): readonly CertificationItem[];
}

class StaticContentRepository implements ContentRepository {
  getServices(): readonly ServiceItem[] {
    return servicesData;
  }

  getServiceBySlug(slug: string): ServiceItem | undefined {
    return servicesData.find((service) => service.slug === slug);
  }

  getProjects(): readonly ProjectItem[] {
    return projectsData;
  }

  getFeaturedProjects(limit = 3): readonly ProjectItem[] {
    const featured = projectsData.filter((project) => project.featured);
    return featured.slice(0, limit);
  }

  getProjectSectors(): readonly ProjectSector[] {
    return Array.from(new Set(projectsData.map((project) => project.sector)));
  }

  getProjectsByServiceSlug(serviceSlug: string): readonly ProjectItem[] {
    return projectsData.filter((project) => project.serviceSlugs.includes(serviceSlug));
  }

  getArticles(): readonly ArticleItem[] {
    return articlesData;
  }

  getLatestArticles(limit = 3): readonly ArticleItem[] {
    return articlesData.slice(0, limit);
  }

  getArticleBySlug(slug: string): ArticleItem | undefined {
    return articlesData.find((article) => article.slug === slug);
  }

  getRelatedArticles(currentSlug: string, limit = 2): readonly ArticleItem[] {
    return articlesData.filter((article) => article.slug !== currentSlug).slice(0, limit);
  }

  getArticleCategories(): readonly ArticleCategory[] {
    return Array.from(new Set(articlesData.map((article) => article.category)));
  }

  getCertifications(): readonly CertificationItem[] {
    return certificationsData;
  }
}

export const contentRepository: ContentRepository = new StaticContentRepository();
