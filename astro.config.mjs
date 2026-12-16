import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// When you get a domain: change `site`, and add public/CNAME containing the domain.
export default defineConfig({
  site: 'https://shrinus.github.io',
  integrations: [sitemap()],
});
