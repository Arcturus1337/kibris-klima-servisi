import { site, hizmetler as trHizmetler, bolgeler as trBolgeler, type Hizmet, type Bolge } from './site';
import { hizmetEk, bolgeEk } from './ek-icerik';
import { services, regions } from './en';

export type Lang = 'tr' | 'en';

// Türkçe kayıtlar ek içerikle birleştirilir.
const hizmetlerTr: Hizmet[] = trHizmetler.map((h) => ({ ...h, key: h.slug, ek: hizmetEk[h.slug] }));
const bolgelerTr: Bolge[] = trBolgeler.map((b) => ({ ...b, key: b.slug, ...bolgeEk[b.slug] }));

const yollar = {
  tr: {
    ana: '/',
    hizmetler: '/hizmetler/',
    bolgeler: '/bolgeler/',
    hakkimizda: '/hakkimizda/',
    iletisim: '/iletisim/',
    hizmet: (h: Hizmet) => `/hizmetler/${h.slug}/`,
    bolge: (b: Bolge) => `/${b.slug}-klima-servisi/`,
  },
  en: {
    ana: '/en/',
    hizmetler: '/en/services/',
    bolgeler: '/en/areas/',
    hakkimizda: '/en/about/',
    iletisim: '/en/contact/',
    hizmet: (h: Hizmet) => `/en/services/${h.slug}/`,
    bolge: (b: Bolge) => `/en/${b.slug}-air-conditioning-service/`,
  },
};

const metin = {
  tr: {
    siteAciklama: site.aciklama,
    menu: { hizmetler: 'Hizmetler', bolgeler: 'Bölgeler', blog: 'Blog', hakkimizda: 'Hakkımızda', iletisim: 'İletişim' },
    anaSayfa: 'Ana Sayfa',
    anaMenu: 'Ana menü',
    menuAc: 'Menüyü aç veya kapat',
    sayfaYolu: 'Sayfa yolu',
    icerigeGec: 'İçeriğe geç',
    digerDil: 'English',
    hemenAra: 'Hemen Ara',
    waYaz: 'WhatsApp’tan yazın',
    waMesaj: 'Merhaba, klima servisi hakkında bilgi almak istiyorum.',
    waHizmet: (h: Hizmet) => `Merhaba, ${h.ad.toLocaleLowerCase('tr')} hakkında bilgi almak istiyorum.`,
    waBolge: (b: Bolge) => `Merhaba, ${b.ad} bölgesinde klima servisi için yazıyorum.`,
    ctaBaslik: 'Klimanız için servis mi gerekiyor?',
    ctaMetin: 'Cihazın markasını ve yaşadığınız sorunu söyleyin; size en uygun zamanı birlikte belirleyelim.',
    altHizmetler: 'Hizmetler',
    altBolgeler: 'Servis Bölgeleri',
    altIletisim: 'İletişim',
    iletisimSayfasi: 'İletişim sayfası',
    haklar: 'Tüm hakları saklıdır.',
    detay: 'Detaylı bilgi →',
    bolgeSayfasi: 'Bölge sayfası →',
    veCevresi: 've çevresi',
    kapsam: 'Hizmet kapsamı',
    nasil: (h: Hizmet) => `${h.ad} nasıl ilerler?`,
    sss: 'Sık sorulan sorular',
    hizmetBolgeleri: (h: Hizmet) => `${h.ad} hizmeti verdiğimiz bölgeler`,
    digerHizmetler: 'Diğer hizmetler',
    bolgeBaslik: (b: Bolge) => `${b.ad} Klima Servisi`,
    bolgeTitle: (b: Bolge) => `${b.ad} Klima Servisi | Montaj, Bakım ve Tamir`,
    bolgeLink: (b: Bolge) => `${b.ad} Klima Servisi`,
    bolgedeHizmetler: (b: Bolge) => `${b.ekli} verdiğimiz hizmetler`,
    bolgedeSorunlar: (b: Bolge) => `${b.ekli} en sık karşılaştığımız sorunlar`,
    bolgedeYerler: (b: Bolge) => `${b.ekli} servis verdiğimiz yerleşimler`,
    yerlerNot: (b: Bolge) => `Listede olmayan bir yerleşimdeyseniz de arayabilirsiniz; ${b.ad} ilçesinin tamamına servis veriyoruz.`,
    bolgeSss: (b: Bolge) => `${b.ad} için sık sorulanlar`,
    digerBolgeler: 'Diğer servis bölgeleri',
  },
  en: {
    siteAciklama:
      'Air conditioner installation, servicing, repair and regas across North Cyprus. On-site service in Nicosia, Kyrenia, Famagusta, İskele, Güzelyurt and Lefke.',
    menu: { hizmetler: 'Services', bolgeler: 'Areas', blog: '', hakkimizda: 'About', iletisim: 'Contact' },
    anaSayfa: 'Home',
    anaMenu: 'Main menu',
    menuAc: 'Open or close menu',
    sayfaYolu: 'Breadcrumb',
    icerigeGec: 'Skip to content',
    digerDil: 'Türkçe',
    hemenAra: 'Call Now',
    waYaz: 'Message on WhatsApp',
    waMesaj: 'Hello, I would like information about air conditioning service.',
    waHizmet: (h: Hizmet) => `Hello, I would like information about ${h.ad.toLowerCase()}.`,
    waBolge: (b: Bolge) => `Hello, I need air conditioning service ${b.ekli}.`,
    ctaBaslik: 'Need your air conditioner looked at?',
    ctaMetin: 'Tell us the brand and what is wrong, and we will agree a time that suits you.',
    altHizmetler: 'Services',
    altBolgeler: 'Service Areas',
    altIletisim: 'Contact',
    iletisimSayfasi: 'Contact page',
    haklar: 'All rights reserved.',
    detay: 'Learn more →',
    bolgeSayfasi: 'Area page →',
    veCevresi: 'and nearby',
    kapsam: 'What is included',
    nasil: (_h: Hizmet) => 'How it works',
    sss: 'Frequently asked questions',
    hizmetBolgeleri: (_h: Hizmet) => 'Areas we cover',
    digerHizmetler: 'Other services',
    bolgeBaslik: (b: Bolge) => `Air Conditioning Service ${b.ekli}`,
    bolgeTitle: (b: Bolge) => `Air Conditioning Service in ${b.ad}`,
    bolgeLink: (b: Bolge) => b.ad,
    bolgedeHizmetler: (b: Bolge) => `Our services ${b.ekli}`,
    bolgedeSorunlar: (b: Bolge) => `Common problems we see ${b.ekli}`,
    bolgedeYerler: (b: Bolge) => `Places we cover ${b.ekli}`,
    yerlerNot: (_b: Bolge) => 'If your location is not listed, call anyway; we cover the whole district.',
    bolgeSss: (b: Bolge) => `Questions about ${b.ad}`,
    digerBolgeler: 'Other service areas',
  },
};

export function dil(lang: Lang) {
  return {
    lang,
    t: metin[lang],
    yol: yollar[lang],
    hizmetler: lang === 'en' ? services : hizmetlerTr,
    bolgeler: lang === 'en' ? regions : bolgelerTr,
  };
}

// Bir kaydın diğer dildeki karşılığının adresi (hreflang için)
export function hizmetCiftleri(key: string) {
  const tr = hizmetlerTr.find((h) => h.key === key)!;
  const en = services.find((h) => h.key === key)!;
  return { tr: yollar.tr.hizmet(tr), en: yollar.en.hizmet(en) };
}
export function bolgeCiftleri(key: string) {
  const tr = bolgelerTr.find((b) => b.key === key)!;
  const en = regions.find((b) => b.key === key)!;
  return { tr: yollar.tr.bolge(tr), en: yollar.en.bolge(en) };
}
export const sabitCiftler = {
  ana: { tr: yollar.tr.ana, en: yollar.en.ana },
  hizmetler: { tr: yollar.tr.hizmetler, en: yollar.en.hizmetler },
  bolgeler: { tr: yollar.tr.bolgeler, en: yollar.en.bolgeler },
  hakkimizda: { tr: yollar.tr.hakkimizda, en: yollar.en.hakkimizda },
  iletisim: { tr: yollar.tr.iletisim, en: yollar.en.iletisim },
};
