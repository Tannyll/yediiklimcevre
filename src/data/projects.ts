import { SITE_MEDIA } from "@/data/media";
import type { ProjectItem } from "@/types/domain";

export const projectsData: readonly ProjectItem[] = [
  {
    id: "prj-marmara-metal",
    code: "PRJ-01",
    title: "Entegre Metal İşleme ve Yüzey Kaplama Tesisi Çevre Yönetimi",
    clientType: "Otomotiv Yan Sanayi Üreticisi",
    sector: "Sanayi ve Üretim",
    location: "Kocaeli / Gebze OSB",
    year: "2026",
    serviceSlugs: [
      "cevre-danismanlik-ve-yonetim",
      "cevre-izin-ve-lisans-surecleri",
      "gsm-ruhsati-ve-isyeri-acma-islemleri",
    ],
    scopeSummary:
      "Ek-1 kapsamındaki tesisin sürekli çevre danışmanlığı, emisyon-atıksu çevre izni yenilemesi ve SKDM veri altyapısının kurulması.",
    outcome:
      "Birleşik çevre denetimi sıfır uygunsuzlukla tamamlandı; 5 yıllık Çevre İzni kesintisiz yenilendi.",
    image: SITE_MEDIA.gridInfrastructure,
    imageAlt: "Organize sanayi bölgesinde entegre metal üretim tesisi çevre yönetimi",
    featured: true,
  },
  {
    id: "prj-trakya-res",
    code: "PRJ-02",
    title: "48 MWm Rüzgar Enerjisi Santrali ÇED İzleme ve Ekosistem Uyumu",
    clientType: "Yenilenebilir Enerji Yatırımcısı",
    sector: "Enerji ve Yenilenebilir",
    location: "Kırklareli / Vize",
    year: "2026",
    serviceSlugs: ["ced-raporu-ve-proje-tanitim-dosyasi", "emisyon-ve-cevre-olcum-koordinasyonu"],
    scopeSummary:
      "İnşaat ve işletme dönemi ÇED taahhüt izleme raporları, akustik gürültü ölçümleri ve flora-fauna koruma protokollerinin koordinasyonu.",
    outcome:
      "Tüm periyodik ÇED izleme raporları Bakanlık onayından ek revizyon gerekmeksizin geçti.",
    image: SITE_MEDIA.energyWind,
    imageAlt: "Trakya bölgesinde rüzgar enerjisi santrali çevresel izleme projesi",
    featured: true,
  },
  {
    id: "prj-ege-ges",
    code: "PRJ-03",
    title: "Arazi Tipi Güneş Enerjisi Santrali PTD ve İzin Danışmanlığı",
    clientType: "Sanayi Grubu Öz Tüketim Yatırımı",
    sector: "Enerji ve Yenilenebilir",
    location: "Manisa / Akhisar",
    year: "2026",
    serviceSlugs: ["ced-raporu-ve-proje-tanitim-dosyasi", "karbon-ayak-izi-ve-surdurulebilirlik"],
    scopeSummary:
      "14 MWp GES yatırımı için Proje Tanıtım Dosyası hazırlanması, kurum görüşlerinin tamamlanması ve Kapsam 2 karbon azaltım projeksiyonu.",
    outcome:
      "Planlanan yatırım takviminden önce ÇED Gerekli Değildir kararı alınarak saha kurulumuna geçildi.",
    image: SITE_MEDIA.solarFacility,
    imageAlt: "Güneş enerjisi santrali proje tanıtım dosyası ve karbon azaltım analizi",
    featured: true,
  },
  {
    id: "prj-bursa-tekstil",
    code: "PRJ-04",
    title: "Tekstil Boyahane ve Terbiye Tesisi Karbon Ayak İzi & SKDM Hazırlığı",
    clientType: "İhracatçı Tekstil Üreticisi",
    sector: "Sanayi ve Üretim",
    location: "Bursa / Nilüfer",
    year: "2026",
    serviceSlugs: ["karbon-ayak-izi-ve-surdurulebilirlik", "atik-yonetimi-ve-sifir-atik"],
    scopeSummary:
      "ISO 14064-1 kurumsal sera gazı envanteri, ISO 14046 su ayak izi çalışması ve Sıfır Atık yönetim sisteminin tüm işletme birimlerine entegrasyonu.",
    outcome:
      "Avrupa ana alıcılarının tedarikçi ESG denetim kriterleri eksiksiz karşılandı; Sıfır Atık Belgesi alındı.",
    image: SITE_MEDIA.canopyForest,
    imageAlt: "Tekstil üretiminde sürdürülebilir su ve karbon ayak izi yönetimi",
  },
  {
    id: "prj-marmara-lojistik",
    code: "PRJ-05",
    title: "Bölgesel Lojistik ve Depolama Kampüsü Sıfır Atık & EAYP Kurulumu",
    clientType: "Uluslararası Lojistik Operatörü",
    sector: "Altyapı ve Lojistik",
    location: "İstanbul / Tuzla",
    year: "2026",
    serviceSlugs: ["atik-yonetimi-ve-sifir-atik", "cevre-danismanlik-ve-yonetim"],
    scopeSummary:
      "45.000 m² kapalı alana sahip lojistik merkezinde geçici atık depolama revizyonu, 3 yıllık Endüstriyel Atık Yönetim Planı ve ambalaj beyan kontrolü.",
    outcome:
      "Ambalaj ve palet atıklarında %68 geri kazanım oranına ulaşıldı; İl Müdürlüğü onayı tamamlandı.",
    image: SITE_MEDIA.gridInfrastructure,
    imageAlt: "Lojistik ve altyapı kampüsünde sıfır atık sistemi kurulumu",
  },
  {
    id: "prj-ic-anadolu-gida",
    code: "PRJ-06",
    title: "Entegre Gıda İşleme Tesisi Atıksu Deşarj İzni ve Ölçüm Yönetimi",
    clientType: "Tarımsal Gıda Üretim Kuruluşu",
    sector: "Gıda ve Tarım",
    location: "Konya / Selçuklu",
    year: "2026",
    serviceSlugs: ["cevre-izin-ve-lisans-surecleri", "emisyon-ve-cevre-olcum-koordinasyonu"],
    scopeSummary:
      "Biyolojik arıtma tesisi performans değerlendirmesi, GFB ve Atıksu Deşarjı konulu Çevre İzni başvurusu ile periyodik SKKY numune takibi.",
    outcome:
      "Çıkış suyu KOİ ve AKM parametreleri yönetmelik sınır değerlerinin %35 altına indirildi.",
    image: SITE_MEDIA.solarFacility,
    imageAlt: "Gıda üretim tesisinde çevre izni ve arıtma performans izleme",
  },
  {
    id: "prj-bati-karadeniz-maden",
    code: "PRJ-07",
    title: "Kırma-Eleme ve Hammadde Ocağı Kapasite Artışı PTD & Toz Modellemesi",
    clientType: "Yapı Malzemeleri Üreticisi",
    sector: "Madencilik ve Hammadde",
    location: "Sakarya / Pamukova",
    year: "2026",
    serviceSlugs: ["ced-raporu-ve-proje-tanitim-dosyasi", "emisyon-ve-cevre-olcum-koordinasyonu"],
    scopeSummary:
      "Kapasite artışı Proje Tanıtım Dosyası, PM10 toz dağılım modellemesi ve doğaya yeniden kazandırma planı teknik revizyonu.",
    outcome:
      "Hava kalitesi sınır değerlerine tam uyum kanıtlanarak kapasite artışı onayı sonuçlandırıldı.",
    image: SITE_MEDIA.heroForest,
    imageAlt: "Madencilik sahasında toz modellemesi ve doğaya yeniden kazandırma planlaması",
  },
];
