"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { PANEL_PATHS } from "@/lib/auth/paths";
import {
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/auth/password";
import {
  checkLoginRateLimit,
  clearLoginAttempts,
  recordFailedLoginAttempt,
} from "@/lib/auth/rate-limit";
import {
  clearAdminSessionCookie,
  requireAdminSession,
  setAdminSessionCookie,
} from "@/lib/auth/session";
import {
  CACHE_TAGS,
  dynamicContentRepository,
} from "@/lib/repositories/content-repository";
import { certificationRepository } from "@/lib/repositories/certification-repository";
import { contactRequestRepository } from "@/lib/repositories/contact-request-repository";
import { heroSlidesRepository } from "@/lib/repositories/hero-slides-repository";
import { settingsRepository } from "@/lib/repositories/settings-repository";
import {
  parseArticleFormData,
  parseCertificationFormData,
  parseHeroSlidesFormData,
  parseProjectFormData,
  parseSiteSettingsFormData,
} from "@/lib/validation/admin";
import type { ContactRequestStatus } from "@/types/domain";

export interface ActionFeedbackState {
  readonly error?: string;
  readonly success?: string;
}

async function getClientKey(): Promise<string> {
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return headerStore.get("x-real-ip") ?? "local";
}

export async function loginAction(
  _prevState: ActionFeedbackState,
  formData: FormData
): Promise<ActionFeedbackState> {
  if (!isAdminAuthConfigured()) {
    return {
      error:
        "Yönetici girişi henüz yapılandırılmadı. Sunucuda ADMIN_EMAIL ve ADMIN_PASSWORD_HASH ortam değişkenlerini tanımlayın.",
    };
  }

  const clientKey = await getClientKey();
  const rateCheck = checkLoginRateLimit(clientKey);
  if (!rateCheck.allowed) {
    return {
      error: `Çok fazla başarısız giriş denemesi yapıldı. Lütfen ${rateCheck.retryAfterMinutes} dakika sonra tekrar deneyin.`,
    };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const isValid = verifyAdminCredentials(email, password);
  if (!isValid) {
    recordFailedLoginAttempt(clientKey);
    return { error: "E-posta adresi veya şifre hatalı." };
  }

  clearLoginAttempts(clientKey);
  await setAdminSessionCookie({ email: email.toLowerCase(), role: "admin" });
  redirect(PANEL_PATHS.root);
}

export async function logoutAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect(PANEL_PATHS.login);
}

function revalidateProjectRoutes(): void {
  revalidateTag(CACHE_TAGS.projects);
  revalidatePath("/");
  revalidatePath("/projeler");
  revalidatePath("/hizmetlerimiz", "layout");
  revalidatePath(PANEL_PATHS.root);
  revalidatePath(PANEL_PATHS.projects);
  revalidatePath("/sitemap.xml");
}

function revalidateArticleRoutes(slug?: string): void {
  revalidateTag(CACHE_TAGS.articles);
  revalidatePath("/");
  revalidatePath("/mevzuat");
  if (slug) {
    revalidatePath(`/mevzuat/${slug}`);
  }
  revalidatePath(PANEL_PATHS.root);
  revalidatePath(PANEL_PATHS.articles);
  revalidatePath("/sitemap.xml");
}

export async function saveProjectAction(
  _prevState: ActionFeedbackState,
  formData: FormData
): Promise<ActionFeedbackState> {
  await requireAdminSession();

  const parsed = parseProjectFormData(formData);
  if (!parsed.ok || !parsed.data) {
    return { error: parsed.error ?? "Proje bilgileri doğrulanamadı." };
  }

  await dynamicContentRepository.upsertProject(parsed.data);
  revalidateProjectRoutes();
  redirect(PANEL_PATHS.projects);
}

export async function deleteProjectAction(projectId: string): Promise<void> {
  await requireAdminSession();
  if (!projectId.trim()) return;

  await dynamicContentRepository.deleteProject(projectId.trim());
  revalidateProjectRoutes();
}

export async function saveArticleAction(
  _prevState: ActionFeedbackState,
  formData: FormData
): Promise<ActionFeedbackState> {
  await requireAdminSession();

  const parsed = parseArticleFormData(formData);
  if (!parsed.ok || !parsed.data) {
    return { error: parsed.error ?? "Yayın bilgileri doğrulanamadı." };
  }

  await dynamicContentRepository.upsertArticle(
    parsed.data.article,
    parsed.data.previousSlug
  );
  revalidateArticleRoutes(parsed.data.article.slug);
  if (parsed.data.previousSlug && parsed.data.previousSlug !== parsed.data.article.slug) {
    revalidateArticleRoutes(parsed.data.previousSlug);
  }
  redirect(PANEL_PATHS.articles);
}

export async function deleteArticleAction(slug: string): Promise<void> {
  await requireAdminSession();
  if (!slug.trim()) return;

  await dynamicContentRepository.deleteArticle(slug.trim());
  revalidateArticleRoutes(slug.trim());
}

export async function updateContactRequestStatusAction(
  id: string,
  status: ContactRequestStatus
): Promise<void> {
  await requireAdminSession();
  if (!id.trim()) return;

  await contactRequestRepository.updateStatus(id.trim(), status);
  revalidatePath(PANEL_PATHS.root);
  revalidatePath(PANEL_PATHS.requests);
}

export async function deleteContactRequestAction(id: string): Promise<void> {
  await requireAdminSession();
  if (!id.trim()) return;

  await contactRequestRepository.delete(id.trim());
  revalidatePath(PANEL_PATHS.root);
  revalidatePath(PANEL_PATHS.requests);
}

export async function saveSiteSettingsAction(
  _prevState: ActionFeedbackState,
  formData: FormData
): Promise<ActionFeedbackState> {
  await requireAdminSession();

  const parsed = parseSiteSettingsFormData(formData);
  if (!parsed.ok || !parsed.data) {
    return { error: parsed.error ?? "Ayarlar doğrulanamadı." };
  }

  await settingsRepository.saveContactSettings(parsed.data);
  revalidateTag(CACHE_TAGS.settings);
  revalidatePath("/", "layout");
  revalidatePath("/iletisim");
  revalidatePath("/hakkimizda");
  revalidatePath(PANEL_PATHS.settings);

  return {
    success: "Kurumsal iletişim bilgileri güncellendi ve canlı siteye yansıtıldı.",
  };
}

function revalidateCertificationRoutes(): void {
  revalidateTag(CACHE_TAGS.certifications);
  revalidatePath("/");
  revalidatePath("/hakkimizda");
  revalidatePath(PANEL_PATHS.root);
  revalidatePath(PANEL_PATHS.certifications);
}

export async function saveCertificationAction(
  _prevState: ActionFeedbackState,
  formData: FormData
): Promise<ActionFeedbackState> {
  await requireAdminSession();

  const parsed = parseCertificationFormData(formData);
  if (!parsed.ok || !parsed.data) {
    return { error: parsed.error ?? "Belge bilgileri doğrulanamadı." };
  }

  await certificationRepository.upsert(parsed.data);
  revalidateCertificationRoutes();
  redirect(PANEL_PATHS.certifications);
}

export async function deleteCertificationAction(id: string): Promise<void> {
  await requireAdminSession();
  if (!id.trim()) return;

  await certificationRepository.delete(id.trim());
  revalidateCertificationRoutes();
}

export async function saveHeroSlidesAction(
  _prevState: ActionFeedbackState,
  formData: FormData
): Promise<ActionFeedbackState> {
  await requireAdminSession();

  const parsed = parseHeroSlidesFormData(formData);
  if (!parsed.ok || !parsed.data) {
    return { error: parsed.error ?? "Vitrin bilgileri doğrulanamadı." };
  }

  await heroSlidesRepository.save(parsed.data);
  revalidateTag(CACHE_TAGS.heroSlides);
  revalidatePath("/");
  revalidatePath(PANEL_PATHS.heroSlides);

  return {
    success: "Ana sayfa vitrin görselleri güncellendi ve canlıya yansıtıldı.",
  };
}
