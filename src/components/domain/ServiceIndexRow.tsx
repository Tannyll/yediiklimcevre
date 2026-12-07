import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types/domain";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

interface ServiceIndexRowProps {
  readonly service: ServiceItem;
  readonly showRegulations?: boolean;
}

export function ServiceIndexRow({
  service,
  showRegulations = false,
}: ServiceIndexRowProps) {
  return (
    <Link
      href={`/hizmetlerimiz/${service.slug}`}
      className="group grid gap-5 py-7 md:grid-cols-12 md:items-start border-b border-hairline hover:bg-sage-50/80 transition-colors px-3 -mx-3 rounded-xs"
    >
      <div className="md:col-span-2 flex items-center gap-3">
        <span className="tabular-meta text-xs text-gold-600 font-medium">
          {service.index}
        </span>
        <span className="flex h-9 w-9 items-center justify-center border border-hairline bg-paper text-forest-900 group-hover:border-forest-900 group-hover:bg-forest-900 group-hover:text-alabaster transition-colors rounded-xs">
          <ServiceIcon icon={service.icon} className="h-4 w-4" />
        </span>
      </div>

      <div className="md:col-span-5 space-y-1.5">
        <h3 className="font-editorial text-xl sm:text-2xl text-forest-900 group-hover:text-leaf-600 transition-colors leading-snug">
          {service.title}
        </h3>
        {showRegulations ? (
          <p className="text-xs text-ink-500">
            {service.regulations[0]}
          </p>
        ) : null}
      </div>

      <div className="md:col-span-4">
        <p className="text-sm leading-relaxed text-ink-700">{service.summary}</p>
      </div>

      <div className="md:col-span-1 flex md:justify-end items-center">
        <span className="inline-flex h-9 w-9 items-center justify-center border border-hairline text-forest-900 group-hover:border-gold-500 group-hover:bg-gold-400 group-hover:text-forest-950 transition-colors rounded-xs">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
