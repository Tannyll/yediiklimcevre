import { requireAdminSession } from "@/lib/auth/session";
import { contentRepository } from "@/lib/repositories/content-repository";
import { heroSlidesRepository } from "@/lib/repositories/hero-slides-repository";
import { Container } from "@/components/ui/Container";
import { HeroSlidesEditor } from "@/components/admin/HeroSlidesEditor";

export const dynamic = "force-dynamic";

export default async function AdminHeroSlidesPage() {
  await requireAdminSession();

  const [slides, services] = await Promise.all([
    heroSlidesRepository.list({ bypassCache: true }),
    Promise.resolve(contentRepository.getServices()),
  ]);

  return (
    <section className="py-12 md:py-16">
      <Container className="space-y-8">
        <div className="border-b border-hairline pb-6 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
            Ana Sayfa Vitrini
          </p>
          <h1 className="font-editorial text-3xl text-forest-900">
            Hero Görsel Vitrini ({slides.length} Slayt)
          </h1>
          <p className="text-sm text-ink-500">
            Ana sayfanın üst bölümündeki saha fotoğraflarını yükleyebilir, sıralamasını ve
            açıklamalarını güncelleyebilirsiniz.
          </p>
        </div>

        <HeroSlidesEditor initialSlides={slides} services={services} />
      </Container>
    </section>
  );
}
