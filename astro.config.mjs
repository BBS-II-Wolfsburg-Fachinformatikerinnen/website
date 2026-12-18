import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://bbs-ii-wolfsburg-fachinformatikerinnen.github.io',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  integrations: [sitemap({ filter: (seite) => !seite.includes('/404') })],
});
