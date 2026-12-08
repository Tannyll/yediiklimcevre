import { SITE_MEDIA } from "@/data/media";
import type { ServiceItem } from "@/types/domain";

export const servicesData: readonly ServiceItem[] = [
  {
    slug: "cevre-danismanlik-ve-yonetim",
    index: "01",
    code: "SRV-CDY",
    title: "Çevre Danışmanlık, Müşavirlik ve Eğitim Hizmetleri",
    shortTitle: "Çevre Danışmanlık",
    summary:
      "Çevre Yönetimi Hizmetleri Hakkında Yönetmelik çerçevesinde Ek-1 ve Ek-2 kapsamındaki işletmelerin aylık denetim, iç tetkik, personel çevre eğitimi ve EÇBS süreçlerinin yönetimi.",
    overview:
      "Yatırımların proje aşamasındaki ön fizibilitesinden işletme dönemindeki periyodik denetimlere kadar tüm çevresel yükümlülüklerde işveren ile kamu kurumları arasında teknik koordinasyonu üstleniyoruz. Ek-1 ve Ek-2 kapsamındaki tesislerde çevre yönetimi, iç tetkik, uygunsuzluk giderme ve kurumsal çevre eğitimlerini sistematik olarak yürütüyoruz.",
    icon: "shield-check",
    image: SITE_MEDIA.canopyForest,
    imageAlt: "Doğal orman ekosistemi ve çevre koruma yönetimi",
    scope: [
      "Aylık periyodik tesis saha ziyaretleri ve uygunsuzluk tespit tutanakları",
      "Yıllık iç tetkik raporlarının hazırlanması ve üst yönetime sunulması",
      "Entegre Çevre Bilgi Sistemi (EÇBS) üzerinden tüm beyan ve bildirimlerin takibi",
      "Tesis personeline yönelik yıllık mevzuat ve çevre bilinçlendirme eğitimleri",
      "İl Çevre, Şehircilik ve İklim Değişikliği Müdürlüğü birleşik denetimlerine eşlik",
    ],
    regulations: [
      "2872 Sayılı Çevre Kanunu",
      "Çevre Yönetimi Hizmetleri Hakkında Yönetmelik",
      "Çevre Denetimi Yönetmeliği",
    ],
    deliverables: [
      "Aylık Faaliyet Değerlendirme Raporu",
      "Yıllık İç Tetkik Raporu",
      "Mevzuat Uyum ve Risk Matrisi",
      "Eğitim Katılım ve Değerlendirme Dosyası",
    ],
    process: [
      {
        stepNumber: "01",
        title: "Mevcut Durum ve Mevzuat Taraması",
        description:
          "Tesisin proses akışı, mevcut izinleri, atık envanteri ve EÇBS kayıtları yerinde incelenerek boşluk analizi çıkarılır.",
      },
      {
        stepNumber: "02",
        title: "Yıllık Uyum Takvimi Oluşturma",
        description:
          "Beyan tarihleri, periyodik ölçüm süreleri, eğitim planı ve belge yenileme dönemleri yıllık kontrol takvimine işlenir.",
      },
      {
        stepNumber: "03",
        title: "Aylık Saha Denetimi ve Raporlama",
        description:
          "Çevre mühendislerimiz tesisi yerinde denetler, düzeltici faaliyet önerilerini fotoğraflı teknik raporla paylaşır.",
      },
      {
        stepNumber: "04",
        title: "Resmi Denetim ve Kurum Koordinasyonu",
        description:
          "Bakanlık ve yerel idare yazışmaları takip edilir; birleşik çevre denetimlerinde teknik temsil sağlanır.",
      },
    ],
    faqs: [
      {
        question: "Hangi tesisler çevre danışmanlık hizmeti almak zorundadır?",
        answer:
          "Çevre İzin ve Lisans Yönetmeliği Ek-1 ve Ek-2 listelerinde yer alan tüm sanayi, enerji, madencilik, atık ve altyapı işletmeleri bünyelerinde çevre yönetim birimi kurmak ya da Bakanlıkça yetkilendirilmiş danışmanlık firmalarından hizmet almakla yükümlüdür.",
      },
      {
        question: "Aylık saha ziyaret sıklığı nasıl belirlenir?",
        answer:
          "Yönetmelik gereği Ek-1 tesislerinde ayda en az iki gün, Ek-2 tesislerinde ise ayda en az bir gün yerinde çalışma gerçekleştirilir; denetim dönemlerinde ek saha destekleri planlanır.",
      },
    ],
  },
  {
    slug: "ced-raporu-ve-proje-tanitim-dosyasi",
    index: "02",
    code: "SRV-CED",
    title: "ÇED Raporu ve Proje Tanıtım Dosyası (PTD)",
    shortTitle: "ÇED & PTD Süreçleri",
    summary:
      "Yeni yatırımlar ve kapasite artışları için ÇED Olumlu, ÇED Gerekli Değildir ve ÇED Muafiyet kararlarının bilimsel ve mevzuata uygun şekilde sonuçlandırılması.",
    overview:
      "Yatırım takviminin en kritik eşiklerinden biri olan Çevresel Etki Değerlendirmesi süreçlerini, saha etüdünden kurum görüşlerinin toplanmasına kadar titizlikle yönetiyoruz. ÇED Yönetmeliği Ek-1 ve Ek-2 listelerindeki projeler için teknik tutarlılığı yüksek dosyalar hazırlıyor, inceleme-değerlendirme komisyonu süreçlerini takip ediyoruz.",
    icon: "file-search",
    image: SITE_MEDIA.energyWind,
    imageAlt: "Yenilenebilir enerji yatırımı ve çevresel etki değerlendirmesi",
    scope: [
      "Yatırım öncesi ÇED kapsam tespiti ve ön fizibilite değerlendirmesi",
      "Ek-2 projeleri için Proje Tanıtım Dosyası (PTD) hazırlanması ve e-ÇED takibi",
      "Ek-1 projeleri için kapsamlı ÇED Başvuru Dosyası ve ÇED Raporu koordinasyonu",
      "Kapasite artışı ve proses değişikliği için ÇED Muafiyet / Kapsam Dışı görüş başvuruları",
      "İnşaat ve işletme dönemi ÇED taahhütlerinin periyodik izleme raporlaması",
    ],
    regulations: [
      "Çevresel Etki Değerlendirmesi (ÇED) Yönetmeliği",
      "Çevre Düzeni Planı Hükümleri",
      "Toprak Koruma ve Arazi Kullanımı Mevzuatı",
    ],
    deliverables: [
      "e-ÇED Başvuru Dosyası / PTD",
      "Kurum Görüşleri ve Saha Etüt Ekleri",
      "ÇED Taahhüt İzleme Tablosu",
      "Nihai Karar ve Ruhsat Dosyası",
    ],
    process: [
      {
        stepNumber: "01",
        title: "Parsel ve Kapasite Ön İncelemesi",
        description:
          "Yatırım alanının imar durumu, hassas ekosistemlere mesafesi ve kapasite eşikleri incelenerek doğru ÇED prosedürü belirlenir.",
      },
      {
        stepNumber: "02",
        title: "Teknik Veri ve Kurum Görüşleri",
        description:
          "Proses akım şemaları, emisyon/atık hesapları, harita katmanları ve ilgili kamu kurumu görüşleri derlenir.",
      },
      {
        stepNumber: "03",
        title: "Dosya Hazırlığı ve e-ÇED Başvurusu",
        description:
          "Hazırlanan PTD veya ÇED raporu elektronik ortamda sunulur; eksiklik/revizyon talepleri hızlı biçimde yanıtlanır.",
      },
      {
        stepNumber: "04",
        title: "Karar Sonrası Taahhüt Yönetimi",
        description:
          "Kararda yer alan çevresel önlemlerin inşaat ve işletme aşamasında uygulanması için izleme planı teslim edilir.",
      },
    ],
    faqs: [
      {
        question: "Yatırıma başlamadan önce ÇED kararı almak neden zorunludur?",
        answer:
          "ÇED Yönetmeliği kapsamındaki projelerde 'ÇED Olumlu' veya 'ÇED Gerekli Değildir' kararı alınmadan teşvik, onay, izin, yapı ve kullanım ruhsatı verilemez; yatırıma başlanması halinde yüksek idari para cezaları uygulanır.",
      },
      {
        question: "Mevcut tesiste kapasite artışı yapıldığında yeniden ÇED gerekir mi?",
        answer:
          "Mevcut kapasite ile artış miktarının toplamı yönetmelik eşik değerlerini aşıyorsa veya proses niteliği değişiyorsa yeni PTD/ÇED süreci ya da kapsam değerlendirmesi zorunludur.",
      },
    ],
  },
  {
    slug: "cevre-izin-ve-lisans-surecleri",
    index: "03",
    code: "SRV-CIL",
    title: "Çevre İzin ve Lisans Süreçleri",
    shortTitle: "Çevre İzin & Lisans",
    summary:
      "Geçici Faaliyet Belgesi (GFB) alımından 5 yıllık Çevre İzin ve Lisans Belgesi onayına kadar tüm teknik uygunluk ve başvuru adımlarının uçtan uca yürütülmesi.",
    overview:
      "Hava emisyonu, atıksu deşarjı, çevresel gürültü, derin deniz deşarjı ve atık geri kazanım/bertaraf lisans konularında tesisinizin tüm başvuru dosyalarını mevzuat standartlarına uygun hazırlıyoruz. EÇBS üzerinden yürütülen tüm yazışmaları ve süre kısıtlarını kesintisiz izliyoruz.",
    icon: "clipboard-check",
    image: SITE_MEDIA.gridInfrastructure,
    imageAlt: "Altyapı ve sanayi tesislerinde izin ve lisans süreç yönetimi",
    scope: [
      "İl Müdürlüğü Uygunluk Yazısı başvuru ve saha hazırlık süreci",
      "Geçici Faaliyet Belgesi (GFB) dosyasının hazırlanması ve onay takibi",
      "Emisyon, atıksu deşarjı ve gürültü konularında Çevre İzni başvuruları",
      "Atık toplama, ayırma, geri kazanım ve bertaraf tesisleri için Çevre Lisansı alımı",
      "5 yıllık belge yenileme, unvan değişikliği ve kapsam revizyon işlemleri",
    ],
    regulations: [
      "Çevre İzin ve Lisans Yönetmeliği",
      "Sanayi Kaynaklı Hava Kirliliğinin Kontrolü Yönetmeliği",
      "Su Kirliliği Kontrolü Yönetmeliği",
    ],
    deliverables: [
      "İl Müdürlüğü Uygunluk Dosyası",
      "Geçici Faaliyet Belgesi (GFB)",
      "Teknik Uygunluk ve Validasyon Raporları",
      "5 Yıllık Çevre İzin / Lisans Belgesi",
    ],
    process: [
      {
        stepNumber: "01",
        title: "Fiziksel Şartların Denetlenmesi",
        description:
          "Baca örnekleme platformları, atıksu numune alma noktaları ve geçici atık depolama alanları uygunluk kriterlerine göre kontrol edilir.",
      },
      {
        stepNumber: "02",
        title: "GFB Başvurusu",
        description:
          "İl Müdürlüğü Uygunluk Yazısı alındıktan sonra gerekli resmi belgelerle GFB başvurusu tamamlanır.",
      },
      {
        stepNumber: "03",
        title: "Ölçüm ve Teknik Raporlama",
        description:
          "GFB süresinin ilk 180 günü içinde akredite laboratuvar ölçümleri koordine edilerek izin/lisans başvuru dosyası yüklenir.",
      },
      {
        stepNumber: "04",
        title: "Belge Onayı ve Geçerlilik Takibi",
        description:
          "Çevre İzin/Lisans Belgesi sonuçlandırılır; teyit ölçümleri ve 5 yıllık yenileme takvimi planlanır.",
      },
    ],
    faqs: [
      {
        question: "GFB alındıktan sonra Çevre İzni başvurusu için ne kadar süre vardır?",
        answer:
          "Geçici Faaliyet Belgesi 1 yıl geçerlidir ve belgenin alınmasını takip eden ilk 180 takvim günü içinde Çevre İzin veya Lisans başvurusunun yapılması yasal zorunluluktur.",
      },
      {
        question: "Tesisimizde sadece bir konu (örneğin emisyon) muafiyeti varsa süreç nasıl işler?",
        answer:
          "Tesisin tabi olduğu tüm başlıklar ayrı ayrı değerlendirilir; muafiyet şartlarını sağlayan konular için resmi muafiyet görüş yazıları alınarak dosya kapsamı netleştirilir.",
      },
    ],
  },
  {
    slug: "gsm-ruhsati-ve-isyeri-acma-islemleri",
    index: "04",
    code: "SRV-GSM",
    title: "GSM Ruhsatı ve İşyeri Açma / Çalışma Ruhsatı İşlemleri",
    shortTitle: "GSM Ruhsat İşlemleri",
    summary:
      "İşyeri Açma ve Çalışma Ruhsatlarına İlişkin Yönetmelik hükümleri uyarınca 1., 2. ve 3. Sınıf Gayri Sıhhî Müessese (GSM) ruhsat başvuru, kurum görüşü ve onay süreçlerinin yönetimi.",
    overview:
      "Sanayi, depolama, enerji ve üretim tesislerinin faaliyet konusu, kapasitesi ve yer seçimi kriterleri değerlendirilerek Gayri Sıhhî Müessese (GSM) sınıfı belirlenir. Yer seçimi ve tesis kurma izninden deneme iznine, itfaiye ve sağlık koruma bandı görüşlerinden nihai İşyeri Açma ve Çalışma Ruhsatı alımına kadar tüm kamu kurumu koordinasyonunu yürütüyoruz.",
    icon: "building",
    image: SITE_MEDIA.gridInfrastructure,
    imageAlt: "Sanayi tesislerinde GSM ruhsatı ve işyeri açma çalışma ruhsatı süreçleri",
    scope: [
      "Tesis faaliyet konusu ve kapasitesine göre 1., 2. ve 3. Sınıf GSM kapsam tespiti",
      "Yer seçimi ve tesis kurma izni başvuru dosyasının hazırlanması",
      "Sağlık koruma bandı, itfaiye raporu, kapasite raporu ve OSB/belediye görüş koordinasyonu",
      "Deneme izni ve nihai İşyeri Açma ve Çalışma Ruhsatı (GSM) süreç takibi",
      "Kapasite artışı, adres/unvan değişikliği ve devir kaynaklı ruhsat yenileme işlemleri",
    ],
    regulations: [
      "İşyeri Açma ve Çalışma Ruhsatlarına İlişkin Yönetmelik",
      "4562 Sayılı Organize Sanayi Bölgeleri Kanunu ve Uygulama Yönetmeliği",
      "Binaların Yangından Korunması Hakkında Yönetmelik",
    ],
    deliverables: [
      "GSM Sınıf ve Ön Fizibilite Değerlendirme Raporu",
      "Kurum Görüşleri ve Eksiklik Takip Matrisi",
      "GSM Başvuru ve Teknik Uygunluk Dosyası",
      "Onaylı İşyeri Açma ve Çalışma Ruhsatı",
    ],
    process: [
      {
        stepNumber: "01",
        title: "Faaliyet Kapsamı ve GSM Sınıf Tespiti",
        description:
          "İmar durumu, yapı kullanma izin belgesi, proses akışı ve makine gücü incelenerek tesisin tabi olduğu GSM sınıfı ve yetkili idare (Büyükşehir, İlçe Belediyesi veya OSB) belirlenir.",
      },
      {
        stepNumber: "02",
        title: "Ön İzin ve Kurum Görüşlerinin Toplanması",
        description:
          "ÇED kararı, çevre izni / GFB, itfaiye uygunluk raporu, kanal bağlantı/deşarj görüşü ve sağlık koruma bandı belgeleri eksiksiz derlenir.",
      },
      {
        stepNumber: "03",
        title: "Resmi Başvuru ve İnceleme Kurulu Nezareti",
        description:
          "Hazırlanan dosya yetkili idareye sunulur; inceleme kurulunun saha tespit ziyaretinde teknik temsil sağlanır.",
      },
      {
        stepNumber: "04",
        title: "Ruhsat Onayı ve Arşivleme",
        description:
          "Eksikliklerin tamamlanmasıyla GSM ruhsatı sonuçlandırılır; ilerideki kapasite artışları için referans dosya teslim edilir.",
      },
    ],
    faqs: [
      {
        question: "GSM ruhsatı alınırken ÇED ve Çevre İzni belgeleri zorunlu mudur?",
        answer:
          "Evet. 1. ve 2. Sınıf GSM ruhsat başvurularında tesisin tabi olduğu ÇED kararı (ÇED Olumlu, ÇED Gerekli Değildir veya Kapsam Dışı yazısı) ile Çevre İzin/Lisans ya da GFB belgeleri temel başvuru evrakları arasında yer alır.",
      },
      {
        question: "OSB içindeki tesisler ile OSB dışındaki tesislerde yetkili idare farklı mıdır?",
        answer:
          "Organize Sanayi Bölgeleri sınırları içindeki tesislerde GSM ruhsatı OSB Bölge Müdürlüğü tarafından; OSB dışındaki tesislerde ise GSM sınıfına göre Büyükşehir Belediyesi, İl Özel İdaresi veya İlçe Belediyesi tarafından düzenlenir.",
      },
    ],
  },
  {
    slug: "atik-yonetimi-ve-sifir-atik",
    index: "05",
    code: "SRV-AYS",
    title: "Atık Yönetimi ve Sıfır Atık Sistemi",
    shortTitle: "Atık & Sıfır Atık",
    summary:
      "Endüstriyel Atık Yönetim Planları, MOTAT sevk takibi, geçici depolama standartları ve Sıfır Atık Belgesi kurulumunda mevzuata uygun saha çözümleri.",
    overview:
      "Tehlikeli ve tehlikesiz atıkların kaynağında azaltılması, doğru kodlanması, geçici depolanması ve lisanslı bertaraf/geri kazanım tesislerine sevk edilmesi süreçlerini sistematik hale getiriyoruz. İşletmelerin Temel, Gümüş, Altın ve Platin seviye Sıfır Atık Belgelerini alabilmesi için fiziksel altyapı ve dokümantasyon kurulumunu yönetiyoruz.",
    icon: "recycle",
    image: SITE_MEDIA.solarFacility,
    imageAlt: "Sürdürülebilir tesis yönetimi ve döngüsel kaynak kullanımı",
    scope: [
      "3 yıllık Endüstriyel Atık Yönetim Planı (EAYP) hazırlanması ve İl Müdürlüğü onayı",
      "Atık Yönetimi Uygulaması (MoTAT / TABS) yıllık beyan ve sevk kontrolü",
      "Tehlikeli ve tehlikesiz geçici atık depolama sahası teknik projelendirme danışmanlığı",
      "Sıfır Atık Yönetim Sistemi kurulumu ve Sıfır Atık Bilgi Sistemi belge başvurusu",
      "Ambalaj Atıkları Bilgi Sistemi bildirimleri ve GEKAP uyum kontrolleri",
    ],
    regulations: [
      "Atık Yönetimi Yönetmeliği",
      "Sıfır Atık Yönetmeliği",
      "Ambalaj Atıklarının Kontrolü Yönetmeliği",
    ],
    deliverables: [
      "Onaylı Endüstriyel Atık Yönetim Planı",
      "Tesis Atık Kod Envanteri ve Etiketleme Rehberi",
      "Sıfır Atık Belgesi Başvuru Dosyası",
      "Yıllık Atık ve Ambalaj Beyan Özetleri",
    ],
    process: [
      {
        stepNumber: "01",
        title: "Atık Karakterizasyonu ve Kodlama",
        description:
          "Üretim ve destek proseslerinden kaynaklanan tüm atık akışları tespit edilerek 6 haneli atık kodlarıyla sınıflandırılır.",
      },
      {
        stepNumber: "02",
        title: "Depolama ve Toplama Altyapısı",
        description:
          "Sızdırmazlık, havalandırma, etiketleme ve renk skalası standartlarına göre geçici depolama ve sıfır atık noktaları planlanır.",
      },
      {
        stepNumber: "03",
        title: "Plan Onayı ve Lisanslı Firma Eşleştirme",
        description:
          "EAYP dosyası İl Müdürlüğü onayına sunulur; bertaraf ve geri kazanım sözleşmelerinin lisans geçerlilikleri doğrulanır.",
      },
      {
        stepNumber: "04",
        title: "MoTAT İzleme ve Yıllık Beyan",
        description:
          "Atık taşıma formları, kütle denge kayıtları ve TABS bildirimleri yasal süreler içinde eksiksiz tamamlanır.",
      },
    ],
    faqs: [
      {
        question: "Endüstriyel Atık Yönetim Planı ne kadar süreyle geçerlidir?",
        answer:
          "İl Müdürlüğü tarafından onaylanan Endüstriyel Atık Yönetim Planı 3 yıl geçerlidir. Süre dolmadan en az 3 ay önce yenileme başvurusu yapılmalıdır.",
      },
      {
        question: "Tehlikeli atıklar tesis sahasında en fazla ne kadar süre depolanabilir?",
        answer:
          "Tehlikeli atıklar geçici depolama alanında en fazla 180 gün (6 ay), tehlikesiz atıklar ise en fazla 1 yıl süreyle mevzuata uygun koşullarda bekletilebilir.",
      },
    ],
  },
  {
    slug: "karbon-ayak-izi-ve-surdurulebilirlik",
    index: "06",
    code: "SRV-KAI",
    title: "Karbon Ayak İzi, SKDM (CBAM) ve ESG Raporlama",
    shortTitle: "Karbon & SKDM",
    summary:
      "ISO 14064-1 kurumsal karbon envanteri, ISO 14067 ürün karbon ayak izi, AB Sınırda Karbon Düzenleme Mekanizması (SKDM) raporlaması ve azaltım yol haritaları.",
    overview:
      "Avrupa Yeşil Mutabakatı ve Sınırda Karbon Düzenleme Mekanizması (SKDM / CBAM), ihracatçı sanayi kuruluşları için karbon yönetimini doğrudan ticari rekabet unsuruna dönüştürdü. Doğrulanabilir veri mimarisiyle Kapsam 1, 2 ve 3 emisyon envanterlerinizi oluşturuyor, üçüncü taraf doğrulama denetimlerine hazır hale getiriyoruz.",
    icon: "leaf",
    image: SITE_MEDIA.heroForest,
    imageAlt: "İklim değişikliği uyumu, karbon yönetimi ve doğal ekosistemler",
    scope: [
      "ISO 14064-1 standardına uygun kurumsal sera gazı envanteri hesaplaması (Kapsam 1-2-3)",
      "ISO 14067 ürün karbon ayak izi ve yaşam döngüsü (LCA) analizi",
      "AB SKDM (CBAM) kapsamında gömülü emisyon hesaplaması ve ithalatçı bildirim tabloları",
      "ISO 14046 su ayak izi değerlendirmesi ve kaynak verimliliği analizi",
      "TSRS / GRI uyumlu kurumsal sürdürülebilirlik raporu teknik veri hazırlığı",
    ],
    regulations: [
      "Sera Gazı Emisyonlarının Takibi Hakkında Yönetmelik",
      "AB (EU) 2023/956 SKDM (CBAM) Tüzüğü",
      "ISO 14064-1, ISO 14067 ve GHG Protocol Standartları",
    ],
    deliverables: [
      "Kurumsal Sera Gazı Envanter Raporu",
      "SKDM / CBAM İletişim Şablonu ve Hesaplama Modeli",
      "Doğrulama Denetimi Hazırlık Dosyası",
      "Orta ve Uzun Vadeli Dekarbonizasyon Yol Haritası",
    ],
    process: [
      {
        stepNumber: "01",
        title: "Organizasyonel ve Operasyonel Sınırlar",
        description:
          "Tesis, enerji tüketimleri, proses girdileri ve tedarik zinciri sınırları ISO 14064-1 / CBAM metodolojisine göre tanımlanır.",
      },
      {
        stepNumber: "02",
        title: "Veri Toplama ve Kalite Kontrolü",
        description:
          "Yakıt, elektrik, hammadde, lojistik ve atık verileri fatura ve sayaç bazlı olarak doğrulanabilir formatta toplanır.",
      },
      {
        stepNumber: "03",
        title: "Emisyon Hesaplama ve Belirsizlik Analizi",
        description:
          "Güncel IPCC, DEFRA ve ulusal emisyon faktörleri kullanılarak karbon envanteri ve gömülü emisyon değerleri hesaplanır.",
      },
      {
        stepNumber: "04",
        title: "Doğrulama Desteği ve Azaltım Planı",
        description:
          "Akredite doğrulayıcı kuruluş denetimlerine teknik destek verilir; enerji ve proses kaynaklı azaltım senaryoları sunulur.",
      },
    ],
    faqs: [
      {
        question: "SKDM (CBAM) hangi sektörleri öncelikli olarak kapsıyor?",
        answer:
          "İlk fazda demir-çelik, alüminyum, çimento, gübre, elektrik ve hidrojen sektörleri kapsamdadır; Avrupa Birliği'ne doğrudan veya dolaylı ihracat yapan tedarikçilerden gömülü emisyon verisi talep edilmektedir.",
      },
      {
        question: "Karbon ayak izi raporu akredite doğrulamaya hazır şekilde mi teslim edilir?",
        answer:
          "Evet. Tüm hesaplama tabloları, emisyon faktörü kaynakları ve belirsizlik analizleri ISO 14064-3 doğrulama denetim kriterlerine uygun şeffaf denetim izi ile teslim edilir.",
      },
    ],
  },
  {
    slug: "emisyon-ve-cevre-olcum-koordinasyonu",
    index: "07",
    code: "SRV-EOK",
    title: "Emisyon, Deşarj ve Çevre Ölçüm Koordinasyonu",
    shortTitle: "Ölçüm Koordinasyonu",
    summary:
      "Baca gazı emisyonları, atıksu analizleri, çevresel gürültü ve hava kalitesi modellemelerinin akredite laboratuvarlarla teknik koordinasyonu ve değerlendirmesi.",
    overview:
      "Çevre mevzuatında sınır değerlerin sağlanması, yalnızca ölçüm yaptırmakla değil ölçüm parametrelerinin doğru belirlenmesi ve sonuçların prosesle ilişkilendirilmesiyle mümkündür. Tesisinizin tabi olduğu tüm periyodik ölçümleri akredite laboratuvarlarla koordine ediyor, teknik raporları mevzuat sınır değerlerine göre denetliyoruz.",
    icon: "activity",
    image: SITE_MEDIA.gridInfrastructure,
    imageAlt: "Endüstriyel tesislerde çevresel ölçüm ve emisyon kontrolü",
    scope: [
      "Tesis prosesine göre zorunlu emisyon ve imisyon ölçüm parametrelerinin belirlenmesi",
      "Bakanlıkça yetkilendirilmiş akredite laboratuvar ölçüm planlaması ve saha nezareti",
      "Hava kalitesi dağılım modelleme raporlarının teknik kontrolü",
      "Atıksu arıtma tesisi çıkış suyu periyodik analiz takibi ve SKKY değerlendirmesi",
      "Çevresel gürültü haritalama ve akustik rapor süreç yönetimi",
    ],
    regulations: [
      "Sanayi Kaynaklı Hava Kirliliğinin Kontrolü Yönetmeliği (SKHKKY)",
      "Su Kirliliği Kontrolü Yönetmeliği (SKKY)",
      "Çevresel Gürültü Kontrol Yönetmeliği",
    ],
    deliverables: [
      "Yıllık Çevresel Ölçüm ve Analiz Takvimi",
      "Ölçüm Sonuçları Mevzuat Karşılaştırma Raporu",
      "Sınır Değer Aşımı İçin İyileştirme Öneri Raporu",
      "Teyit Ölçümü Kontrol Dosyası",
    ],
    process: [
      {
        stepNumber: "01",
        title: "Parametre ve Örnekleme Noktası Tespiti",
        description:
          "Baca çapları, yakıt türü, deşarj debisi ve gürültü kaynaklarına göre zorunlu ölçüm kapsamı belirlenir.",
      },
      {
        stepNumber: "02",
        title: "Saha Hazırlığı ve Laboratuvar Koordinasyonu",
        description:
          "Ölçüm delikleri, platform güvenliği ve tam kapasite çalışma koşulları sağlanarak akredite ekip sahaya yönlendirilir.",
      },
      {
        stepNumber: "03",
        title: "Rapor Denetimi ve Sınır Değer Analizi",
        description:
          "Gelen laboratuvar raporları yönetmelik tabloları ve önceki dönem verileriyle karşılaştırılarak teknik doğrulamadan geçirilir.",
      },
      {
        stepNumber: "04",
        title: "İyileştirme ve Periyodik Teyit",
        description:
          "Limit değerlere yakın parametreler için filtrasyon veya arıtma optimizasyon önerileri hazırlanır.",
      },
    ],
    faqs: [
      {
        question: "Emisyon teyit ölçümleri hangi aralıklarla yapılmalıdır?",
        answer:
          "Çevre İzni alan tesislerde emisyon ölçüm raporunun geçerlilik süresi yönetmelik uyarınca 2 yıldır; bu süre dolmadan teyit ölçümlerinin yenilenmesi gerekir.",
      },
      {
        question: "Akredite laboratuvar seçimini kim yapar?",
        answer:
          "Ölçümlerin geçerli olabilmesi için Çevre, Şehircilik ve İklim Değişikliği Bakanlığı Yeterlik Belgesine ve TÜRKAK akreditasyonuna sahip laboratuvarlarla çalışılır; teklif ve kapsam değerlendirmesinde işletmeye teknik danışmanlık sağlarız.",
      },
    ],
  },
];
