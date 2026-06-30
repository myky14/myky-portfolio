import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://myky-portfolio.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()],
});
