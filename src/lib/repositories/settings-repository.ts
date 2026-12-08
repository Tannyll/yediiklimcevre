import { unstable_cache } from "next/cache";
import { siteConfig } from "@/data/site";
import { ensureDatabaseReady } from "@/lib/db/client";
import { CACHE_TAGS } from "@/lib/repositories/content-repository";
import type { SiteContactSettings } from "@/types/domain";

export interface ResolvedSiteContact extends SiteContactSettings {
  readonly phoneHref: string;
  readonly whatsappHref: string;
  readonly emailHref: string;
  readonly fullAddress: string;
}

const DEFAULT_SETTINGS: SiteContactSettings = {
  phone: siteConfig.contact.phone,
  whatsapp: siteConfig.contact.whatsapp,
  email: siteConfig.contact.email,
  workingHours: siteConfig.contact.workingHours,
  addressLine1: siteConfig.contact.headquarters.addressLine1,
  addressLine2: siteConfig.contact.headquarters.addressLine2,
  serviceCoverage: siteConfig.contact.serviceCoverage,
};

function toDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function resolveSiteContactLinks(settings: SiteContactSettings): ResolvedSiteContact {
  const phoneDigits = toDigits(settings.phone);
  const whatsappDigits = toDigits(settings.whatsapp);

  return {
    ...settings,
    phoneHref: phoneDigits ? `tel:+${phoneDigits}` : "",
    whatsappHref: whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=Merhaba%2C%20Yedi%20%C4%B0klim%20%C3%87evre%20Dan%C4%B1%C5%9Fmanl%C4%B1k%20hizmetleri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`
      : "",
    emailHref: settings.email ? `mailto:${settings.email}` : "",
    fullAddress: `${settings.addressLine1} ${settings.addressLine2}`.trim(),
  };
}

async function queryContactSettings(): Promise<SiteContactSettings> {
  try {
    const db = await ensureDatabaseReady();
    const res = await db.execute({
      sql: "SELECT value_json FROM site_settings WHERE key = 'contact' LIMIT 1",
      args: [],
    });
    const raw = res.rows[0]?.value_json;
    if (typeof raw !== "string") return DEFAULT_SETTINGS;

    const parsed = JSON.parse(raw) as Partial<SiteContactSettings>;
    return {
      phone: parsed.phone ?? DEFAULT_SETTINGS.phone,
      whatsapp: parsed.whatsapp ?? DEFAULT_SETTINGS.whatsapp,
      email: parsed.email ?? DEFAULT_SETTINGS.email,
      workingHours: parsed.workingHours ?? DEFAULT_SETTINGS.workingHours,
      addressLine1: parsed.addressLine1 ?? DEFAULT_SETTINGS.addressLine1,
      addressLine2: parsed.addressLine2 ?? DEFAULT_SETTINGS.addressLine2,
      serviceCoverage: parsed.serviceCoverage ?? DEFAULT_SETTINGS.serviceCoverage,
    };
  } catch (error) {
    console.error("[settings-repository] Settings read failed, using defaults:", error);
    return DEFAULT_SETTINGS;
  }
}

const getCachedContactSettings = unstable_cache(
  queryContactSettings,
  ["yediiklim-site-contact-settings"],
  {
    tags: [CACHE_TAGS.settings],
    revalidate: 3600,
  }
);

export interface SettingsRepository {
  getContactSettings(options?: { bypassCache?: boolean }): Promise<ResolvedSiteContact>;
  saveContactSettings(settings: SiteContactSettings): Promise<void>;
}

class LibsqlSettingsRepository implements SettingsRepository {
  async getContactSettings(options?: { bypassCache?: boolean }): Promise<ResolvedSiteContact> {
    const settings = options?.bypassCache
      ? await queryContactSettings()
      : await getCachedContactSettings();
    return resolveSiteContactLinks(settings);
  }

  async saveContactSettings(settings: SiteContactSettings): Promise<void> {
    const db = await ensureDatabaseReady();
    await db.execute({
      sql: `
        INSERT INTO site_settings (key, value_json, updated_at)
        VALUES ('contact', ?, ?)
        ON CONFLICT(key) DO UPDATE SET
          value_json = excluded.value_json,
          updated_at = excluded.updated_at
      `,
      args: [JSON.stringify(settings), new Date().toISOString()],
    });
  }
}

export const settingsRepository: SettingsRepository = new LibsqlSettingsRepository();
