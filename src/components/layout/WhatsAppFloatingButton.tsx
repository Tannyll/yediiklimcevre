import { settingsRepository } from "@/lib/repositories/settings-repository";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export async function WhatsAppFloatingButton() {
  const contact = await settingsRepository.getContactSettings();
  if (!contact.whatsappHref) return null;

  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp üzerinden iletişime geç: ${contact.whatsapp}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-forest-900 text-alabaster border border-gold-400/50 px-4 py-3 shadow-lg hover:bg-forest-800 hover:border-gold-400 transition-colors rounded-xs"
    >
      <WhatsAppIcon className="h-4.5 w-4.5 text-gold-300 shrink-0" />
      <span className="hidden sm:inline text-xs font-medium tracking-[0.02em]">
        WhatsApp
      </span>
    </a>
  );
}
