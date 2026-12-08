import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { Container } from "@/components/ui/Container";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getCurrentAdminSession();
  if (session) {
    redirect(PANEL_PATHS.root);
  }

  return (
    <section className="min-h-screen flex flex-col justify-center bg-forest-950 py-16">
      <div className="fixed inset-x-0 top-0 h-[3px] bg-gold-400" aria-hidden="true" />
      <Container className="max-w-md space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Image
            src="/logo-light.png"
            alt="Yedi İklim Çevre Danışmanlık"
            width={176}
            height={47}
            priority
            className="h-11 w-auto object-contain"
          />
          <span className="tabular-meta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] bg-gold-400 text-forest-950 rounded-xs">
            VEGA YÖNETİM PANELİ
          </span>
        </div>

        <LoginForm />

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-sage-200/80 hover:text-gold-300 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ana Sayfaya Dön</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
