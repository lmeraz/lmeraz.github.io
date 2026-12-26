import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luismeraz.com',
  output: 'static',
  // The acting page is now the homepage; keep old links and search results working.
  redirects: { '/acting': '/' },
  integrations: [sitemap()],
});
