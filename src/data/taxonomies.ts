import type { ArticleCategory, CertificationItem, ProjectSector } from "@/types/domain";

export const PROJECT_SECTORS: readonly ProjectSector[] = [
  "Enerji ve Yenilenebilir",
  "Sanayi ve Üretim",
  "Altyapı ve Lojistik",
  "Madencilik ve Hammadde",
  "Gıda ve Tarım",
];

export const ARTICLE_CATEGORIES: readonly ArticleCategory[] = [
  "Mevzuat Güncellemesi",
  "Sürdürülebilirlik ve İklim",
  "ÇED ve İzin Süreçleri",
  "Atık Yönetimi",
];

export const CERTIFICATION_CATEGORIES: readonly CertificationItem["category"][] = [
  "Bakanlık Yetkisi",
  "Yönetim Sistemi",
  "Mesleki Kayıt",
];

export const CERTIFICATION_STATUSES: readonly CertificationItem["status"][] = [
  "Aktif",
  "Süreç Takibinde",
];
