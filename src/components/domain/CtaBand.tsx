import { ArrowUpRight } from "lucide-react";
import { settingsRepository } from "@/lib/repositories/settings-repository";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface CtaBandProps {
  readonly eyebrow?: string;
  readonly title?: string;
  readonly description?: string;
  readonly primaryLabel?: string;
  readonly primaryHref?: string;
}

export async function CtaBand({
  eyebrow = "İletişim ve Ön Değerlendirme",
  title = "Tesisinizin çevre mevzuatı yükümlülüklerini birlikte netleştirelim.",
  description = "Çevre danışmanlığı, ÇED görüşü, çevre izni veya GSM ruhsat süreçleriniz hakkında bilgi almak için İstanbul merkez ofisimizle iletişime geçebilirsiniz.",
  primaryLabel = "İletişim Formuna Git",
  primaryHref = "/iletisim",
}: CtaBandProps) {
  const contact = await settingsRepository.getContactSettings();

  return (
    <section className="bg-paper py-16 md:py-20 border-t border-hairline">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center bg-sage-50 border border-hairline p-8 sm:p-12 rounded-xs">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
              {eyebrow}
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl leading-[1.14] text-forest-900">
              {title}
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-700 max-w-2xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
            <ActionLink
              href={primaryHref}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto lg:w-full"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-gold-300" aria-hidden="true" />
            </ActionLink>
            {contact.whatsappHref ? (
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-forest-900 bg-paper border border-hairline hover:border-forest-900/40 transition-colors rounded-xs w-full sm:w-auto lg:w-full"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf-600" />
                <span>{contact.whatsapp}</span>
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
