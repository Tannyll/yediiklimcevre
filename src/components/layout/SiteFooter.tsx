import Link from "next/link";
import { siteConfig } from "@/data/site";
import { contentRepository } from "@/lib/repositories/content-repository";
import { settingsRepository } from "@/lib/repositories/settings-repository";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { ContactInfoList } from "@/components/ui/ContactInfoList";

export async function SiteFooter() {
  const services = contentRepository.getServices();
  const contact = await settingsRepository.getContactSettings();

  return (
    <footer className="bg-forest-950 text-alabaster border-t border-white/10">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo tone="light" size="md" />
            <p className="text-sm leading-relaxed text-sage-200/80 max-w-sm">
              {siteConfig.legalName}; sanayi tesisleri, enerji yatırımları ve işletmeler için
              çevre danışmanlığı, ÇED, izin-lisans ve GSM ruhsat süreçlerini yürütür.
            </p>
            <div className="border-t border-white/12 pt-4 text-xs text-sage-200/75 space-y-1">
              <p className="font-medium text-alabaster">{siteConfig.legalName}</p>
              <p>
                {siteConfig.registry.taxOffice} —{" "}
                <span className="tabular-meta text-gold-300">{siteConfig.registry.taxNumber}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              Hizmetlerimiz
            </h3>
            <ul className="space-y-2.5 text-sm text-sage-100/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/hizmetlerimiz/${service.slug}`}
                    className="hover:text-alabaster transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              Kurumsal
            </h3>
            <ul className="space-y-2.5 text-sm text-sage-100/80">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-alabaster transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/hakkimizda#belgeler" className="hover:text-alabaster transition-colors">
                  Yetki Belgeleri
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              İletişim
            </h3>
            <ContactInfoList contact={contact} tone="dark" compact showTaxInfo={false} />
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-sage-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>
          <p>{siteConfig.domain}</p>
        </Container>
      </div>
    </footer>
  );
}
