# Fotoğraf klasörü

Bu klasöre bıraktığınız fotoğraflar sitede otomatik yayınlanır. Site derlenirken
her fotoğraf küçültülür ve WebP biçimine çevrilir; elle boyutlandırmanız gerekmez.

## Kurallar

- Biçim: `.jpg`, `.jpeg`, `.png` veya `.webp` (iPhone `.heic` dosyalarını önce JPG'ye çevirin).
- Dosya adı küçük harf, Türkçe karakter ve boşluk olmadan: `girne-klima-montaji.jpg`
- Adı `kapak` ile başlayan dosya (ör. `kapak.jpg`) ana sayfanın üst görseli olur.
  Yatay bir fotoğraf seçin.
- Diğer fotoğraflar ana sayfa ve Hakkımızda sayfasındaki "Yaptığımız işlerden"
  galerisinde, dosya adı sırasıyla görünür.

## Açıklama metinleri (alt text)

Google fotoğrafın ne olduğunu açıklama metninden anlar. Her fotoğraf için
`aciklamalar.json` dosyasına bir satır ekleyin:

```json
{
  "girne-klima-montaji.jpg": {
    "tr": "Girne'de bir villada split klima dış ünite montajı",
    "en": "Outdoor unit installation at a villa in Kyrenia"
  }
}
```

Açıklaması yazılmayan fotoğraf genel bir metinle yayınlanır; bu SEO açısından zayıftır.
