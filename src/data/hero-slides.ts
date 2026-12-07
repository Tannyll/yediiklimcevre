export interface HeroSlide {
  readonly id: string;
  readonly index: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly label: string;
  readonly caption: string;
  readonly href: string;
}

export const heroSlidesData: readonly HeroSlide[] = [
  {
    id: "slide-cevre-yonetimi",
    index: "01",
    image: "/images/hero-forest.jpg",
    imageAlt: "Doğal orman ekosistemi ve sürdürülebilir çevre yönetimi",
    label: "Çevre Danışmanlık & Müşavirlik",
    caption: "İstanbul merkezli koordinasyon ile Türkiye'nin yedi bölgesinde saha hizmeti",
    href: "/hizmetlerimiz/cevre-danismanlik-ve-yonetim",
  },
  {
    id: "slide-ced-enerji",
    index: "02",
    image: "/images/energy-wind.jpg",
    imageAlt: "Rüzgar enerjisi yatırımları ve ÇED süreç yönetimi",
    label: "ÇED & Proje Tanıtım Dosyası",
    caption: "Enerji ve sanayi yatırımlarında ön fizibiliteden işletme dönemi izlemeye tam takip",
    href: "/hizmetlerimiz/ced-raporu-ve-proje-tanitim-dosyasi",
  },
  {
    id: "slide-sanayi-izin",
    index: "03",
    image: "/images/solar-facility.jpg",
    imageAlt: "Sürdürülebilir tesisler, çevre izinleri ve karbon yönetimi",
    label: "Çevre İzinleri, GSM & Karbon",
    caption: "GFB, Çevre İzin/Lisans, GSM ruhsatı ve AB SKDM (CBAM) uyum çözümleri",
    href: "/hizmetlerimiz/cevre-izin-ve-lisans-surecleri",
  },
];
