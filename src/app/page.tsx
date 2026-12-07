import { contentRepository } from "@/lib/repositories/content-repository";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeServicesSection } from "@/components/sections/HomeServicesSection";
import { HomeApproachSection } from "@/components/sections/HomeApproachSection";
import { HomeCredentialsSection } from "@/components/sections/HomeCredentialsSection";
import { HomeProjectsSection } from "@/components/sections/HomeProjectsSection";
import { HomeLegislationSection } from "@/components/sections/HomeLegislationSection";
import { CtaBand } from "@/components/domain/CtaBand";

export default function HomePage() {
  const services = contentRepository.getServices();
  const featuredProjects = contentRepository.getFeaturedProjects(3);
  const sectors = contentRepository.getProjectSectors();
  const certifications = contentRepository.getCertifications();
  const latestArticles = contentRepository.getLatestArticles(4);

  return (
    <>
      <HomeHero />
      <HomeServicesSection services={services} />
      <HomeApproachSection />
      <HomeCredentialsSection certifications={certifications} />
      <HomeProjectsSection projects={featuredProjects} sectors={sectors} />
      <HomeLegislationSection articles={latestArticles} />
      <CtaBand />
    </>
  );
}
