import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: cambiar por el dominio real cuando esté definido (afecta el sitemap, los enlaces canónicos y la imagen al compartir).
  site: 'https://preversimmonds.co',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  prefetch: {
    prefetchAll: true,
  },
});