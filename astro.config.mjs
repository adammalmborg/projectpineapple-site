// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production origin. Used for canonical URLs, Open Graph tags, and the sitemap.
export default defineConfig({
  site: 'https://projectpineapple.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // /thanks is a post-booking confirmation and /teardown is a paid-search
      // landing page; both are set to noindex.
      filter: (page) => !page.endsWith('/thanks') && !page.endsWith('/teardown'),
    }),
  ],
});
