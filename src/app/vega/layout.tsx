import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { contactRequestRepository } from "@/lib/repositories/contact-request-repository";
import { AdminNav } from "@/components/admin/AdminNav";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Vega Yönetim Paneli",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({ children }: { readonly children: ReactNode }) {
  const session = await getCurrentAdminSession();
  let newRequestsCount = 0;
  if (session) {
    try {
      newRequestsCount = await contactRequestRepository.countNew();
    } catch (error) {
      console.error("[admin-layout] Failed to count new requests:", error);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#EDF1EC] text-ink-900">
      {session ? (
        <AdminNav adminEmail={session.email} newRequestsCount={newRequestsCount} />
      ) : null}

      <div className="flex-1">{children}</div>

      {session ? (
        <footer className="border-t border-hairline bg-paper/70 py-4 text-xs text-ink-500">
          <Container className="flex flex-wrap items-center justify-between gap-2">
            <span>Yedi İklim Çevre Danışmanlık — Vega Yönetim Paneli</span>
            <span className="tabular-meta text-[11px] text-gold-600">
              Yönetici Oturumu Aktif
            </span>
          </Container>
        </footer>
      ) : null}
    </div>
  );
}
