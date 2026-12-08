import { requireAdminSession } from "@/lib/auth/session";
import { settingsRepository } from "@/lib/repositories/settings-repository";
import { Container } from "@/components/ui/Container";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdminSession();
  const settings = await settingsRepository.getContactSettings({ bypassCache: true });

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-6 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Kurumsal Ayarlar
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">
            İletişim ve Ofis Bilgileri
          </h1>
          <p className="text-sm text-ink-500">
            Burada yaptığınız değişiklikler alt bilgi (footer), iletişim sayfası ve WhatsApp
            butonlarında anında güncellenir.
          </p>
        </div>

        <SettingsForm settings={settings} />
      </Container>
    </section>
  );
}
