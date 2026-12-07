import type { ContactFormErrors, ContactFormPayload } from "@/types/domain";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGIT_MIN = 10;

export function validateContactPayload(payload: ContactFormPayload): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (payload.fullName.trim().length < 3) {
    errors.fullName = "Lütfen adınızı ve soyadınızı en az 3 karakter olarak giriniz.";
  }

  if (payload.companyName.trim().length < 2) {
    errors.companyName = "Lütfen firma veya tesis adını belirtiniz.";
  }

  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = "Lütfen geçerli bir kurumsal e-posta adresi giriniz.";
  }

  const digitsOnly = payload.phone.replace(/\D/g, "");
  if (digitsOnly.length < PHONE_DIGIT_MIN) {
    errors.phone = "Lütfen en az 10 haneli geçerli bir telefon numarası giriniz.";
  }

  if (!payload.serviceSlug.trim()) {
    errors.serviceSlug = "Lütfen destek almak istediğiniz hizmet alanını seçiniz.";
  }

  if (payload.message.trim().length < 15) {
    errors.message = "Tesisiniz veya projeniz hakkında en az 15 karakterlik kısa bir bilgi paylaşınız.";
  }

  if (!payload.kvkkAccepted) {
    errors.kvkkAccepted = "Devam edebilmek için KVKK aydınlatma onayını işaretlemeniz gerekir.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
