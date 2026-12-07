import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-28 md:py-36 bg-alabaster">
      <Container narrow className="space-y-6">
        <p className="tabular-meta text-xs uppercase tracking-[0.18em] text-gold-600">
          HTTP 404 — Sayfa Bulunamadı
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-forest-900 leading-tight">
          Aradığınız sayfa veya mevzuat kaydı bulunamadı.
        </h1>
        <p className="text-base text-ink-500 max-w-lg leading-relaxed">
          Bağlantı güncellenmiş ya da kaldırılmış olabilir. Ana sayfaya dönerek hizmetlerimiz ve
          yayınlarımız arasında gezinebilirsiniz.
        </p>
        <div className="pt-2">
          <ActionLink href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Ana Sayfaya Dön</span>
          </ActionLink>
        </div>
      </Container>
    </section>
  );
}
