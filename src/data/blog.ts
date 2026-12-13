// Blog yazıları src/content/blog/*.md dosyalarından okunur.
// Yeni yazı eklemek için o klasöre bir .md dosyası koymak yeterlidir;
// dosya adı adresin son parçası (slug) olur.
interface Yazi {
  slug: string;
  yol: string;
  baslik: string;
  aciklama: string;
  tarih: string; // YYYY-AA-GG
  guncelleme?: string;
  Content: any;
}

const dosyalar = import.meta.glob<any>('../content/blog/*.md', { eager: true });

export const yazilar: Yazi[] = Object.entries(dosyalar)
  .map(([yol, mod]) => {
    const slug = yol.split('/').pop()!.replace(/\.md$/, '');
    return {
      slug,
      yol: `/blog/${slug}/`,
      baslik: mod.frontmatter.baslik,
      aciklama: mod.frontmatter.aciklama,
      tarih: mod.frontmatter.tarih,
      guncelleme: mod.frontmatter.guncelleme,
      Content: mod.Content,
    };
  })
  .sort((a, b) => b.tarih.localeCompare(a.tarih));

export const tarihMetin = (t: string) =>
  new Date(`${t}T12:00:00Z`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
