// Hizmet ve bölge sayfalarının genişletilmiş (Türkçe) içeriği.
// Anahtarlar site.ts içindeki slug değerleridir.

export const hizmetEk: Record<string, { baslik: string; paragraflar: string[] }[]> = {
  'klima-montaji': [
    {
      baslik: 'Doğru kapasite (BTU) nasıl seçilir?',
      paragraflar: [
        'Kaba bir başlangıç olarak 12–15 m² bir oda için 9.000 BTU, 20–25 m² için 12.000 BTU, 30–35 m² için 18.000 BTU ve 40 m² üzeri salonlar için 24.000 BTU düşünülür. Ancak Kıbrıs koşullarında metrekare tek başına yeterli değildir: öğleden sonra güneş alan batı cepheli odalar, çatı altındaki üst katlar ve geniş cam yüzeyli salonlar çoğu zaman bir üst kapasiteye ihtiyaç duyar.',
        'Küçük seçilen klima ortamı soğutamaz ve sürekli tam güçte çalışarak hem faturayı yükseltir hem erken yıpranır. Gereğinden büyük seçilen klima ise odayı çok hızlı soğutup durur; sık dur-kalk yapar ve havadaki nemi yeterince alamadığı için ortam serin ama yapış yapış kalır. Bu yüzden kapasiteyi keşifte, odayı görerek belirlemek en sağlıklısıdır.',
      ],
    },
    {
      baslik: 'İç ve dış ünite nereye konmalı?',
      paragraflar: [
        'İç ünite, havayı doğrudan yatağın veya oturma alanının üzerine üflemeyecek, önü perde ya da dolapla kapanmayacak bir duvara asılmalıdır. Tavanla arasında hava emişi için boşluk kalmalı, yoğuşma suyunun kendi eğimiyle akabilmesi için drenaj güzergâhı baştan planlanmalıdır.',
        'Dış ünite için üç şey önemlidir: çevresinde rahat hava akışı olması, bakım için erişilebilmesi ve iç üniteye mümkün olduğunca yakın durması. Kapalı balkon içine ya da dar bir aydınlığa konan dış ünite, attığı sıcak havayı geri emer ve verimi düşer. Boru hattı uzadıkça da kapasite kaybı artar; çok uzun hatlarda üreticinin belirttiği kadar ilave gaz gerekir.',
      ],
    },
  ],
  'klima-bakimi': [
    {
      baslik: 'Bakım zamanının geldiğini gösteren belirtiler',
      paragraflar: [
        'Klima ilk açıldığında küf ya da rutubet kokusu geliyorsa, üfleme gücü eskisine göre belirgin biçimde azaldıysa, iç üniteden su damlıyorsa veya cihaz ayarlanan sıcaklığa ulaşmak için eskisinden çok daha uzun çalışıyorsa bakım vakti gelmiş demektir. Dış ünite peteğinin gözle görülür biçimde tozla kaplanması da aynı anlama gelir.',
        'Bu belirtiler ortaya çıkmadan, yılda bir kez yapılan koruyucu bakım her zaman daha ucuza gelir. Tıkalı bir drenaj hattı zamanında açılmazsa duvara ve mobilyaya su hasarı verir; kirli petekle çalışan kompresör ise yüksek basınç altında yıpranır.',
      ],
    },
    {
      baslik: 'Bakım elektrik faturasını etkiler mi?',
      paragraflar: [
        'Evet. Klima, ısıyı içeriden alıp dışarı atarak çalışır ve bu ısı alışverişi peteklerin yüzeyinde gerçekleşir. Petekler ve filtreler toz tabakasıyla kaplandığında hava geçişi azalır, ısı transferi zorlaşır ve kompresör aynı soğutmayı sağlamak için daha uzun süre, daha yüksek basınçta çalışır.',
        'Temiz bir cihaz ayarlanan sıcaklığa daha çabuk ulaşır ve inverter modellerde kompresör düşük devirde çalışmaya daha erken geçer. Yaz boyunca günde saatlerce çalışan bir klimada bu fark faturaya doğrudan yansır.',
      ],
    },
  ],
  'klima-tamiri': [
    {
      baslik: 'Servis çağırmadan önce kontrol edebilecekleriniz',
      paragraflar: [
        'Bazı sorunlar arıza değildir ve birkaç dakikada çözülür. Önce kumandanın soğutma (COOL) modunda olduğundan ve pillerinin bitmediğinden emin olun; ısıtma ya da yalnızca fan modunda kalmış kumanda en sık yaşanan “soğutmuyor” nedenlerinden biridir. Ardından sigorta kutusunda klimaya ait sigortanın atıp atmadığına bakın.',
        'Filtreleri çıkarıp kontrol edin; tamamen tıkalı filtre üflemeyi neredeyse durdurabilir. Son olarak dış ünitenin önünün eşya, branda veya bitkiyle kapanmadığını kontrol edin. Bunların hiçbiri sorunu çözmüyorsa cihazı zorlamadan kapatıp servis çağırmak, küçük bir arızanın büyümesini önler.',
      ],
    },
    {
      baslik: 'Tamir mi, yeni klima mı?',
      paragraflar: [
        'Kapasitör, fan motoru, sensör veya drenaj kaynaklı arızalar çoğunlukla makul maliyetle onarılır ve cihaz yıllarca kullanılmaya devam eder. Karar, kompresör veya ana kart gibi pahalı parçalar arızalandığında zorlaşır.',
        'Bu durumda cihazın yaşına ve kullandığı gaza bakmak gerekir. On yılını aşmış, özellikle artık üretilmeyen R22 gazıyla çalışan eski cihazlarda büyük bir onarım çoğu zaman ekonomik olmaz; yeni nesil inverter bir klima daha az elektrik tüketerek aradaki farkı zamanla kapatır. Arıza tespitinden sonra iki seçeneği de maliyetiyle birlikte size anlatırız.',
      ],
    },
  ],
  'klima-gaz-dolumu': [
    {
      baslik: 'Gaz kaçağı en çok nerede olur?',
      paragraflar: [
        'Kaçakların büyük bölümü, iç ve dış üniteyi bakır boruya bağlayan rakor (havşa) bağlantılarında görülür. Montaj sırasında düzgün açılmamış bir havşa veya yeterince sıkılmamış bir somun, aylar içinde gazın yavaş yavaş kaçmasına yol açar. Servis vanaları ve vana kapakları ikinci sırada gelir.',
        'Sahile yakın bölgelerde tuzlu havanın aşındırdığı dış ünite peteği ve bakır dirsekler de sık karşılaşılan kaçak noktalarıdır. Kaçak yerinde çoğu zaman yağ lekesi oluşur; kesin tespit için sistem basınç altında köpük veya elektronik dedektörle kontrol edilir.',
      ],
    },
    {
      baslik: 'Eksik veya fazla gaz cihaza ne yapar?',
      paragraflar: [
        'Eksik gazla çalışan klimada iç ünite peteği buz tutar, üfleme zayıflar ve kompresör yeterince soğutulamadığı için aşırı ısınır. Uzun süre bu şekilde çalıştırılan cihazda kompresör arızası kaçınılmaz hâle gelir.',
        'Fazla gaz da en az eksik gaz kadar zararlıdır: sistem basıncı yükselir, elektrik tüketimi artar ve sıvı hâldeki gazın kompresöre dönmesi mekanik hasara yol açabilir. Bu yüzden dolumu göz kararı ya da yalnızca basınca bakarak değil, üreticinin etikette belirttiği miktarı teraziyle tartarak yapıyoruz.',
      ],
    },
  ],
  'klima-sokme-takma': [
    {
      baslik: 'Taşınmadan önce bilmeniz gerekenler',
      paragraflar: [
        'Klima sökümünü nakliyeden bir gün önceye planlamak en rahatıdır; böylece üniteler taşınmaya hazır hâlde bekler. Taşıma sırasında dış ünite mutlaka dik durmalıdır. Yan yatırılan dış ünitede kompresör yağı boru devresine kaçar ve cihaz yeniden çalıştırıldığında hasar görebilir.',
        'Yeni adreste montajdan önce iki şeyin hazır olması gerekir: klimaya uygun bir elektrik hattı ve dış ünitenin yerleşeceği uygun bir nokta. Kiralık bir eve taşınıyorsanız duvara boru deliği açılması için ev sahibinden, sitelerde ise dış ünite yeri için yönetimden önceden onay almak sonradan çıkabilecek sorunları önler.',
      ],
    },
    {
      baslik: 'Uzun süre sökülü bekleyen klimalar',
      paragraflar: [
        'Sökülen klima hemen takılmayacaksa boru uçlarının ve ünite vanalarının sıkıca kapatılmış olması önemlidir. Açık kalan uçlardan giren nem ve toz, cihaz yeniden kurulduğunda sistemin içinde kalır.',
        'Aylarca depoda beklemiş bir klimayı yeniden kurarken vakum süresini uzun tutuyor, devreye almadan önce basınç testini mutlaka yapıyoruz. Bekleme sırasında bir miktar gaz kaybı olmuşsa bu aşamada tespit edilir ve eksik tamamlanır.',
      ],
    },
  ],
};

export const bolgeEk: Record<
  string,
  { sorunlar: { baslik: string; metin: string }[]; sss: { soru: string; cevap: string }[] }
> = {
  lefkosa: {
    sorunlar: [
      {
        baslik: 'Öğle sıcağında cihazın durması',
        metin:
          'Dış hava 40 °C’yi geçtiğinde, peteği kirli veya doğrudan güneş altında kalan dış ünite ısıyı atamaz; sistem basıncı yükselir ve cihaz kendini korumaya alarak durur. Akşam serinliğinde yeniden çalışması tipik belirtidir.',
      },
      {
        baslik: 'Toz kaynaklı filtre tıkanması',
        metin:
          'Ovadan gelen toz, özellikle rüzgârlı ve yağışsız dönemlerde filtreleri birkaç haftada kaplar. Yaz boyunca filtreleri iki-üç haftada bir yıkamak üfleme gücünü korur.',
      },
      {
        baslik: 'Kapalı balkona konan dış üniteler',
        metin:
          'Apartman dairelerinde dış ünite sık sık camla kapatılmış balkona yerleştirilir. Attığı sıcak havayı geri emen ünite verim kaybeder; balkon camlarını klima çalışırken açık tutmak veya üniteyi dış cepheye almak gerekir.',
      },
    ],
    sss: [
      {
        soru: 'Lefkoşa’da klima bakımını ne zaman yaptırmalıyım?',
        cevap:
          'Nisan ve mayıs ayları en uygun dönemdir. Sıcaklar bastırdıktan sonra hem cihazlar zorlanmaya başlar hem servis yoğunluğu artar.',
      },
      {
        soru: 'Dış ünitem güneşin altında duruyor, sorun olur mu?',
        cevap:
          'Doğrudan öğle güneşi verimi düşürür. Üniteyi gölgeleyen bir sundurma faydalıdır; ancak gölgelik, ünitenin önünü ve arkasını kapatıp hava akışını engellememelidir.',
      },
    ],
  },
  girne: {
    sorunlar: [
      {
        baslik: 'Nemli günlerde su akıtma',
        metin:
          'Nem yükseldiğinde iç ünitede yoğuşan su miktarı katlanır. Kısmen tıkalı bir drenaj hattı kuru havada sorun çıkarmazken, nemli günlerde taşar ve su duvardan aşağı süzülür.',
      },
      {
        baslik: 'Kondenser kanatçıklarında çürüme',
        metin:
          'Denize bakan cephelerde alüminyum kanatçıklar birkaç yıl içinde beyazlaşır, ufalanır ve dökülür. Kanatçığını kaybeden petek ısı atamaz; cihaz çalışır ama soğutması giderek zayıflar.',
      },
      {
        baslik: 'Yamaç villalarında uzun boru hatları',
        metin:
          'Bellapais, Karmi ve dağ eteklerindeki çok katlı villalarda iç ve dış ünite arasındaki mesafe ve kot farkı büyük olabilir. Uzun hatlarda ilave gaz hesabı ve doğru boru çapı, cihazın verimi için belirleyicidir.',
      },
    ],
    sss: [
      {
        soru: 'Denize yakın evimde dış üniteyi nasıl korurum?',
        cevap:
          'Üniteyi mümkünse denize bakmayan cepheye yerleştirmek, peteği yılda birkaç kez tatlı suyla yıkamak ve yeni cihaz alırken korozyona karşı kaplamalı peteği olan modelleri tercih etmek ömrü uzatır.',
      },
      {
        soru: 'Klimayı nem alma (DRY) modunda kullanmalı mıyım?',
        cevap:
          'İlkbahar ve sonbaharda, havanın çok sıcak olmayıp nemli olduğu günlerde nem alma modu konfor sağlar ve daha az elektrik harcar. Yaz ortasındaki sıcaklarda ise soğutma modu gerekir.',
      },
    ],
  },
  gazimagusa: {
    sorunlar: [
      {
        baslik: 'Bakımsız cihazlarda küf kokusu',
        metin:
          'Kiracıdan kiracıya geçen dairelerde klimanın en son ne zaman temizlendiğini çoğu zaman kimse bilmez. İlk açılışta gelen ağır koku, petekte ve drenaj tavasında birikmiş küfün işaretidir.',
      },
      {
        baslik: 'Eski binalarda yetersiz elektrik tesisatı',
        metin:
          'Suriçi ve eski apartmanlarda tesisat, birden fazla klimanın aynı anda çekeceği akım düşünülerek yapılmamıştır. Sık atan sigorta veya ısınan priz, klima için ayrı bir hat çekilmesi gerektiğini gösterir.',
      },
      {
        baslik: 'Kıyı kesiminde korozyon',
        metin:
          'Limana ve sahile yakın mahallelerde dış ünite bağlantıları tuzlu havadan etkilenir. Her yıl tekrarlayan gaz eksilmesinin arkasında çoğunlukla korozyona uğramış bir bağlantı noktası vardır.',
      },
    ],
    sss: [
      {
        soru: 'Kiralık evde klima bakımını kim yaptırır?',
        cevap:
          'Bu, kira sözleşmesine ve ev sahibiyle anlaşmanıza bağlıdır. Taşınmadan önce klimaların çalışır durumda teslim edildiğini görmek ve bakım sorumluluğunu netleştirmek sonradan yaşanacak anlaşmazlıkları önler.',
      },
      {
        soru: 'Yaz tatilinde ev boş kalacak, klimayı nasıl bırakmalıyım?',
        cevap:
          'Filtreleri temizleyip cihazı yarım saat kadar yalnızca fan modunda çalıştırarak içini kurutun, ardından sigortadan kapatın. Döndüğünüzde ilk çalıştırmadan önce filtreleri yeniden kontrol edin.',
      },
    ],
  },
  iskele: {
    sorunlar: [
      {
        baslik: 'İlk çalıştırmada su akıtma ve koku',
        metin:
          'Kış boyunca kapalı kalan dairelerde drenaj hattındaki birikinti kuruyup sertleşir ve hattı tıkar. Sezonun ilk gününde klima açıldığında su dışarı akamaz ve iç üniteden damlamaya başlar.',
      },
      {
        baslik: 'Yeni binalarda hazır boru tesisatı',
        metin:
          'Yeni sitelerde bakır borular çoğu zaman inşaat aşamasında duvar içine döşenir ve aylarca ucu açık bekleyebilir. Montajdan önce bu hatların basınç testinden geçirilmesi ve içinin temizlenmesi, sonradan duvar kırmayı gerektirecek kaçakları önler.',
      },
      {
        baslik: 'Sahil sitelerinde tuz ve kum',
        metin:
          'Long Beach hattında dış üniteler hem tuzlu havaya hem rüzgârla taşınan ince kuma maruz kalır. Kum petek aralarını doldurur, tuz ise kanatçıkları aşındırır; ikisi birlikte cihazın ömrünü belirgin biçimde kısaltır.',
      },
    ],
    sss: [
      {
        soru: 'Yazlığı kapatırken klimaya ne yapmalıyım?',
        cevap:
          'Filtreleri yıkayın, cihazı yarım saat fan modunda çalıştırıp içini kurutun ve sigortadan kapatın. Dış üniteyi tamamen naylonla sarmak nemi içeride hapseder; örtecekseniz yalnızca üstünü örtün.',
      },
      {
        soru: 'Site yönetimi dış ünite yerini kısıtlıyor, ne yapılabilir?',
        cevap:
          'Çoğu sitede dış üniteler için ayrılmış belirli alanlar vardır. Keşifte bu alanla iç ünite arasındaki boru mesafesini ölçer, mesafe uzunsa gereken ilave gazı ve boru çapını ona göre belirleriz.',
      },
    ],
  },
  guzelyurt: {
    sorunlar: [
      {
        baslik: 'Polen, yaprak ve tozla kapanan petekler',
        metin:
          'Bahçe içindeki dış üniteler, çiçeklenme döneminde polenle, sonbaharda yaprakla dolar. Peteğin dışı temiz görünse bile kanatçık aralarına sıkışan tabaka hava geçişini keser.',
      },
      {
        baslik: 'Sulama suyu ve kireç',
        metin:
          'Fıskiye veya damlama hattından dış üniteye sürekli sıçrayan su, petekte kireç tabakası ve kasada pas oluşturur. Üniteyi sulama alanının dışına almak ya da yönünü değiştirmek en kalıcı çözümdür.',
      },
      {
        baslik: 'Elektrik kesintileri ve gerilim dalgalanması',
        metin:
          'Kesinti sonrası elektriğin dalgalı gelmesi, inverter klimaların elektronik kartına zarar verebilir. Klima hattına takılan bir gerilim koruma rölesi, kart arızalarına karşı ucuz bir önlemdir.',
      },
    ],
    sss: [
      {
        soru: 'Dış üniteyi bahçede zemine koymak doğru mu?',
        cevap:
          'Doğrudan toprağa veya zemine koymak önerilmez. Üniteyi beton bir kaide ya da konsol üzerinde yerden yükseltmek, su birikintisinden ve toprak tozundan korur, bakımı da kolaylaştırır.',
      },
      {
        soru: 'Elektrik kesintisinden sonra klimam çalışmıyor, neden?',
        cevap:
          'Önce sigortayı kontrol edin ve cihazı birkaç dakika kapalı tutup yeniden açın; klimalar kompresörü korumak için gecikmeli devreye girer. Hâlâ çalışmıyorsa kesinti sırasında kart veya kapasitör hasar görmüş olabilir.',
      },
    ],
  },
  lefke: {
    sorunlar: [
      {
        baslik: 'Kalın duvarlarda drenaj eğimi',
        metin:
          'Elli-altmış santimlik taş duvardan geçen drenaj borusu, duvar boyunca dışarı doğru eğimli olmalıdır. Eğim ters kalırsa su duvarın içinde birikir ve zamanla içeride nem lekesi olarak ortaya çıkar.',
      },
      {
        baslik: 'Taş evlerde rutubet',
        metin:
          'Kalın duvarlı eski evler yazın serin kalır ama nem tutar. Bu evlerde klimanın soğutmadan çok nem alma özelliği öne çıkar; düzenli petek temizliği yapılmazsa cihaz hızla küf kokmaya başlar.',
      },
      {
        baslik: 'Öğrenci dairelerinde bakımsız klimalar',
        metin:
          'Üniversite çevresindeki kiralık dairelerde klimalar yoğun kullanılır ve nadiren bakım görür. Dönem başında yapılacak bir temizlik, yaz sınavları sırasında yaşanacak arızaların önüne geçer.',
      },
    ],
    sss: [
      {
        soru: 'Taş evime klima taktırmak duvara zarar verir mi?',
        cevap:
          'Doğru yöntemle açılan tek bir boru deliği duvara zarar vermez. Delik yerini derz ve taş dizilimine göre seçmek, darbesiz delmek ve boru çevresini su geçirmeyecek şekilde kapatmak yeterlidir.',
      },
      {
        soru: 'Eski evin elektrik tesisatı klimayı kaldırır mı?',
        cevap:
          'Montajdan önce kablo kesitine ve sigortaya bakmak gerekir. Eski tesisatlarda klima için sigorta kutusundan ayrı bir hat çekilmesi hem güvenlik hem cihazın sağlığı açısından en doğrusudur.',
      },
    ],
  },
};
