// ─────────────────────────────────────────────────────────────
// İŞLETME BİLGİLERİ
// "DOLDURUN" yazan alanlar yer tutucudur. Site yayına alınmadan önce
// gerçek bilgilerle değiştirilmelidir; bu bilgiler hem sayfalarda hem de
// Google'a giden yapısal veride (JSON-LD) kullanılır.
// ─────────────────────────────────────────────────────────────
export const site = {
  ad: 'Kıbrıs Klima Servisi',
  url: 'https://kibrisklimaservisi.com.tr',
  aciklama:
    'Kuzey Kıbrıs genelinde klima montajı, bakımı, arıza onarımı ve gaz dolumu. Lefkoşa, Girne, Gazimağusa, İskele, Güzelyurt ve Lefke bölgelerine yerinde servis.',

  telefonGorunen: '0539 104 20 72',
  telefonE164: '+905391042072',
  // WhatsApp numarası (başında + olmadan, ülke koduyla). Telefonla aynı varsayıldı.
  whatsapp: '905391042072',
  // DOLDURUN: e-posta adresi (boş kalırsa sitede gösterilmez)
  eposta: '',

  // İşletme adresi (boş kalan alanlar sitede ve şemada gösterilmez)
  adres: {
    sokak: 'Mehmet Akif Caddesi',
    ilce: 'Lefkoşa',
    postaKodu: '99010',
    ulkeKodu: 'CY',
  },
  // Harita koordinatı (Google İşletme kaydından alındı)
  konum: { enlem: 35.1873449, boylam: 33.3506131 } as { enlem: number; boylam: number } | null,

  // Çalışma saatleri: Google İşletme kaydındaki "24 saat açık" bilgisiyle aynı tutuldu.
  // Değişirse burayı ve Google kaydını birlikte güncelleyin.
  calismaSaatleri: [
    { gunler: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], acilis: '00:00', kapanis: '23:59' },
  ] as { gunler: string[]; acilis: string; kapanis: string }[],
  calismaSaatleriMetin: 'Her gün, 24 saat açık',
  calismaSaatleriMetinEn: 'Open 24 hours, every day',

  // Google İşletme kaydı. Facebook, Instagram vb. bağlantıları da buraya eklenebilir.
  haritaLinki: 'https://www.google.com/maps?cid=16039348655056518736',
  sosyal: ['https://www.google.com/maps?cid=16039348655056518736'] as string[],

  // DOLDURUN (isteğe bağlı): Hakkımızda sayfasında gösterilir
  kurulusYili: null as number | null,
  yetkili: '', // işletme sahibi / usta adı

  // DOLDURUN: gerçek müşteri yorumları. Boşken ana sayfada yorum bölümü görünmez.
  // Örnek: { ad: 'A. Yılmaz', bolge: 'Girne', metin: '...' }
  yorumlar: [] as { ad: string; bolge: string; metin: string }[],
};

export const whatsappLink = (mesaj = 'Merhaba, klima servisi hakkında bilgi almak istiyorum.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mesaj)}`;

export const telLink = `tel:${site.telefonE164}`;

// ─────────────────────────────────────────────────────────────
// HİZMETLER  →  /hizmetler/<slug>/
// ─────────────────────────────────────────────────────────────
export interface Hizmet {
  slug: string;
  ad: string;
  baslik: string; // <title>
  aciklama: string; // meta description
  ozet: string; // kartlarda görünen kısa metin
  giris: string[];
  kapsam: string[];
  surec: { adim: string; detay: string }[];
  sss: { soru: string; cevap: string }[];
  ek?: { baslik: string; paragraflar: string[] }[];
  key?: string; // İngilizce kayıtlarda Türkçe karşılığın slug'ı
}

export const hizmetler: Hizmet[] = [
  {
    slug: 'klima-montaji',
    ad: 'Klima Montajı',
    baslik: 'Klima Montajı – Kıbrıs Klima Servisi',
    aciklama:
      'Kuzey Kıbrıs’ta split, salon tipi ve multi klima montajı. Doğru konum seçimi, vakumlama ve sızdırmazlık testiyle kurulum.',
    ozet: 'Split, salon tipi ve multi sistemlerde vakumlu, sızdırmazlık testli kurulum.',
    giris: [
      'Bir klimanın ne kadar verimli ve ne kadar uzun ömürlü çalışacağı büyük ölçüde montaj gününde belli olur. Yanlış yere asılan iç ünite odayı dengesiz soğutur; vakumlanmadan devreye alınan sistem ise içinde kalan nem yüzünden birkaç yıl içinde kompresör arızasına gider.',
      'Montajda önce odanın büyüklüğüne, güneş alma durumuna ve dış ünitenin yerleşebileceği noktalara bakıyoruz. Ardından bakır boru hattını çekiyor, sistemi vakuma alıyor ve gaz kaçağı testinden geçirdikten sonra cihazı çalıştırıp teslim ediyoruz.',
    ],
    kapsam: [
      'Duvar tipi (split) klima montajı',
      'Salon tipi ve kaset tipi klima montajı',
      'Multi split sistem kurulumu',
      'Bakır boru, izolasyon ve drenaj hattı döşenmesi',
      'Vakumlama ve gaz kaçağı (sızdırmazlık) testi',
      'Dış ünite için konsol ve titreşim takozu montajı',
    ],
    surec: [
      { adim: 'Keşif', detay: 'İç ve dış ünitenin yeri, boru güzergâhı ve elektrik hattı birlikte belirlenir.' },
      { adim: 'Kurulum', detay: 'Üniteler sabitlenir; bakır boru, drenaj ve kablo bağlantıları yapılır.' },
      { adim: 'Vakum ve test', detay: 'Sistem vakuma alınır, basınç altında kaçak kontrolü yapılır.' },
      { adim: 'Devreye alma', detay: 'Cihaz çalıştırılır, üfleme sıcaklığı ölçülür ve kullanım anlatılır.' },
    ],
    sss: [
      {
        soru: 'Klima montajı ne kadar sürer?',
        cevap:
          'Standart bir split klimanın montajı, boru mesafesi kısaysa ve duvar delme işlemi sorunsuz ilerlerse genellikle birkaç saat içinde tamamlanır. Uzun boru hattı veya zor erişimli dış ünite konumu süreyi uzatabilir.',
      },
      {
        soru: 'Vakumlama neden gerekli?',
        cevap:
          'Vakumlama, boru hattındaki havayı ve nemi sistemden çıkarır. Nem içeride kalırsa soğutucu gazla tepkimeye girer, verimi düşürür ve kompresörün ömrünü kısaltır.',
      },
      {
        soru: 'Klimayı kendi aldım, sadece montaj yaptırabilir miyim?',
        cevap: 'Evet. Cihazı nereden aldığınızdan bağımsız olarak montaj hizmeti veriyoruz.',
      },
    ],
  },
  {
    slug: 'klima-bakimi',
    ad: 'Klima Bakımı ve Temizliği',
    baslik: 'Klima Bakımı ve Temizliği – Kıbrıs Klima Servisi',
    aciklama:
      'Kuzey Kıbrıs’ta periyodik klima bakımı: filtre ve petek temizliği, drenaj kontrolü, gaz basıncı ölçümü. Koku, su akıtma ve verim kaybına karşı bakım.',
    ozet: 'Filtre, petek ve drenaj temizliği; gaz basıncı ve elektrik bağlantı kontrolü.',
    giris: [
      'Kıbrıs’ta klimalar yılın büyük bölümünde çalışır; yazın soğutmada, kışın ısıtmada. Bu kadar yoğun kullanılan bir cihazda filtreler ve petekler hızla toz, nem ve küf tutar. Sonuç: kötü koku, zayıf üfleme, su akıtma ve yükselen elektrik faturası.',
      'Bakımda iç ünitenin filtrelerini ve evaporatör peteğini temizliyor, drenaj hattını açıyor, dış ünite peteğini yıkıyor ve gaz basıncıyla elektrik bağlantılarını kontrol ediyoruz. Amaç, cihazı ilk günkü hava debisine ve soğutma performansına yaklaştırmak.',
    ],
    kapsam: [
      'İç ünite filtre ve evaporatör petek temizliği',
      'Fan ve üfleme kanalının temizlenmesi',
      'Drenaj tavası ve hattının açılması',
      'Dış ünite (kondenser) petek yıkaması',
      'Gaz basıncı ve üfleme sıcaklığı ölçümü',
      'Elektrik bağlantıları ve kumanda kontrolü',
    ],
    surec: [
      { adim: 'Ön kontrol', detay: 'Cihaz çalıştırılır; üfleme, ses ve koku durumu not edilir.' },
      { adim: 'İç ünite', detay: 'Filtreler, petek, fan ve drenaj tavası temizlenir.' },
      { adim: 'Dış ünite', detay: 'Kondenser peteği yıkanır, fan ve bağlantılar kontrol edilir.' },
      { adim: 'Ölçüm', detay: 'Gaz basıncı ve üfleme sıcaklığı ölçülerek sonuç size aktarılır.' },
    ],
    sss: [
      {
        soru: 'Klima bakımı ne sıklıkla yapılmalı?',
        cevap:
          'Ev kullanımında yılda en az bir kez, tercihen yaz sezonu başlamadan önce bakım yaptırılması önerilir. Sahile yakın, tozlu ortamlarda veya iş yerlerinde yılda iki bakım daha sağlıklıdır.',
      },
      {
        soru: 'Klimam kötü kokuyor, bakım çözer mi?',
        cevap:
          'Kokunun en yaygın nedeni petekte ve drenaj tavasında biriken küf ve bakteridir. Petek ve tava temizliği çoğu durumda kokuyu giderir.',
      },
      {
        soru: 'Filtreleri kendim yıkamam yeterli mi?',
        cevap:
          'Filtreleri düzenli yıkamak faydalıdır ama yeterli değildir. Filtrenin arkasındaki petek, fan ve drenaj hattı ancak cihaz açılarak temizlenebilir.',
      },
    ],
  },
  {
    slug: 'klima-tamiri',
    ad: 'Klima Arıza ve Tamiri',
    baslik: 'Klima Arıza ve Tamiri – Kıbrıs Klima Servisi',
    aciklama:
      'Soğutmayan, su akıtan, ses yapan veya hata kodu veren klimalar için Kuzey Kıbrıs’ta yerinde arıza tespiti ve onarım.',
    ozet: 'Soğutmama, su akıtma, ses ve hata kodlarında yerinde arıza tespiti ve onarım.',
    giris: [
      'Klima arızalarının çoğu birkaç belirtiyle kendini gösterir: cihaz çalışır ama soğutmaz, iç üniteden su damlar, dış ünite devreye girmez ya da ekranda hata kodu yanıp söner. Aynı belirtinin arkasında basit bir tıkanıklık da olabilir, kart veya kompresör arızası da.',
      'Bu yüzden önce ölçüm yapıyoruz: gaz basıncı, akım değerleri, sensörler ve kart çıkışları kontrol edilir. Arızanın kaynağını ve yapılması gereken işlemi size anlattıktan sonra onarıma geçiyoruz.',
    ],
    kapsam: [
      'Soğutmama ve ısıtmama arızaları',
      'İç üniteden su akıtma',
      'Dış ünitenin çalışmaması, kompresör ve kapasitör arızaları',
      'Elektronik kart ve sensör arızaları',
      'Fan motoru arızaları ve anormal ses',
      'Hata kodu veren inverter klimalar',
    ],
    surec: [
      { adim: 'Belirti', detay: 'Telefonda cihazın markasını ve gördüğünüz belirtiyi alırız.' },
      { adim: 'Tespit', detay: 'Yerinde ölçüm yaparak arızanın kaynağını buluruz.' },
      { adim: 'Bilgilendirme', detay: 'Yapılacak işlemi ve maliyeti onarımdan önce size bildiririz.' },
      { adim: 'Onarım', detay: 'Onayınızla onarımı yapar, cihazı çalıştırarak test ederiz.' },
    ],
    sss: [
      {
        soru: 'Klimam çalışıyor ama soğutmuyor, neden olabilir?',
        cevap:
          'En sık görülen nedenler gaz eksikliği (kaçak), kirli filtre ve petekler, dış ünite fanının veya kompresörün devreye girmemesi ve sensör arızalarıdır. Kesin neden ölçümle belirlenir.',
      },
      {
        soru: 'İç üniteden su damlıyor, ne yapmalıyım?',
        cevap:
          'Çoğunlukla drenaj hattı tıkanmıştır veya cihaz terazisinde değildir. Su hasarını önlemek için cihazı kapatıp servis çağırmanız doğru olur.',
      },
      {
        soru: 'Hangi marka klimalara bakıyorsunuz?',
        cevap: 'Marka ayrımı yapmadan, split ve inverter klimaların arıza tespiti ve onarımını yapıyoruz.',
      },
    ],
  },
  {
    slug: 'klima-gaz-dolumu',
    ad: 'Klima Gaz Dolumu',
    baslik: 'Klima Gaz Dolumu – Kıbrıs Klima Servisi',
    aciklama:
      'R32 ve R410A klima gaz dolumu. Önce kaçak tespiti ve onarımı, ardından vakum ve tartılı gaz şarjı. Kuzey Kıbrıs geneli servis.',
    ozet: 'Kaçak tespiti, vakum ve teraziyle ölçülü R32 / R410A gaz şarjı.',
    giris: [
      'Klima gazı normal kullanımda tükenmez; kapalı bir devrede dolaşır. Gaz eksilmişse sistemde bir kaçak vardır. Kaçağı bulup onarmadan yapılan dolum, birkaç ay sonra aynı sorunla yeniden karşılaşmanız demektir.',
      'Bu nedenle gaz dolumuna kaçak kontrolüyle başlıyoruz. Kaçak noktası onarıldıktan sonra sistemi vakuma alıyor ve cihazın etiketinde yazan miktarda gazı teraziyle tartarak şarj ediyoruz.',
    ],
    kapsam: [
      'Gaz basıncı ölçümü',
      'Kaçak tespiti ve kaçak noktasının onarımı',
      'Sistemin vakuma alınması',
      'R32 ve R410A gaz şarjı',
      'Tartılı (ölçülü) dolum',
      'Dolum sonrası performans testi',
    ],
    surec: [
      { adim: 'Ölçüm', detay: 'Mevcut gaz basıncı ve üfleme sıcaklığı ölçülür.' },
      { adim: 'Kaçak tespiti', detay: 'Bağlantı noktaları ve boru hattı kaçak açısından kontrol edilir.' },
      { adim: 'Vakum', detay: 'Onarım sonrası sistemdeki hava ve nem vakumla alınır.' },
      { adim: 'Dolum', detay: 'Cihaza uygun gaz, üretici değerine göre tartılarak şarj edilir.' },
    ],
    sss: [
      {
        soru: 'Klimaya her yıl gaz basmak gerekir mi?',
        cevap:
          'Hayır. Sağlıklı bir sistemde gaz eksilmez. Her yıl gaz ihtiyacı doğuyorsa sistemde kaçak vardır ve önce bu kaçak giderilmelidir.',
      },
      {
        soru: 'Gazın eksildiğini nasıl anlarım?',
        cevap:
          'Soğutmanın zayıflaması, iç ünite peteğinde veya dış ünite bağlantılarında buzlanma ve cihazın sürekli çalışıp ortamı soğutamaması tipik belirtilerdir.',
      },
      {
        soru: 'Klimamda hangi gaz var?',
        cevap:
          'Gaz tipi dış ünitenin etiketinde yazar. Yeni nesil inverter klimaların çoğunda R32, bir önceki nesilde ağırlıklı olarak R410A kullanılır. Gazlar birbirinin yerine kullanılamaz.',
      },
    ],
  },
  {
    slug: 'klima-sokme-takma',
    ad: 'Klima Sökme Takma',
    baslik: 'Klima Sökme Takma ve Taşıma – Kıbrıs Klima Servisi',
    aciklama:
      'Taşınma ve tadilatta klima sökme takma hizmeti. Gaz toplama (pump down), güvenli söküm ve yeni adreste vakumlu montaj.',
    ozet: 'Taşınma ve tadilatta gaz toplamalı söküm, yeni yerde vakumlu yeniden montaj.',
    giris: [
      'Ev veya iş yeri taşırken klimayı da götürmek mümkündür; yeter ki söküm doğru yapılsın. Gaz dış üniteye toplanmadan sökülen klima gazını kaybeder, açık kalan boru uçlarından içeri nem ve toz girer.',
      'Sökümde önce gazı dış ünitede topluyor (pump down), ardından üniteleri ve boru hattını söküp uçlarını kapatıyoruz. Yeni adreste montaj, sıfır bir cihazda olduğu gibi vakum ve kaçak testiyle yapılır.',
    ],
    kapsam: [
      'Gazın dış üniteye toplanması (pump down)',
      'İç ve dış ünitenin sökülmesi',
      'Boru uçlarının kapatılarak korunması',
      'Yeni adreste yeniden montaj',
      'Gerekirse boru hattının uzatılması veya yenilenmesi',
      'Vakum, kaçak testi ve devreye alma',
    ],
    surec: [
      { adim: 'Gaz toplama', detay: 'Soğutucu gaz dış üniteye alınır, vanalar kapatılır.' },
      { adim: 'Söküm', detay: 'Üniteler ve boru hattı sökülür, uçlar kapatılır.' },
      { adim: 'Yeniden montaj', detay: 'Yeni konumda üniteler sabitlenir ve bağlantılar yapılır.' },
      { adim: 'Test', detay: 'Sistem vakumlanır, kaçak testi yapılır ve çalıştırılır.' },
    ],
    sss: [
      {
        soru: 'Sökülen klimaya yeniden gaz basmak gerekir mi?',
        cevap:
          'Gaz dış üniteye düzgün toplandıysa ve yeni boru mesafesi benzerse çoğunlukla ek gaz gerekmez. Boru hattı uzarsa üretici değerine göre ilave yapılır.',
      },
      {
        soru: 'Eski bakır borular tekrar kullanılabilir mi?',
        cevap:
          'Ezilme, kırılma veya izolasyon hasarı yoksa ve uzunluğu yeni yere uyuyorsa kullanılabilir. Aksi durumda yenilenmesi daha güvenlidir.',
      },
      {
        soru: 'Sadece söküm yaptırabilir miyim?',
        cevap: 'Evet. Yalnızca söküm ya da yalnızca takma işlemi için de hizmet veriyoruz.',
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// BÖLGELER  →  /<slug>-klima-servisi/
// Her bölgenin metni o bölgeye özgüdür; kopyala-yapıştır bölge
// sayfaları Google tarafından "doorway page" sayılabilir.
// ─────────────────────────────────────────────────────────────
export interface Bolge {
  slug: string;
  ad: string;
  ekli: string; // "Lefkoşa’da"
  aciklama: string;
  giris: string[];
  yerelNot: { baslik: string; metin: string };
  mahalleler: string[];
  sorunlar?: { baslik: string; metin: string }[];
  sss?: { soru: string; cevap: string }[];
  key?: string;
}

export const bolgeler: Bolge[] = [
  {
    slug: 'lefkosa',
    ad: 'Lefkoşa',
    ekli: 'Lefkoşa’da',
    aciklama:
      'Lefkoşa klima servisi: Gönyeli, Hamitköy, Küçük Kaymaklı, Ortaköy ve çevresinde klima montajı, bakımı, tamiri ve gaz dolumu.',
    giris: [
      'Lefkoşa, denizden uzak bir ovada kurulu olduğu için adanın en sıcak yazlarını yaşar; temmuz ve ağustosta öğle sıcaklıkları sık sık 40 °C’nin üzerine çıkar. Klimalar bu dönemde neredeyse aralıksız çalışır ve en küçük verim kaybı hemen hissedilir.',
      'Lefkoşa’da ev, ofis ve dükkânlarda klima montajı, sezon öncesi bakım, arıza onarımı ve gaz dolumu için yerinde servis veriyoruz.',
    ],
    yerelNot: {
      baslik: 'Lefkoşa’da klimalar neden daha çok zorlanır?',
      metin:
        'Mesarya Ovası’nın kuru sıcağı ve tozu, dış ünite peteklerinin hızla kirlenmesine yol açar. Kirli kondenser ısıyı atamaz; kompresör yüksek basınçta çalışır, elektrik tüketimi artar ve cihaz en sıcak saatlerde korumaya geçip durabilir. Lefkoşa’daki klimalarda sezon başlamadan dış ünite yıkaması bu yüzden ayrıca önemlidir.',
    },
    mahalleler: ['Gönyeli', 'Hamitköy', 'Küçük Kaymaklı', 'Ortaköy', 'Yenikent', 'Göçmenköy', 'Taşkınköy', 'Marmara', 'Köşklüçiftlik', 'Haspolat', 'Metehan', 'Dereboyu'],
  },
  {
    slug: 'girne',
    ad: 'Girne',
    ekli: 'Girne’de',
    aciklama:
      'Girne klima servisi: Alsancak, Lapta, Çatalköy, Karaoğlanoğlu ve Esentepe’de klima montajı, bakımı, tamiri ve gaz dolumu.',
    giris: [
      'Girne sahil şeridinde yaz, yüksek nemle birlikte gelir. Nem, klimanın yükünü artırır: cihaz yalnızca havayı soğutmakla kalmaz, havadaki suyu da yoğuşturmak zorundadır. Drenaj hattı tıkalı bir klima, nemli günlerde ilk olarak su akıtarak haber verir.',
      'Girne merkez ve sahil boyunca villa, apartman, otel ve iş yerlerinde klima montajı, bakımı, tamiri ve gaz dolumu hizmeti veriyoruz.',
    ],
    yerelNot: {
      baslik: 'Denize yakın evlerde tuz ve korozyon',
      metin:
        'Sahile yakın yapılarda dış üniteler tuzlu deniz havasına sürekli maruz kalır. Tuz, alüminyum kondenser kanatçıklarını ve bakır boru bağlantılarını zamanla aşındırır; gaz kaçaklarının önemli bir kısmı bu korozyon noktalarından başlar. Düzenli tatlı suyla petek yıkaması ve bağlantıların kontrolü, sahil evlerinde cihaz ömrünü belirgin biçimde uzatır.',
    },
    mahalleler: ['Girne Merkez', 'Alsancak', 'Lapta', 'Karaoğlanoğlu', 'Çatalköy', 'Ozanköy', 'Bellapais', 'Karakum', 'Doğanköy', 'Esentepe', 'Karşıyaka', 'Zeytinlik'],
  },
  {
    slug: 'gazimagusa',
    ad: 'Gazimağusa',
    ekli: 'Gazimağusa’da',
    aciklama:
      'Gazimağusa klima servisi: Sakarya, Karakol, Baykal, Tuzla ve Yeni Boğaziçi’nde klima montajı, bakımı, tamiri ve gaz dolumu.',
    giris: [
      'Gazimağusa hem liman kenti hem de üniversite şehri. Öğrenci evleri ve kiralık dairelerde klimalar sık el değiştirir, çoğu zaman yıllarca bakım görmeden kullanılır. Yeni taşındığınız evde klima kötü kokuyor ya da yeterince soğutmuyorsa, ilk iş kapsamlı bir bakım yaptırmaktır.',
      'Gazimağusa merkez ve çevresinde ev, öğrenci dairesi, ofis ve dükkânlar için klima montajı, bakımı, arıza onarımı ve gaz dolumu yapıyoruz.',
    ],
    yerelNot: {
      baslik: 'Kiralık dairelerde ihmal edilen klimalar',
      metin:
        'Uzun süre bakımsız kalan klimalarda petekler küf tutar, drenaj tavasında birikinti oluşur. Bu durum hem kötü kokuya hem de solunum yolu şikâyetlerine neden olabilir. Yeni bir eve taşınırken klimaların bakım geçmişini sormak ve gerekiyorsa sezon başında temizletmek, yaz ortasında yaşanacak arızaların önüne geçer.',
    },
    mahalleler: ['Sakarya', 'Karakol', 'Baykal', 'Çanakkale', 'Dumlupınar', 'Maraş', 'Suriçi', 'Tuzla', 'Yeni Boğaziçi', 'Mormenekşe', 'Mutluyaka'],
  },
  {
    slug: 'iskele',
    ad: 'İskele',
    ekli: 'İskele’de',
    aciklama:
      'İskele klima servisi: Long Beach, Boğaz, Bafra ve Yeni Erenköy’de site, yazlık ve villalar için klima montajı, bakımı ve tamiri.',
    giris: [
      'İskele ve Long Beach hattı, son yıllarda yükselen siteler ve yazlık dairelerle adanın en hızlı büyüyen bölgelerinden biri. Buradaki klimaların önemli bir kısmı yılın belirli aylarında kullanılıp uzun süre kapalı kalır.',
      'İskele’de yeni teslim dairelerde klima montajı, yazlıklarda sezon açılış bakımı, arıza onarımı ve gaz dolumu için hizmet veriyoruz.',
    ],
    yerelNot: {
      baslik: 'Aylarca kapalı kalan yazlık klimaları',
      metin:
        'Uzun süre çalıştırılmayan klimalarda drenaj hattı kurur ve tıkanır, iç ünitede nem kaynaklı küf oluşur, dış ünitede ise böcek ve kuş yuvaları fanı engelleyebilir. Yazlığa gelmeden önce yapılacak bir sezon açılış bakımı, cihazın ilk çalıştırmada su akıtması veya koku yapması gibi sorunları önler. Sahile yakın sitelerde tuz kaynaklı korozyon kontrolü de bakımın parçası olmalıdır.',
    },
    mahalleler: ['İskele Merkez', 'Long Beach', 'Boğaz', 'Bafra', 'Yeni Erenköy', 'Mehmetçik', 'Ötüken', 'Yarköy', 'Dipkarpaz'],
  },
  {
    slug: 'guzelyurt',
    ad: 'Güzelyurt',
    ekli: 'Güzelyurt’ta',
    aciklama:
      'Güzelyurt klima servisi: Güzelyurt merkez, Bostancı, Yayla ve Aydınköy’de klima montajı, bakımı, tamiri ve gaz dolumu.',
    giris: [
      'Güzelyurt, narenciye bahçeleriyle çevrili, ağırlıklı olarak müstakil evlerden oluşan bir bölge. Müstakil evlerde dış ünite çoğunlukla bahçe seviyesinde veya alçak bir duvarda durur; bu da cihazı toza, toprağa ve bitki artıklarına açık hâle getirir.',
      'Güzelyurt ve köylerinde evler, iş yerleri ve tarımsal işletmeler için klima montajı, bakımı, arıza onarımı ve gaz dolumu yapıyoruz.',
    ],
    yerelNot: {
      baslik: 'Bahçe seviyesindeki dış üniteler',
      metin:
        'Zemine yakın dış ünitelerde petekler yaprak, polen ve toprak tozuyla hızla kapanır; sulama suyunun sürekli sıçradığı noktalarda kireç ve pas oluşur. Üniteyi zeminden yükselten bir konsol, çevresinde hava akışı için bırakılan boşluk ve yılda bir petek yıkaması, bu bölgedeki klimalarda en sık karşılaştığımız verim kayıplarını giderir.',
    },
    mahalleler: ['Güzelyurt Merkez', 'Bostancı', 'Yayla', 'Aydınköy', 'Zümrütköy', 'Kalkanlı', 'Serhatköy', 'Akçay', 'Gaziveren'],
  },
  {
    slug: 'lefke',
    ad: 'Lefke',
    ekli: 'Lefke’de',
    aciklama:
      'Lefke klima servisi: Lefke merkez, Gemikonağı, Cengizköy ve Yeşilyurt’ta klima montajı, bakımı, tamiri ve gaz dolumu.',
    giris: [
      'Lefke, bir yanında deniz bir yanında Trodos etekleriyle adanın batı ucunda yer alır. Bölgede hem taş duvarlı eski evler hem de üniversite çevresindeki yeni apartmanlar bulunur; ikisinde klima montajının gerektirdikleri birbirinden farklıdır.',
      'Lefke, Gemikonağı ve çevre köylerde klima montajı, bakımı, arıza onarımı ve gaz dolumu için yerinde servis veriyoruz.',
    ],
    yerelNot: {
      baslik: 'Eski taş evlerde klima montajı',
      metin:
        'Kalın taş veya kerpiç duvarlarda boru geçişi için delik açmak, standart tuğla duvara göre daha fazla özen ister; yanlış açılan delik duvarda çatlağa ve su sızıntısına yol açabilir. Bu tür yapılarda boru güzergâhını mümkün olduğunca kısa tutmak, mevcut pencere veya havalandırma boşluklarını değerlendirmek ve drenaj eğimini baştan doğru vermek gerekir.',
    },
    mahalleler: ['Lefke Merkez', 'Gemikonağı', 'Cengizköy', 'Yeşilyurt', 'Doğancı', 'Yedidalga', 'Bağlıköy', 'Yeşilırmak'],
  },
];

export const bolgeYolu = (b: Bolge) => `/${b.slug}-klima-servisi/`;
export const hizmetYolu = (h: Hizmet) => `/hizmetler/${h.slug}/`;
