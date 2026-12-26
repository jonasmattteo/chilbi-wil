import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL und BASE_PATH setzt der GitHub-Workflow automatisch, passend zur
// Pages-Einstellung: github.io/<repo>/ oder eigene Domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://chilbi-wil.ch',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
