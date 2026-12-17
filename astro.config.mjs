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
      // Left out: /thanks (post-booking confirmation), /competitor-analysis
      // (paid-search landing page) and /teardown (forwards to it). All three
      // are set to noindex.
      filter: (page) => !['/thanks', '/competitor-analysis', '/teardown', '/who-its-for'].some((p) => page.endsWith(p)),
    }),
  ],
});
