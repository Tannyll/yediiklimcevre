"use client";

import { useActionState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { saveSiteSettingsAction, type ActionFeedbackState } from "@/lib/actions/panel-actions";
import type { SiteContactSettings } from "@/types/domain";
import { Button } from "@/components/ui/Button";

const INPUT_CLASS =
  "w-full bg-paper border border-hairline px-3.5 py-2.5 text-sm text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none";

interface SettingsFormProps {
  readonly settings: SiteContactSettings;
}

const INITIAL_STATE: ActionFeedbackState = {};

export function SettingsForm({ settings }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(saveSiteSettingsAction, INITIAL_STATE);

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      {state.error ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 rounded-xs"
        >
          {state.error}
        </div>
      ) : null}

      {state.success ? (
        <div
          role="status"
          className="flex items-center gap-2.5 border border-sage-200 bg-sage-50 px-4 py-3 text-sm text-forest-900 rounded-xs"
        >
          <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0" aria-hidden="true" />
          <span>{state.success}</span>
        </div>
      ) : null}

      <div className="bg-paper border border-hairline p-6 sm:p-8 rounded-xs space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="set-phone" className="block text-xs font-semibold text-ink-900">
              Telefon Numarası
            </label>
            <input
              id="set-phone"
              name="phone"
              type="text"
              defaultValue={settings.phone}
              placeholder="+90 542 311 88 54"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="set-whatsapp" className="block text-xs font-semibold text-ink-900">
              WhatsApp Hattı
            </label>
            <input
              id="set-whatsapp"
              name="whatsapp"
              type="text"
              defaultValue={settings.whatsapp}
              placeholder="+90 542 311 88 54"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="set-email" className="block text-xs font-semibold text-ink-900">
              Kurumsal E-Posta *
            </label>
            <input
              id="set-email"
              name="email"
              type="email"
              required
              defaultValue={settings.email}
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="set-hours" className="block text-xs font-semibold text-ink-900">
              Çalışma Saatleri *
            </label>
            <input
              id="set-hours"
              name="workingHours"
              type="text"
              required
              defaultValue={settings.workingHours}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-hairline">
          <label htmlFor="set-addr1" className="block text-xs font-semibold text-ink-900">
            Merkez Ofis Adres — Satır 1 *
          </label>
          <input
            id="set-addr1"
            name="addressLine1"
            type="text"
            required
            defaultValue={settings.addressLine1}
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="set-addr2" className="block text-xs font-semibold text-ink-900">
            Merkez Ofis Adres — Satır 2 (İlçe / İl) *
          </label>
          <input
            id="set-addr2"
            name="addressLine2"
            type="text"
            required
            defaultValue={settings.addressLine2}
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="set-coverage" className="block text-xs font-semibold text-ink-900">
            Saha Hizmet Kapsamı Metni
          </label>
          <input
            id="set-coverage"
            name="serviceCoverage"
            type="text"
            defaultValue={settings.serviceCoverage}
            className={INPUT_CLASS}
          />
        </div>

        <div className="pt-4 border-t border-hairline flex justify-end">
          <Button type="submit" variant="primary" size="md" disabled={isPending}>
            <Save className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>{isPending ? "Kaydediliyor..." : "Ayarları Kaydet"}</span>
          </Button>
        </div>
      </div>
    </form>
  );
}
