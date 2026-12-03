import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

// Set `site` to the public URL once the page is deployed (enables canonical + sitemap).
export default defineConfig({
  site: process.env.SITE_URL,
  integrations: [mdx(), sitemap(), tailwind()],
});
