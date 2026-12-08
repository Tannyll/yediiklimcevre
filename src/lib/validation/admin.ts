import {
  ARTICLE_CATEGORIES,
  CERTIFICATION_CATEGORIES,
  CERTIFICATION_STATUSES,
  PROJECT_SECTORS,
} from "@/data/taxonomies";
import type { HeroSlide } from "@/data/hero-slides";
import type {
  ArticleCategory,
  ArticleItem,
  ArticleSection,
  CertificationItem,
  ProjectItem,
  ProjectSector,
  SiteContactSettings,
} from "@/types/domain";

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: "c",
  Ç: "c",
  ğ: "g",
  Ğ: "g",
  ı: "i",
  İ: "i",
  ö: "o",
  Ö: "o",
  ş: "s",
  Ş: "s",
  ü: "u",
  Ü: "u",
};

export function slugifyTurkish(value: string): string {
  return value
    .trim()
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (char) => TURKISH_CHAR_MAP[char] ?? char)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export interface ValidationOutcome<T> {
  readonly ok: boolean;
  readonly data?: T;
  readonly error?: string;
}

export function parseProjectFormData(formData: FormData): ValidationOutcome<ProjectItem> {
  const existingId = String(formData.get("id") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const clientType = String(formData.get("clientType") ?? "").trim();
  const sectorRaw = String(formData.get("sector") ?? "").trim() as ProjectSector;
  const location = String(formData.get("location") ?? "").trim();
  const year = String(formData.get("year") ?? "").trim();
  const scopeSummary = String(formData.get("scopeSummary") ?? "").trim();
  const outcome = String(formData.get("outcome") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim() || "/images/grid-infrastructure.jpg";
  const imageAlt = String(formData.get("imageAlt") ?? "").trim() || title;
  const featured = formData.get("featured") === "on";
  const published = formData.get("published") !== "draft";
  const serviceSlugs = formData
    .getAll("serviceSlugs")
    .map((v) => String(v).trim())
    .filter(Boolean);

  if (title.length < 5) {
    return { ok: false, error: "Proje başlığı en az 5 karakter olmalıdır." };
  }
  if (clientType.length < 2) {
    return { ok: false, error: "Müşteri / tesis türünü belirtiniz." };
  }
  if (!PROJECT_SECTORS.includes(sectorRaw)) {
    return { ok: false, error: "Lütfen geçerli bir sektör seçiniz." };
  }
  if (location.length < 2) {
    return { ok: false, error: "Lokasyon (İl / İlçe) bilgisi zorunludur." };
  }
  if (!/^\d{4}$/.test(year)) {
    return { ok: false, error: "Yıl 4 haneli olarak girilmelidir (örn. 2026)." };
  }
  if (scopeSummary.length < 15) {
    return { ok: false, error: "Kapsam özeti en az 15 karakter olmalıdır." };
  }
  if (outcome.length < 10) {
    return { ok: false, error: "Teknik sonuç açıklaması en az 10 karakter olmalıdır." };
  }
  if (!isSafeImageUrl(image)) {
    return {
      ok: false,
      error: "Görsel yolu '/' ile başlamalı veya geçerli bir https:// bağlantısı olmalıdır.",
    };
  }

  const generatedId = existingId || `prj-${slugifyTurkish(title).slice(0, 42)}-${Date.now().toString(36).slice(-4)}`;
  const code = String(formData.get("code") ?? "").trim() || `PRJ-${year.slice(-2)}`;

  return {
    ok: true,
    data: {
      id: generatedId,
      code,
      title,
      clientType,
      sector: sectorRaw,
      location,
      year,
      serviceSlugs,
      scopeSummary,
      outcome,
      image,
      imageAlt,
      featured,
      published,
    },
  };
}

export function parseArticleFormData(
  formData: FormData
): ValidationOutcome<{ article: ArticleItem; previousSlug?: string }> {
  const previousSlug = String(formData.get("previousSlug") ?? "").trim() || undefined;
  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const categoryRaw = String(formData.get("category") ?? "").trim() as ArticleCategory;
  const publishedAt = String(formData.get("publishedAt") ?? "").trim();
  const readTime = String(formData.get("readTime") ?? "").trim() || "5 dk okuma";
  const regulationRef = String(formData.get("regulationRef") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const keyTakeawaysRaw = String(formData.get("keyTakeaways") ?? "");
  const sectionsJsonRaw = String(formData.get("sectionsJson") ?? "[]");
  const published = formData.get("published") !== "draft";

  if (title.length < 8) {
    return { ok: false, error: "Yayın başlığı en az 8 karakter olmalıdır." };
  }
  if (!ARTICLE_CATEGORIES.includes(categoryRaw)) {
    return { ok: false, error: "Lütfen geçerli bir mevzuat kategorisi seçiniz." };
  }
  if (publishedAt.length < 4) {
    return { ok: false, error: "Yayın tarihini belirtiniz (örn. 08 Aralık 2026)." };
  }
  if (regulationRef.length < 3) {
    return { ok: false, error: "İlgili yönetmelik veya standart referansını giriniz." };
  }
  if (excerpt.length < 20) {
    return { ok: false, error: "Kısa özet en az 20 karakter olmalıdır." };
  }

  const slug = slugifyTurkish(slugInput || title);
  if (slug.length < 4) {
    return { ok: false, error: "Geçerli bir URL bağlantısı (slug) oluşturulamadı." };
  }

  const keyTakeaways = keyTakeawaysRaw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (keyTakeaways.length === 0) {
    return { ok: false, error: "En az bir adet öne çıkan teknik nokta ekleyiniz." };
  }

  let parsedSections: ArticleSection[] = [];
  try {
    const raw = JSON.parse(sectionsJsonRaw) as Array<{
      heading?: string;
      paragraphsText?: string;
      bulletsText?: string;
    }>;

    parsedSections = raw
      .map((sec) => {
        const heading = String(sec.heading ?? "").trim();
        const paragraphs = String(sec.paragraphsText ?? "")
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        const bullets = String(sec.bulletsText ?? "")
          .split("\n")
          .map((b) => b.trim())
          .filter(Boolean);

        return {
          heading,
          paragraphs,
          ...(bullets.length > 0 ? { bullets } : {}),
        };
      })
      .filter((sec) => sec.heading.length > 0 && sec.paragraphs.length > 0);
  } catch {
    return { ok: false, error: "İçerik bölümleri işlenirken bir hata oluştu." };
  }

  if (parsedSections.length === 0) {
    return {
      ok: false,
      error: "En az bir başlık ve paragraf içeren içerik bölümü ekleyiniz.",
    };
  }

  const code =
    String(formData.get("code") ?? "").trim() ||
    `MVZ-${new Date().getFullYear()}`;

  return {
    ok: true,
    data: {
      previousSlug,
      article: {
        slug,
        code,
        title,
        category: categoryRaw,
        publishedAt,
        readTime,
        regulationRef,
        excerpt,
        keyTakeaways,
        sections: parsedSections,
        published,
      },
    },
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function parseSiteSettingsFormData(
  formData: FormData
): ValidationOutcome<SiteContactSettings> {
  const phone = String(formData.get("phone") ?? "").trim();
  const whatsapp = String(formData.get("whatsapp") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const workingHours = String(formData.get("workingHours") ?? "").trim();
  const addressLine1 = String(formData.get("addressLine1") ?? "").trim();
  const addressLine2 = String(formData.get("addressLine2") ?? "").trim();
  const serviceCoverage = String(formData.get("serviceCoverage") ?? "").trim();

  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Lütfen geçerli bir kurumsal e-posta adresi giriniz." };
  }
  if (addressLine1.length < 5 || addressLine2.length < 5) {
    return { ok: false, error: "Merkez ofis adres satırları boş bırakılamaz." };
  }
  if (workingHours.length < 4) {
    return { ok: false, error: "Çalışma saatleri bilgisini giriniz." };
  }

  return {
    ok: true,
    data: {
      phone,
      whatsapp,
      email,
      workingHours,
      addressLine1,
      addressLine2,
      serviceCoverage:
        serviceCoverage ||
        "İstanbul merkezli koordinasyon ile Türkiye'nin yedi bölgesinde saha hizmeti",
    },
  };
}

export function parseCertificationFormData(
  formData: FormData
): ValidationOutcome<CertificationItem> {
  const existingId = String(formData.get("id") ?? "").trim();
  const code = String(formData.get("code") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const authority = String(formData.get("authority") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() as CertificationItem["category"];
  const status = String(formData.get("status") ?? "").trim() as CertificationItem["status"];
  const summary = String(formData.get("summary") ?? "").trim();
  const legalBasis = String(formData.get("legalBasis") ?? "").trim();
  const documentUrl = String(formData.get("documentUrl") ?? "").trim();
  const scopeDetailsRaw = String(formData.get("scopeDetails") ?? "");

  if (code.length < 2) {
    return { ok: false, error: "Belge / standart kodu zorunludur (örn. ISO 14001:2015)." };
  }
  if (title.length < 5) {
    return { ok: false, error: "Belge başlığı en az 5 karakter olmalıdır." };
  }
  if (authority.length < 3) {
    return { ok: false, error: "Veren kurum veya standart otoritesini giriniz." };
  }
  if (!CERTIFICATION_CATEGORIES.includes(category)) {
    return { ok: false, error: "Lütfen geçerli bir belge kategorisi seçiniz." };
  }
  if (!CERTIFICATION_STATUSES.includes(status)) {
    return { ok: false, error: "Lütfen geçerli bir belge durumu seçiniz." };
  }
  if (summary.length < 15) {
    return { ok: false, error: "Kısa açıklama en az 15 karakter olmalıdır." };
  }
  if (legalBasis.length < 3) {
    return { ok: false, error: "Yasal dayanak veya standart referansı zorunludur." };
  }

  const scopeDetails = scopeDetailsRaw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (scopeDetails.length === 0) {
    return { ok: false, error: "En az bir adet hizmet/yetkinlik kapsam maddesi giriniz." };
  }

  if (documentUrl && !isSafeImageUrl(documentUrl)) {
    return {
      ok: false,
      error: "Belge dosyası bağlantısı '/' ile başlamalı veya geçerli bir https:// URL olmalıdır.",
    };
  }

  const id =
    existingId ||
    `cert-${slugifyTurkish(code || title).slice(0, 32)}-${Date.now().toString(36).slice(-4)}`;

  return {
    ok: true,
    data: {
      id,
      code,
      title,
      authority,
      category,
      status,
      summary,
      scopeDetails,
      legalBasis,
      ...(documentUrl ? { documentUrl } : {}),
    },
  };
}

export function parseHeroSlidesFormData(
  formData: FormData
): ValidationOutcome<readonly HeroSlide[]> {
  const rawJson = String(formData.get("slidesJson") ?? "[]");

  let parsed: Array<Partial<HeroSlide>>;
  try {
    const data = JSON.parse(rawJson);
    if (!Array.isArray(data)) {
      return { ok: false, error: "Vitrin verisi geçersiz formatta." };
    }
    parsed = data as Array<Partial<HeroSlide>>;
  } catch {
    return { ok: false, error: "Vitrin verisi işlenemedi." };
  }

  if (parsed.length === 0 || parsed.length > 6) {
    return { ok: false, error: "Ana sayfa vitrininde 1 ile 6 arasında görsel bulunmalıdır." };
  }

  const normalized: HeroSlide[] = [];
  for (let i = 0; i < parsed.length; i += 1) {
    const item = parsed[i];
    const label = String(item.label ?? "").trim();
    const caption = String(item.caption ?? "").trim();
    const image = String(item.image ?? "").trim();
    const imageAlt = String(item.imageAlt ?? "").trim() || label;
    const href = String(item.href ?? "/hizmetlerimiz").trim();

    if (label.length < 3) {
      return { ok: false, error: `${i + 1}. slayt için başlık en az 3 karakter olmalıdır.` };
    }
    if (caption.length < 8) {
      return { ok: false, error: `${i + 1}. slayt için açıklama en az 8 karakter olmalıdır.` };
    }
    if (!isSafeImageUrl(image)) {
      return {
        ok: false,
        error: `${i + 1}. slayt görseli geçerli bir '/' yolu veya https:// bağlantısı olmalıdır.`,
      };
    }
    if (!href.startsWith("/") || href.startsWith("//")) {
      return {
        ok: false,
        error: `${i + 1}. slayt yönlendirme bağlantısı '/' ile başlayan site içi bir yol olmalıdır.`,
      };
    }

    normalized.push({
      id: String(item.id || `slide-${i + 1}`),
      index: String(i + 1).padStart(2, "0"),
      image,
      imageAlt,
      label,
      caption,
      href,
    });
  }

  return { ok: true, data: normalized };
}
