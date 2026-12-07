import type { CertificationItem } from "@/types/domain";

export const certificationsData: readonly CertificationItem[] = [
  {
    id: "cert-cyb",
    code: "CSB-CYB / EÇBS",
    title: "Çevre Danışmanlık Hizmeti Yeterlik Çerçevesi",
    authority: "T.C. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
    category: "Bakanlık Yetkisi",
    status: "Aktif",
    summary:
      "Ek-1 ve Ek-2 kapsamındaki işletmelere sürekli çevre yönetimi, aylık saha denetimi, iç tetkik ve çevre izin-lisans danışmanlığı yürütme yeterliliği.",
    scopeDetails: [
      "EÇBS Yetkili Çevre Görevlisi / Çevre Mühendisi atama ve beyan yönetimi",
      "Aylık değerlendirme ve yıllık iç tetkik raporlaması",
      "Geçici Faaliyet Belgesi (GFB) ve Çevre İzin/Lisans başvuru takibi",
    ],
    legalBasis: "Çevre Yönetimi Hizmetleri Hakkında Yönetmelik",
  },
  {
    id: "cert-ced",
    code: "CSB-CED / e-ÇED",
    title: "ÇED ve Proje Tanıtım Dosyası Teknik Yeterlik Çerçevesi",
    authority: "T.C. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
    category: "Bakanlık Yetkisi",
    status: "Aktif",
    summary:
      "Yatırım projelerinin ÇED Yönetmeliği Ek-1 ve Ek-2 süreçlerinde teknik etüt, PTD hazırlama, muafiyet görüşü ve taahhüt izleme uzmanlığı.",
    scopeDetails: [
      "Proje Tanıtım Dosyası (PTD) ve ÇED kapsam değerlendirme dosyaları",
      "Kurum görüşleri ve harita/CBS veri entegrasyonu",
      "İnşaat ve işletme dönemi ÇED izleme-kontrol raporlaması",
    ],
    legalBasis: "Çevresel Etki Değerlendirmesi (ÇED) Yönetmeliği",
  },
  {
    id: "cert-iso14001",
    code: "ISO 14001:2015",
    title: "Çevre Yönetim Sistemi Denetim ve Kurulum Yetkinliği",
    authority: "Uluslararası Standardizasyon Çerçevesi (ISO)",
    category: "Yönetim Sistemi",
    status: "Aktif",
    summary:
      "Sanayi ve hizmet işletmelerinde ISO 14001 Çevre Yönetim Sistemi kurulumu, çevresel boyut-etki analizi ve iç tetkik danışmanlığı.",
    scopeDetails: [
      "Çevresel boyut ve etki değerlendirme matrisleri",
      "Yasal ve diğer şartlar uygunluk değerlendirmesi",
      "Belgelendirme denetimi öncesi gap analizi ve hazırlık",
    ],
    legalBasis: "TS EN ISO 14001:2015 Standardı",
  },
  {
    id: "cert-iso14064",
    code: "ISO 14064-1 / CBAM",
    title: "Sera Gazı Envanteri ve Karbon Ayak İzi Hesaplama Yetkinliği",
    authority: "ISO 14064 & AB SKDM (CBAM) Metodolojisi",
    category: "Yönetim Sistemi",
    status: "Aktif",
    summary:
      "Kurumsal sera gazı envanteri (Kapsam 1-2-3), ürün karbon ayak izi (ISO 14067) ve AB SKDM gömülü emisyon raporlaması uzmanlığı.",
    scopeDetails: [
      "Doğrulamaya hazır (ISO 14064-3 uyumlu) envanter veri mimarisi",
      "SKDM ürün grubu ve öncül madde gömülü emisyon hesaplaması",
      "Sera gazı azaltım ve enerji verimliliği yol haritası",
    ],
    legalBasis: "TS EN ISO 14064-1 & AB (EU) 2023/956 Tüzüğü",
  },
  {
    id: "cert-ito",
    code: "İTO / VKN 946 058 3726",
    title: "Resmi Ticari Kayıt ve Vergi Sicil Bilgisi",
    authority: "İstanbul Ticaret Odası & Atışalanı Vergi Dairesi",
    category: "Mesleki Kayıt",
    status: "Aktif",
    summary:
      "Yedi İklim Çevre Danışmanlık Limited Şirketi ünvanıyla mimarlık, mühendislik ve çevre danışmanlık faaliyet alanında resmi tüzel kişilik kaydı.",
    scopeDetails: [
      "Merkez Adres: Oruçreis Mah. Tekstilkent Cad. Tekstilkent A18 Blok No: 10 L İç Kapı No: 209 Esenler / İSTANBUL",
      "Vergi Dairesi / No: Atışalanı Vergi Dairesi — 946 058 3726",
      "Kurumsal sözleşmeli çevre danışmanlığı, müşavirlik ve proje taahhüt yetkisi",
    ],
    legalBasis: "6102 Sayılı Türk Ticaret Kanunu",
  },
  {
    id: "cert-iso9001",
    code: "ISO 9001:2015",
    title: "Kalite ve Dokümantasyon Yönetim Prensipleri",
    authority: "Uluslararası Standardizasyon Çerçevesi (ISO)",
    category: "Yönetim Sistemi",
    status: "Aktif",
    summary:
      "Tüm saha tutanakları, teknik raporlar ve resmi kurum başvurularında izlenebilir doküman kontrolü ve çift aşamalı mühendislik doğrulama standardı.",
    scopeDetails: [
      "Her resmi başvuru öncesi kıdemli mühendis teknik doğrulama kontrolü",
      "Dijital arşivleme ve beyan tarih takip sistemi",
      "Müşteri gizliliği ve KVKK uyumlu veri güvenliği",
    ],
    legalBasis: "TS EN ISO 9001:2015 Kalite Yönetim Standardı",
  },
];
