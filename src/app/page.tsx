import {
  contentRepository,
  dynamicContentRepository,
} from "@/lib/repositories/content-repository";
import { certificationRepository } from "@/lib/repositories/certification-repository";
import { heroSlidesRepository } from "@/lib/repositories/hero-slides-repository";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeServicesSection } from "@/components/sections/HomeServicesSection";
import { HomeApproachSection } from "@/components/sections/HomeApproachSection";
import { HomeCredentialsSection } from "@/components/sections/HomeCredentialsSection";
import { HomeProjectsSection } from "@/components/sections/HomeProjectsSection";
import { HomeLegislationSection } from "@/components/sections/HomeLegislationSection";
import { CtaBand } from "@/components/domain/CtaBand";

export const revalidate = 3600;

export default async function HomePage() {
  const services = contentRepository.getServices();
  const [heroSlides, certifications, featuredProjects, sectors, latestArticles] =
    await Promise.all([
      heroSlidesRepository.list(),
      certificationRepository.list(),
      dynamicContentRepository.getFeaturedProjects(3),
      dynamicContentRepository.getProjectSectors(),
      dynamicContentRepository.getLatestArticles(4),
    ]);

  return (
    <>
      <HomeHero slides={heroSlides} />
      <HomeServicesSection services={services} />
      <HomeApproachSection />
      <HomeCredentialsSection certifications={certifications} />
      <HomeProjectsSection projects={featuredProjects} sectors={sectors} />
      <HomeLegislationSection articles={latestArticles} />
      <CtaBand />
    </>
  );
}
