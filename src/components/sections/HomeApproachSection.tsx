import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const LIFECYCLE_STAGES = [
  {
    step: "01",
    phase: "Proje Aşaması",
    title: "Ön Fizibilite ve Kapsam Tespiti",
    description:
      "Yatırım sahasının imar, kapasite ve çevresel kısıtları incelenerek ÇED, GSM ve izin yol haritası çıkarılır.",
  },
  {
    step: "02",
    phase: "İnşaat Öncesi & Sonrası",
    title: "İzin, Onay ve Ruhsat Süreçleri",
    description:
      "ÇED görüşleri, İl Müdürlüğü uygunluk yazısı, GFB, Çevre İzin/Lisans ve GSM ruhsat dosyaları hazırlanır.",
  },
  {
    step: "03",
    phase: "Kurum İlişkileri",
    title: "İşveren ve Kamu Koordinasyonu",
    description:
      "Bakanlık, İl Müdürlükleri, OSB yönetimleri ve belediyeler arasındaki teknik yazışma ve tespitler takip edilir.",
  },
  {
    step: "04",
    phase: "İşletme Dönemi",
    title: "İç Tetkik, Eğitim ve Süreklilik",
    description:
      "Aylık saha ziyaretleri, yıllık iç tetkik, personel çevre eğitimleri, Sıfır Atık ve SKDM raporlaması sürdürülür.",
  },
] as const;

export function HomeApproachSection() {
  return (
    <Section tone="forest" spacing="lg">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end pb-12 border-b border-white/12">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-300">
              Çevre Müşavirliği Süreci
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl leading-[1.12] text-alabaster">
              Yatırımın ilk planlama gününden işletme denetimlerine kadar tek muhatap.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/hakkimizda"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-300 hover:text-alabaster transition-colors"
            >
              <span>Kurumsal yapımızı inceleyin</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Horizontal connected lifecycle track */}
        <div className="relative mt-12">
          <div
            className="hidden lg:block absolute top-4 left-0 right-0 h-[1px] bg-white/15"
            aria-hidden="true"
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE_STAGES.map((item) => (
              <div key={item.step} className="relative space-y-4">
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center bg-forest-950 border border-gold-400/70 tabular-meta text-xs text-gold-300 rounded-xs">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-sage-200/70">
                    {item.phase}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-alabaster leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-sage-200/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
