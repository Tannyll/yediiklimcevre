import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface PageMetadataInput {
  readonly title: string;
  readonly description?: string;
  readonly path?: string;
}

export function buildPageMetadata({
  title,
  description = siteConfig.description,
  path = "/",
}: PageMetadataInput): Metadata {
  const canonicalUrl = `${siteConfig.url}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${siteConfig.brandName}`,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brandName,
      locale: "tr_TR",
      type: "website",
    },
  };
}
