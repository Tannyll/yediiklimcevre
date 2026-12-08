export type ServiceIconKey =
  | "shield-check"
  | "file-search"
  | "clipboard-check"
  | "building"
  | "recycle"
  | "leaf"
  | "activity";

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface StatMetric {
  readonly code: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface ProcessStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface ServiceItem {
  readonly slug: string;
  readonly index: string;
  readonly code: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly overview: string;
  readonly icon: ServiceIconKey;
  readonly image: string;
  readonly imageAlt: string;
  readonly scope: readonly string[];
  readonly regulations: readonly string[];
  readonly deliverables: readonly string[];
  readonly process: readonly ProcessStep[];
  readonly faqs: readonly FaqItem[];
}

export type ProjectSector =
  | "Enerji ve Yenilenebilir"
  | "Sanayi ve Üretim"
  | "Altyapı ve Lojistik"
  | "Madencilik ve Hammadde"
  | "Gıda ve Tarım";

export interface ProjectItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly clientType: string;
  readonly sector: ProjectSector;
  readonly location: string;
  readonly year: string;
  readonly serviceSlugs: readonly string[];
  readonly scopeSummary: string;
  readonly outcome: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly featured?: boolean;
  readonly published?: boolean;
}

export type ArticleCategory =
  | "Mevzuat Güncellemesi"
  | "Sürdürülebilirlik ve İklim"
  | "ÇED ve İzin Süreçleri"
  | "Atık Yönetimi";

export interface ArticleSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface ArticleItem {
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly category: ArticleCategory;
  readonly publishedAt: string;
  readonly readTime: string;
  readonly regulationRef: string;
  readonly excerpt: string;
  readonly keyTakeaways: readonly string[];
  readonly sections: readonly ArticleSection[];
  readonly published?: boolean;
}

export type ContactRequestStatus = "new" | "reviewed" | "completed" | "archived";

export interface ContactRequestItem {
  readonly id: string;
  readonly referenceCode: string;
  readonly fullName: string;
  readonly companyName: string;
  readonly email: string;
  readonly phone: string;
  readonly serviceSlug: string;
  readonly message: string;
  readonly status: ContactRequestStatus;
  readonly createdAt: string;
}

export interface SiteContactSettings {
  readonly phone: string;
  readonly whatsapp: string;
  readonly email: string;
  readonly workingHours: string;
  readonly addressLine1: string;
  readonly addressLine2: string;
  readonly serviceCoverage: string;
}

export interface CertificationItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly authority: string;
  readonly category: "Bakanlık Yetkisi" | "Yönetim Sistemi" | "Mesleki Kayıt";
  readonly status: "Aktif" | "Süreç Takibinde";
  readonly summary: string;
  readonly scopeDetails: readonly string[];
  readonly legalBasis: string;
  readonly documentUrl?: string;
}

export interface ContactFormPayload {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceSlug: string;
  message: string;
  kvkkAccepted: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormPayload, string>>;
