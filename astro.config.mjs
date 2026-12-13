import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kibrisklimaservisi.com.tr',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // CSS küçük olduğu için HTML içine gömülür; render'ı bloklayan ek istek olmaz.
    inlineStylesheets: 'always',
  },
  // lastmod: her derlemede güncellenir (site yalnızca içerik değişince yeniden yayınlanır)
  integrations: [sitemap({ lastmod: new Date() })],
});
