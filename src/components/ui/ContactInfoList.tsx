import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/cn";

interface ContactInfoListProps {
  readonly tone?: "light" | "dark";
  readonly compact?: boolean;
  readonly showTaxInfo?: boolean;
}

export function ContactInfoList({
  tone = "light",
  compact = false,
  showTaxInfo = false,
}: ContactInfoListProps) {
  const isDark = tone === "dark";
  const labelClass = isDark ? "text-gold-300" : "text-ink-500";
  const textClass = isDark ? "text-alabaster" : "text-ink-900";
  const mutedClass = isDark ? "text-sage-200/80" : "text-ink-700";
  const iconClass = isDark ? "text-gold-400" : "text-forest-900";

  return (
    <ul className={cn("space-y-4", compact ? "text-xs" : "text-sm")}>
      <li className="flex items-start gap-3">
        <MapPin className={cn("h-4 w-4 mt-0.5 shrink-0", iconClass)} strokeWidth={1.6} />
        <div>
          <p className={cn("text-[11px] font-medium uppercase tracking-[0.1em] mb-0.5", labelClass)}>
            {siteConfig.contact.headquarters.title}
          </p>
          <p className={cn("leading-relaxed", mutedClass)}>
            {siteConfig.contact.headquarters.addressLine1}
            <br />
            {siteConfig.contact.headquarters.addressLine2}
          </p>
        </div>
      </li>

      {siteConfig.contact.phone ? (
        <li className="flex items-start gap-3">
          <Phone className={cn("h-4 w-4 mt-0.5 shrink-0", iconClass)} strokeWidth={1.6} />
          <div>
            <p className={cn("text-[11px] font-medium uppercase tracking-[0.1em] mb-0.5", labelClass)}>
              Telefon
            </p>
            <a
              href={siteConfig.contact.phoneHref}
              className={cn("hover:underline underline-offset-4 transition-colors", textClass)}
            >
              {siteConfig.contact.phone}
            </a>
          </div>
        </li>
      ) : null}

      {siteConfig.contact.whatsapp ? (
        <li className="flex items-start gap-3">
          <WhatsAppIcon className={cn("h-4 w-4 mt-0.5 shrink-0", iconClass)} />
          <div>
            <p className={cn("text-[11px] font-medium uppercase tracking-[0.1em] mb-0.5", labelClass)}>
              WhatsApp
            </p>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("hover:underline underline-offset-4 transition-colors", textClass)}
            >
              {siteConfig.contact.whatsapp}
            </a>
          </div>
        </li>
      ) : null}

      <li className="flex items-start gap-3">
        <Mail className={cn("h-4 w-4 mt-0.5 shrink-0", iconClass)} strokeWidth={1.6} />
        <div>
          <p className={cn("text-[11px] font-medium uppercase tracking-[0.1em] mb-0.5", labelClass)}>
            E-Posta
          </p>
          <a
            href={siteConfig.contact.emailHref}
            className={cn("hover:underline underline-offset-4 transition-colors", textClass)}
          >
            {siteConfig.contact.email}
          </a>
        </div>
      </li>

      {showTaxInfo ? (
        <li className="flex items-start gap-3">
          <Building2 className={cn("h-4 w-4 mt-0.5 shrink-0", iconClass)} strokeWidth={1.6} />
          <div>
            <p className={cn("text-[11px] font-medium uppercase tracking-[0.1em] mb-0.5", labelClass)}>
              Vergi Dairesi &amp; VKN
            </p>
            <p className={mutedClass}>
              {siteConfig.registry.taxOffice} —{" "}
              <span className="tabular-meta font-medium">{siteConfig.registry.taxNumber}</span>
            </p>
          </div>
        </li>
      ) : null}

      {!compact ? (
        <li className="flex items-start gap-3">
          <Clock className={cn("h-4 w-4 mt-0.5 shrink-0", iconClass)} strokeWidth={1.6} />
          <div>
            <p className={cn("text-[11px] font-medium uppercase tracking-[0.1em] mb-0.5", labelClass)}>
              Çalışma Saatleri
            </p>
            <p className={mutedClass}>{siteConfig.contact.workingHours}</p>
          </div>
        </li>
      ) : null}
    </ul>
  );
}
