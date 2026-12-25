// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://wkazisan.pro.bd',
  trailingSlash: 'always',
  integrations: [sitemap()],
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  redirects: {
    '/pensieve': '/archive/',
    '/pensieve/': '/archive/',
    '/blog': 'https://wkazisan.ami.bd/',
    '/blog/': 'https://wkazisan.ami.bd/',
  },
});
