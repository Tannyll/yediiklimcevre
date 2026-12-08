"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";
import type { ContactFormErrors, ContactFormPayload, ServiceItem } from "@/types/domain";
import { submitContactRequestAction } from "@/lib/actions/public-actions";
import { validateContactPayload } from "@/lib/validation/contact";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface ContactFormProps {
  readonly services: readonly ServiceItem[];
  readonly initialServiceSlug?: string;
}

function createInitialState(initialServiceSlug = ""): ContactFormPayload {
  return {
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    serviceSlug: initialServiceSlug,
    message: "",
    kvkkAccepted: false,
  };
}

const INPUT_CLASS =
  "w-full bg-paper border border-hairline px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/75 rounded-xs focus:border-forest-900 focus:outline-none transition-colors";

export function ContactForm({ services, initialServiceSlug = "" }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [formState, setFormState] = useState<ContactFormPayload>(() =>
    createInitialState(initialServiceSlug)
  );
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const querySlug = searchParams.get("hizmet");
    if (querySlug && services.some((service) => service.slug === querySlug)) {
      setFormState((prev) => (prev.serviceSlug ? prev : { ...prev, serviceSlug: querySlug }));
    }
  }, [searchParams, services]);

  const updateField = <K extends keyof ContactFormPayload>(
    key: K,
    value: ContactFormPayload[K]
  ) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (generalError) setGeneralError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const clientValidation = validateContactPayload(formState);
    if (!clientValidation.isValid) {
      setErrors(clientValidation.errors);
      return;
    }

    startTransition(async () => {
      const result = await submitContactRequestAction(formState, honeypot);
      if (!result.ok) {
        if (result.errors) setErrors(result.errors);
        if (result.generalError) setGeneralError(result.generalError);
        return;
      }

      setErrors({});
      setGeneralError(null);
      setSubmittedRef(result.referenceCode ?? "YK-ONAY");
    });
  };

  if (submittedRef) {
    return (
      <div className="border border-forest-900/25 bg-paper p-8 sm:p-10 rounded-xs space-y-5">
        <div className="flex items-center gap-3 text-leaf-600">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="tabular-meta text-xs uppercase tracking-[0.16em]">
            Başvuru Kaydı Alındı · {submittedRef}
          </span>
        </div>
        <h3 className="font-editorial text-3xl text-forest-900">
          Teknik değerlendirme talebiniz bize ulaştı.
        </h3>
        <p className="text-sm leading-relaxed text-ink-700">
          Sayın <strong className="font-medium text-ink-900">{formState.fullName}</strong>,{" "}
          <strong className="font-medium text-ink-900">{formState.companyName}</strong> için
          ilettiğiniz bilgiler ilgili çevre mühendisimize yönlendirilmiştir. En geç 1 iş günü içinde{" "}
          <span className="tabular-meta text-forest-900">{formState.email}</span> üzerinden dönüş
          sağlanacaktır.
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setSubmittedRef(null);
              setFormState(createInitialState(""));
            }}
          >
            Yeni Talep Oluştur
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-hairline bg-paper p-7 sm:p-10 rounded-xs space-y-6"
    >
      {/* Hidden honeypot field to block automated form bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Web sitesi</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="border-b border-hairline pb-5 space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
          Ön Değerlendirme ve İletişim Formu
        </p>
        <h2 className="font-editorial text-2xl sm:text-3xl text-forest-900">
          Tesisiniz veya projeniz hakkında bilgi paylaşın
        </h2>
      </div>

      {generalError ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800 rounded-xs"
        >
          {generalError}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-fullName" className="block text-xs font-medium text-ink-900">
            Ad Soyad <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            value={formState.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Örn. Ahmet Yılmaz"
            className={cn(INPUT_CLASS, errors.fullName && "border-red-700")}
          />
          {errors.fullName ? (
            <p className="text-xs text-red-700">{errors.fullName}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-companyName" className="block text-xs font-medium text-ink-900">
            Firma / Tesis Adı <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-companyName"
            type="text"
            autoComplete="organization"
            value={formState.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            placeholder="Örn. Marmara Metal Sanayi A.Ş."
            className={cn(INPUT_CLASS, errors.companyName && "border-red-700")}
          />
          {errors.companyName ? (
            <p className="text-xs text-red-700">{errors.companyName}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-medium text-ink-900">
            Kurumsal E-Posta <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={formState.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="ad.soyad@firma.com.tr"
            className={cn(INPUT_CLASS, errors.email && "border-red-700")}
          />
          {errors.email ? <p className="text-xs text-red-700">{errors.email}</p> : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-xs font-medium text-ink-900">
            Telefon Numarası <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={formState.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+90 (5XX) XXX XX XX"
            className={cn(INPUT_CLASS, errors.phone && "border-red-700")}
          />
          {errors.phone ? <p className="text-xs text-red-700">{errors.phone}</p> : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-service" className="block text-xs font-medium text-ink-900">
          İlgilenilen Hizmet Alanı <span className="text-gold-600">*</span>
        </label>
        <select
          id="contact-service"
          value={formState.serviceSlug}
          onChange={(e) => updateField("serviceSlug", e.target.value)}
          className={cn(INPUT_CLASS, errors.serviceSlug && "border-red-700")}
        >
          <option value="">Hizmet alanı seçiniz...</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.index} — {service.title}
            </option>
          ))}
          <option value="genel-danismanlik">Genel Mevzuat ve Kapsam Değerlendirmesi</option>
        </select>
        {errors.serviceSlug ? (
          <p className="text-xs text-red-700">{errors.serviceSlug}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-medium text-ink-900">
          Proje / Tesis Özeti <span className="text-gold-600">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={formState.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Tesisin bulunduğu il/ilçe, faaliyet konusu, mevcut ÇED veya çevre izni durumu hakkında kısa bilgi paylaşabilirsiniz."
          className={cn(INPUT_CLASS, "resize-y", errors.message && "border-red-700")}
        />
        {errors.message ? <p className="text-xs text-red-700">{errors.message}</p> : null}
      </div>

      <div className="space-y-2 pt-1">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formState.kvkkAccepted}
            onChange={(e) => updateField("kvkkAccepted", e.target.checked)}
            className="mt-1 h-4 w-4 accent-forest-900 rounded-xs"
          />
          <span className="text-xs leading-relaxed text-ink-700">
            6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, paylaştığım iletişim
            bilgilerinin yalnızca teknik değerlendirme ve tekliflendirme amacıyla Yedi İklim Çevre
            Danışmanlık tarafından işlenmesini onaylıyorum.
          </span>
        </label>
        {errors.kvkkAccepted ? (
          <p className="text-xs text-red-700">{errors.kvkkAccepted}</p>
        ) : null}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-hairline">
        <p className="text-xs text-ink-500">Ortalama teknik dönüş süresi: 1 iş günü</p>
        <Button type="submit" variant="primary" size="lg" disabled={isPending}>
          <span>{isPending ? "Gönderiliyor..." : "Talebi Gönder"}</span>
          <Send className="h-4 w-4 text-gold-300" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
