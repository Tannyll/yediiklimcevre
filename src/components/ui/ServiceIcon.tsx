import {
  Activity,
  Building2,
  ClipboardCheck,
  FileSearch,
  Leaf,
  Recycle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/types/domain";

const ICON_REGISTRY: Record<ServiceIconKey, LucideIcon> = {
  "shield-check": ShieldCheck,
  "file-search": FileSearch,
  "clipboard-check": ClipboardCheck,
  building: Building2,
  recycle: Recycle,
  leaf: Leaf,
  activity: Activity,
};

interface ServiceIconProps {
  readonly icon: ServiceIconKey;
  readonly className?: string;
}

export function ServiceIcon({ icon, className = "h-5 w-5" }: ServiceIconProps) {
  const IconComponent = ICON_REGISTRY[icon];
  return <IconComponent className={className} aria-hidden="true" strokeWidth={1.6} />;
}
