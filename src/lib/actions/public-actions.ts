"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { PANEL_PATHS } from "@/lib/auth/paths";
import {
  checkLoginRateLimit,
  recordFailedLoginAttempt,
} from "@/lib/auth/rate-limit";
import { contactRequestRepository } from "@/lib/repositories/contact-request-repository";
import { validateContactPayload } from "@/lib/validation/contact";
import type { ContactFormErrors, ContactFormPayload } from "@/types/domain";

export interface SubmitContactResult {
  readonly ok: boolean;
  readonly referenceCode?: string;
  readonly errors?: ContactFormErrors;
  readonly generalError?: string;
}

async function getRequestKey(): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0]?.trim() : headerStore.get("x-real-ip");
  return `contact:${ip || "local"}`;
}

export async function submitContactRequestAction(
  payload: ContactFormPayload,
  honeypot = ""
): Promise<SubmitContactResult> {
  // Silent honeypot trap for automated spam bots
  if (honeypot.trim().length > 0) {
    return { ok: true, referenceCode: `YK-${new Date().getFullYear()}-0000` };
  }

  const rateKey = await getRequestKey();
  const rate = checkLoginRateLimit(rateKey);
  if (!rate.allowed) {
    return {
      ok: false,
      generalError: `Kısa sürede çok fazla talep gönderildi. Lütfen ${rate.retryAfterMinutes} dakika sonra tekrar deneyin.`,
    };
  }

  const validation = validateContactPayload(payload);
  if (!validation.isValid) {
    return { ok: false, errors: validation.errors };
  }

  recordFailedLoginAttempt(rateKey);

  try {
    const saved = await contactRequestRepository.create({
      fullName: payload.fullName.trim(),
      companyName: payload.companyName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      serviceSlug: payload.serviceSlug.trim(),
      message: payload.message.trim(),
    });

    revalidatePath(PANEL_PATHS.root);
    revalidatePath(PANEL_PATHS.requests);

    return {
      ok: true,
      referenceCode: saved.referenceCode,
    };
  } catch {
    return {
      ok: false,
      generalError:
        "Talebiniz kaydedilirken geçici bir sorun oluştu. Lütfen tekrar deneyin veya WhatsApp/e-posta üzerinden bize ulaşın.",
    };
  }
}
