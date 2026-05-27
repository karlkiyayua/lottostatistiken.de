// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lottostatistiken.de',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  output: 'static',
  integrations: [sitemap()],
});
