import type { NavItem } from "@/types/domain";

export const siteConfig = {
  brandName: "Yedi İklim Çevre Danışmanlık",
  legalName: "Yedi İklim Çevre Danışmanlık Limited Şirketi",
  shortName: "Yedi İklim",
  domain: "yediiklimcevre.com",
  url: "https://yediiklimcevre.com",
  tagline: "Çevre Danışmanlık, Mühendislik ve Mevzuat Yönetimi",
  description:
    "Yedi İklim Çevre Danışmanlık Limited Şirketi; sanayi tesisleri ve yatırımlar için ÇED, çevre izin-lisans, GSM ruhsatı, sıfır atık ve karbon ayak izi alanlarında mühendislik ve müşavirlik hizmetleri sunar.",
  registry: {
    chamber: "İstanbul Ticaret Odası (İTO)",
    taxOffice: "Atışalanı Vergi Dairesi",
    taxNumber: "946 058 3726",
    sector: "Çevre Mühendisliği, Danışmanlık ve Müşavirlik",
  },
  contact: {
    phone: "+90 542 311 88 54",
    phoneHref: "tel:+905423118854",
    whatsapp: "+90 542 311 88 54",
    whatsappHref:
      "https://wa.me/905423118854?text=Merhaba%2C%20Yedi%20%C4%B0klim%20%C3%87evre%20Dan%C4%B1%C5%9Fmanl%C4%B1k%20hizmetleri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    email: "info@yediiklimcevre.com",
    emailHref: "mailto:info@yediiklimcevre.com",
    workingHours: "Pazartesi – Cuma, 08:30 – 18:00",
    headquarters: {
      title: "Merkez Ofis",
      addressLine1: "Oruçreis Mah. Tekstilkent Cad. Tekstilkent A18 Blok",
      addressLine2: "No: 10 L İç Kapı No: 209, Esenler / İSTANBUL",
      fullAddress:
        "Oruçreis Mah. Tekstilkent Cad. Tekstilkent A18 Blok No: 10 L İç Kapı No: 209 Esenler / İSTANBUL",
    },
    serviceCoverage: "İstanbul merkezli koordinasyon ile Türkiye'nin yedi bölgesinde saha hizmeti",
  },
  navigation: [
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
    { label: "Projeler", href: "/projeler" },
    { label: "Mevzuat", href: "/mevzuat" },
    { label: "İletişim", href: "/iletisim" },
  ] satisfies readonly NavItem[],
} as const;
