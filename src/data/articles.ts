import type { ArticleItem } from "@/types/domain";

export const articlesData: readonly ArticleItem[] = [
  {
    slug: "skdm-cbam-mali-donem-ihracatci-sanayi-hazirlik-rehberi",
    code: "MVZ-2026-01",
    title: "AB Sınırda Karbon Düzenleme Mekanizması (SKDM) Mali Döneminde Sanayi Tesisleri İçin Yol Haritası",
    category: "Sürdürülebilirlik ve İklim",
    publishedAt: "18 Kasım 2026",
    readTime: "6 dk okuma",
    regulationRef: "AB (EU) 2023/956 & ISO 14064-1",
    excerpt:
      "Geçiş döneminin tamamlanmasıyla birlikte AB'ye ihracat yapan tesislerde doğrulanmış gömülü emisyon verisi ve sertifika maliyet yönetimi kritik öncelik haline geldi.",
    keyTakeaways: [
      "Varsayılan değerler yerine tesise özgü ölçülmüş ve doğrulanmış emisyon verisi kullanmak mali yükü belirgin biçimde azaltır.",
      "Kapsam 1 (doğrudan proses/yakıt) ve Kapsam 2 (elektrik) verilerinin yanı sıra öncül madde (precursor) tedarikçi verileri toplanmalıdır.",
      "Kurumsal karbon envanteri ile muhasebe-enerji kayıtlarının entegre edilmesi doğrulama süresini yarıya indirir.",
    ],
    sections: [
      {
        heading: "Geçiş Döneminden Mali Yükümlülük Dönemine Geçiş",
        paragraphs: [
          "Avrupa Birliği Sınırda Karbon Düzenleme Mekanizması (SKDM / CBAM), yalnızca bir beyan yükümlülüğü olmaktan çıkıp doğrudan ihracat maliyetlerini etkileyen bir ticaret standardına dönüşmüştür. Demir-çelik, alüminyum, çimento, gübre, elektrik ve hidrojen kapsamındaki ürün gruplarında Avrupa'daki ithalatçılar, tedarikçilerinden doğrulanmış gömülü emisyon değerlerini talep etmektedir.",
          "Tesise özgü gerçek veri sunamayan üreticiler için yüksek ceza katsayılı varsayılan (default) emisyon değerleri devreye girmekte, bu da fiyat rekabetçiliğini doğrudan zayıflatmaktadır.",
        ],
      },
      {
        heading: "Tesis İçi Veri Mimarisi Nasıl Kurulmalı?",
        paragraphs: [
          "Sağlıklı bir SKDM raporlaması, üretim hattındaki yakıt tüketimi, elektrik faturaları, hammadde girişleri ve ürün tonajlarının tek bir izleme metodolojisi altında birleştirilmesini gerektirir.",
        ],
        bullets: [
          "Üretim hatlarının SKDM ürün grupları ve CN kodları bazında ayrıştırılması",
          "Tedarikçilerden alınan öncül hammaddelerin spesifik gömülü emisyon belgelerinin talep edilmesi",
          "Enerji sayaçları ve yakıt kalibrasyon kayıtlarının ISO 14064-3 doğrulama izine uygun arşivlenmesi",
          "Yenilenebilir enerji (GES/YEK-G) ve atık ısı geri kazanım projelerinin azaltım etkisinin modellenmesi",
        ],
      },
      {
        heading: "Doğrulama Sürecine Hazırlık",
        paragraphs: [
          "Akredite doğrulayıcı kuruluşların saha denetimleri sırasında en sık karşılaşılan bulgular; eksik ölçüm kalibrasyon belgeleri, üretim tonajı ile enerji verisi arasındaki dönem uyumsuzlukları ve belirsizlik hesaplarının dokümante edilmemesidir. İzleme metodolojisi belgesinin yıl başında oluşturulması denetim risklerini en aza indirir.",
        ],
      },
    ],
  },
  {
    slug: "ecbs-yillik-atik-ve-ambalaj-beyan-donemi-kontrol-listesi",
    code: "MVZ-2026-02",
    title: "EÇBS Yıllık Atık (TABS) ve Ambalaj Beyan Döneminde Dikkat Edilmesi Gereken Kritik Noktalar",
    category: "Atık Yönetimi",
    publishedAt: "04 Kasım 2026",
    readTime: "5 dk okuma",
    regulationRef: "Atık Yönetimi Yönetmeliği / EÇBS",
    excerpt:
      "Her yıl Ocak–Mart döneminde gerçekleştirilen atık ve ambalaj beyanlarında MoTAT kayıtları, kütle denge tutarlılığı ve GEKAP mutabakatı için teknik kontrol adımları.",
    keyTakeaways: [
      "TABS beyanı yalnızca tesis dışına sevk edilen değil, yıl sonunda geçici depolama alanında bekleyen stok atıkları da kapsamalıdır.",
      "MoTAT taşıma kayıtları ile mali irsaliye/fatura miktarlarının birebir örtüşmesi denetimlerde temel kriterdir.",
      "Ambalaj bildirimleri ile GEKAP beyannameleri arasındaki tutarsızlıklar resen inceleme nedeni oluşturabilir.",
    ],
    sections: [
      {
        heading: "Beyan Öncesi Stok ve MoTAT Mutabakatı",
        paragraphs: [
          "Atık üreticileri, bir önceki takvim yılına ait tehlikeli ve tehlikesiz atık verilerini Entegre Çevre Bilgi Sistemi (EÇBS) üzerinden Atık Yönetimi Uygulaması'na beyan etmekle yükümlüdür. Uygulamada en sık yapılan hata, yılın son haftalarında oluşturulan ancak taşıması yeni yıla sarkan sevk kayıtlarının yanlış dönemle eşleştirilmesidir.",
        ],
        bullets: [
          "Tüm MoTAT sevklerinin 'kabul edildi' statüsünde olduğunun doğrulanması",
          "Lisanslı bertaraf/geri kazanım tesislerinden kantar fişi ve kabul teyitlerinin tamamlanması",
          "31 Aralık itibarıyla geçici depolama sahasındaki atık stoklarının kg bazında kayıt altına alınması",
        ],
      },
      {
        heading: "Ambalaj Atıkları ve GEKAP Uyumu",
        paragraphs: [
          "Piyasaya süren kapsamındaki işletmeler için Ambalaj Bilgi Sistemi bildirimleri ile Geri Kazanım Katılım Payı (GEKAP) beyanları arasında tam uyum sağlanmalıdır. Özellikle ithal edilen hammadde ambalajları ve ihraç edilen ürünlerin ambalaj muafiyet belgeleri ayrı dosyalanmalıdır.",
        ],
      },
    ],
  },
  {
    slug: "kapasite-artisi-ve-proses-degisikliginde-ced-muafiyet-sinirlari",
    code: "MVZ-2026-03",
    title: "Sanayi Tesislerinde Kapasite Artışı ve Proses Değişikliğinde ÇED Kapsam Değerlendirmesi",
    category: "ÇED ve İzin Süreçleri",
    publishedAt: "19 Ekim 2026",
    readTime: "5 dk okuma",
    regulationRef: "ÇED Yönetmeliği (Ek-1 & Ek-2)",
    excerpt:
      "Mevcut tesislerde makine ilavesi, alan genişlemesi veya ürün grubu değişikliği yapılmadan önce ÇED görüşü alınmasının hukuki ve operasyonel önemi.",
    keyTakeaways: [
      "Kapasite artışı projelerinde mevcut kapasite ile planlanan artışın toplamı eşik değer hesabında birlikte değerlendirilir.",
      "ÇED Muafiyet veya Kapsam Dışı yazısı bulunmayan kapasite artışları, Çevre İzni yenileme aşamasında süreci durdurabilir.",
      "Yatırım makine siparişi öncesinde parsel ve mevzuat ön incelemesi yapılması zaman kaybını önler.",
    ],
    sections: [
      {
        heading: "Kümülatif Eşik Değer Kuralı",
        paragraphs: [
          "Çevresel Etki Değerlendirmesi Yönetmeliği uyarınca, daha önce kapsam dışı değerlendirilen veya ÇED Gerekli Değildir kararı bulunan bir tesiste yapılan ardışık kapasite artışları kümülatif olarak hesaplanır. Toplam kapasite Ek-2 veya Ek-1 eşik değerine ulaştığında ilgili ÇED prosedürünün uygulanması zorunlu hale gelir.",
        ],
      },
      {
        heading: "Çevre İzni ve Yapı Ruhsatı İlişkisi",
        paragraphs: [
          "Kapasite raporu güncellenmiş ancak ÇED görüşü yenilenmemiş tesisler, Çevre İzin/Lisans yenileme veya OSB ruhsat süreçlerinde ret kararıyla karşılaşabilmektedir. Bu nedenle kapasite raporu revizyonu ile ÇED kapsam değerlendirmesi eş zamanlı yürütülmelidir.",
        ],
      },
    ],
  },
  {
    slug: "cevre-izni-yenileme-ve-teyit-olcumlerinde-sure-yonetimi",
    code: "MVZ-2026-04",
    title: "5 Yıllık Çevre İzin/Lisans Yenileme ve 2 Yıllık Emisyon Teyit Ölçümü Takvimi",
    category: "Mevzuat Güncellemesi",
    publishedAt: "02 Ekim 2026",
    readTime: "4 dk okuma",
    regulationRef: "Çevre İzin ve Lisans Yönetmeliği",
    excerpt:
      "Belge geçerlilik süresinin dolmasına 180 gün kala başlatılması gereken yenileme başvurusu ve teyit ölçümü gecikmelerinin doğurabileceği yaptırımlar.",
    keyTakeaways: [
      "Çevre İzin ve Lisans Belgesi yenileme başvurusu, belgenin bitiş tarihinden en az 180 gün önce sisteme yüklenmelidir.",
      "Emisyon teyit ölçümleri 2 yıllık periyotta akredite laboratuvarlara yaptırılmalı ve raporlar tesiste muhafaza edilmelidir.",
      "Tesis ünvanı, vergi numarası veya yakıt türü değişiklikleri 3 ay içinde Bakanlığa bildirilmelidir.",
    ],
    sections: [
      {
        heading: "180 Gün Kuralı ve Kesintisiz Faaliyet",
        paragraphs: [
          "Çevre İzin ve Lisans Yönetmeliği gereği 5 yıl süreyle geçerli olan belgelerin yenilenmesi için bitiş tarihinden en az 180 takvim günü önce EÇBS üzerinden başvuru yapılması şarttır. Bu sürenin kaçırılması durumunda tesisin yeniden İl Müdürlüğü Uygunluk Yazısı ve Geçici Faaliyet Belgesi (GFB) sürecine dönmesi gerekebilir.",
        ],
      },
      {
        heading: "Teyit Ölçümlerinde Teknik Hazırlık",
        paragraphs: [
          "İzin yenileme öncesinde baca örnekleme noktalarının TS EN 15259 standartlarına uygunluğu, yakma sistemlerinin bakım kayıtları ve atıksu arıtma tesisi debi ölçer kalibrasyonları önceden kontrol edilmelidir.",
        ],
      },
    ],
  },
  {
    slug: "sifir-atik-yonetim-sisteminde-kurumsal-belgelendirme-adimlari",
    code: "MVZ-2026-05",
    title: "Organize Sanayi ve Ticari İşletmelerde Sıfır Atık Belgelendirme Süreci",
    category: "Atık Yönetimi",
    publishedAt: "15 Eylül 2026",
    readTime: "4 dk okuma",
    regulationRef: "Sıfır Atık Yönetmeliği",
    excerpt:
      "Temel seviye Sıfır Atık Belgesinin alınması için fiziksel ayırma altyapısı, eğitim kayıtları ve Sıfır Atık Bilgi Sistemi veri girişlerinin adım adım planlanması.",
    keyTakeaways: [
      "İkili veya çoklu toplama sistemi tesisin atık profiline uygun renk kodlarıyla kurulmalıdır.",
      "Geçici depolama alanı ve biriktirme ekipmanlarının fotoğraflı envanteri sistem başvurusunun temel parçasıdır.",
      "Belge alındıktan sonra aylık atık miktar girişlerinin düzenli sürdürülmesi zorunludur.",
    ],
    sections: [
      {
        heading: "Tesis İçi Altyapı ve Eğitim Planlaması",
        paragraphs: [
          "Sıfır Atık Yönetim Sistemi yalnızca atık kutusu yerleştirmekten ibaret değildir; ofis, üretim, yemekhane ve bakım atölyelerindeki tüm atık akışlarının izlenebilir hale getirilmesini kapsar. Çalışanlara verilen uygulamalı bilgilendirme eğitimleri, kaynağında ayrıştırma kalitesini belirleyen temel unsurdur.",
        ],
      },
      {
        heading: "Sistem Bildirimi ve Süreklilik",
        paragraphs: [
          "Sıfır Atık Bilgi Sistemi üzerinden yapılan başvurunun onaylanmasının ardından tesisler, geri kazanıma gönderdikleri kağıt, plastik, metal, cam ve organik atık miktarlarını düzenli olarak sisteme işleyerek belgenin sürekliliğini korurlar.",
        ],
      },
    ],
  },
  {
    slug: "gsm-ruhsati-siniflandirmasi-ve-cevre-izin-koordinasyonu",
    code: "MVZ-2026-06",
    title: "Sanayi Tesislerinde 1., 2. ve 3. Sınıf GSM Ruhsatı ve Çevre İzinleri Koordinasyonu",
    category: "ÇED ve İzin Süreçleri",
    publishedAt: "28 Ağustos 2026",
    readTime: "5 dk okuma",
    regulationRef: "İşyeri Açma ve Çalışma Ruhsatlarına İlişkin Yönetmelik",
    excerpt:
      "Gayri Sıhhî Müessese ruhsatı alımında yer seçimi, tesis kurma izni, sağlık koruma bandı ve çevre izin belgelerinin eş zamanlı planlanması.",
    keyTakeaways: [
      "Tesisin faaliyet alanı ve kurulu motor gücü GSM sınıfını ve ruhsatı verecek yetkili idareyi belirler.",
      "ÇED görüşü, İl Müdürlüğü uygunluk yazısı ve GFB süreçlerinin GSM başvurusuyla paralel yürütülmesi açılış süresini kısaltır.",
      "Kapasite artışı veya adres değişikliğinde mevcut GSM ruhsatının güncellenmesi yasal zorunluluktur.",
    ],
    sections: [
      {
        heading: "GSM Sınıf Tespiti ve Yer Seçimi Aşaması",
        paragraphs: [
          "İşyeri Açma ve Çalışma Ruhsatlarına İlişkin Yönetmelik uyarınca, çevresinde bulunanlara biyolojik, kimyasal, fiziksel veya sosyal yönden etki oluşturabilecek üretim ve depolama işletmeleri Gayri Sıhhî Müessese (GSM) olarak sınıflandırılır. Özellikle 1. Sınıf GSM kapsamındaki tesislerde ruhsat öncesi yer seçimi ve tesis kurma izni alınması ile sağlık koruma bandının belirlenmesi kritik adımdır.",
        ],
      },
      {
        heading: "Çevre Mevzuatı Evraklarıyla Entegre Takip",
        paragraphs: [
          "Uygulamada GSM ruhsat süreçlerinin uzamasındaki başlıca neden, yapı kullanma izin belgesi, itfaiye raporu, kapasite raporu ve çevre izin belgelerinin birbirinden kopuk yürütülmesidir. Proje ön fizibilite aşamasında tüm kurum görüşlerinin tek takvimde koordine edilmesi, işletmenin planlanan tarihte üretime geçmesini güvence altına alır.",
        ],
      },
    ],
  },
];
