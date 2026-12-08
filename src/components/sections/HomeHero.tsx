import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { HeroSlide } from "@/data/hero-slides";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/Button";
import { HeroVisualShowcase } from "@/components/domain/HeroVisualShowcase";

interface HomeHeroProps {
  readonly slides: readonly HeroSlide[];
}

const QUICK_PATHS = [
  { label: "Çevre Danışmanlık & İç Tetkik", href: "/hizmetlerimiz/cevre-danismanlik-ve-yonetim" },
  { label: "ÇED, PTD ve Çevre İzinleri", href: "/hizmetlerimiz/ced-raporu-ve-proje-tanitim-dosyasi" },
  { label: "GSM Ruhsatı ve İşyeri Açma", href: "/hizmetlerimiz/gsm-ruhsati-ve-isyeri-acma-islemleri" },
] as const;

export function HomeHero({ slides }: HomeHeroProps) {
  return (
    <section className="bg-paper pt-12 pb-16 sm:pt-16 md:pt-20 md:pb-24 border-b border-hairline">
      <Container>
        {/* Top architectural typographic header (kept rock-solid while visual showcase transitions) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end pb-12 md:pb-14">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf-600">
              İstanbul Merkezli Çevre Mühendisliği ve Danışmanlık
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.65rem] leading-[1.06] text-forest-900">
              Sanayi ve yatırımlar için sahada karşılığı olan çevre yönetimi.
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:pb-1">
            <p className="text-[15px] leading-relaxed text-ink-700">
              Proje ön fizibilitesinden ÇED, çevre izni ve GSM ruhsatına; işletme dönemindeki
              aylık denetimlerden Sıfır Atık ve SKDM raporlamasına kadar mevzuat süreçlerinizi
              uçtan uca yönetiyoruz.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <ActionLink href="/iletisim" variant="primary" size="md">
                <span>Görüşme Planla</span>
                <ArrowUpRight className="h-4 w-4 text-gold-300" aria-hidden="true" />
              </ActionLink>
              <ActionLink href="/hizmetlerimiz" variant="secondary" size="md">
                <span>Hizmetleri İncele</span>
              </ActionLink>
            </div>
          </div>
        </div>

        {/* Split architectural showcase: controlled 01/03 visual slider + sculptural brand panel */}
        <div className="grid lg:grid-cols-12 border border-hairline bg-forest-900 overflow-hidden rounded-xs">
          <HeroVisualShowcase slides={slides} />

          {/* Sculptural deep-pine brand anchor panel referencing the logo's "7" */}
          <div className="relative lg:col-span-4 bg-forest-900 text-alabaster p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-4 -top-10 text-[210px] font-bold leading-none text-white/[0.045]"
            >
              7
            </span>

            <div className="relative z-10 space-y-4">
              <div className="h-[2px] w-10 bg-gold-400" aria-hidden="true" />
              <p className="text-lg font-medium leading-snug text-alabaster">
                Yedi bölgede kesintisiz çevre müşavirliği ve kamu koordinasyonu.
              </p>
              <p className="text-xs leading-relaxed text-sage-200/80">
                Ek-1 ve Ek-2 kapsamındaki tesisler için 2872 Sayılı Çevre Kanunu ve ilgili
                yönetmelikler doğrultusunda sürekli teknik destek.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/15 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-300">
                Hızlı Erişim
              </p>
              <ul className="divide-y divide-white/10">
                {QUICK_PATHS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between py-2.5 text-[13px] text-sage-100 hover:text-gold-300 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-gold-400 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
