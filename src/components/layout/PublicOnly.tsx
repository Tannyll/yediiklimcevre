"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PANEL_BASE_PATH } from "@/lib/auth/paths";

interface PublicOnlyProps {
  readonly children: ReactNode;
}

export function PublicOnly({ children }: PublicOnlyProps) {
  const pathname = usePathname();
  if (pathname === PANEL_BASE_PATH || pathname.startsWith(`${PANEL_BASE_PATH}/`)) {
    return null;
  }
  return <>{children}</>;
}
