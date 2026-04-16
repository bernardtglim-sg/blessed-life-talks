// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blessed-life-talks.pages.dev',
  integrations: [sitemap()],
});
