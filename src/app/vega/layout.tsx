import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { contactRequestRepository } from "@/lib/repositories/contact-request-repository";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  title: "İçerik Yönetim Paneli",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({ children }: { readonly children: ReactNode }) {
  const session = await getCurrentAdminSession();
  const newRequestsCount = session ? await contactRequestRepository.countNew() : 0;

  return (
    <div className="min-h-[calc(100vh-80px)] bg-alabaster">
      {session ? (
        <AdminNav adminEmail={session.email} newRequestsCount={newRequestsCount} />
      ) : null}
      {children}
    </div>
  );
}
