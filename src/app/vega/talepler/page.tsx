import { requireAdminSession } from "@/lib/auth/session";
import { contactRequestRepository } from "@/lib/repositories/contact-request-repository";
import { contentRepository } from "@/lib/repositories/content-repository";
import { Container } from "@/components/ui/Container";
import { ContactRequestsBoard } from "@/components/admin/ContactRequestsBoard";

export const dynamic = "force-dynamic";

export default async function AdminRequestsPage() {
  await requireAdminSession();

  const requests = await contactRequestRepository.list();
  const services = contentRepository.getServices();
  const serviceTitleMap: Record<string, string> = Object.fromEntries(
    services.map((service) => [service.slug, service.title])
  );

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-6 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            İletişim Gelen Kutusu
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">
            Gelen Değerlendirme Talepleri ({requests.length})
          </h1>
          <p className="text-sm text-ink-500">
            Web sitesindeki iletişim formundan gönderilen talepleri buradan inceleyip durumunu
            güncelleyebilirsiniz.
          </p>
        </div>

        <ContactRequestsBoard requests={requests} serviceTitleMap={serviceTitleMap} />
      </Container>
    </section>
  );
}
