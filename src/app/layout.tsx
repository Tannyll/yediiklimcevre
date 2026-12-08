import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import { siteConfig } from "@/data/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { PublicOnly } from "@/components/layout/PublicOnly";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.brandName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  keywords: [
    "yedi iklim çevre danışmanlık",
    "çevre danışmanlık istanbul",
    "ÇED raporu",
    "proje tanıtım dosyası",
    "çevre izin ve lisans",
    "GSM ruhsatı",
    "sıfır atık danışmanlığı",
    "karbon ayak izi SKDM CBAM",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteConfig.url,
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen flex flex-col bg-alabaster text-ink-900">
        <PublicOnly>
          <SiteHeader />
        </PublicOnly>
        <main className="flex-1">{children}</main>
        <PublicOnly>
          <SiteFooter />
          <WhatsAppFloatingButton />
        </PublicOnly>
      </body>
    </html>
  );
}
