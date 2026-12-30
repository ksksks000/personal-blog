import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://ksksks000.github.io',
  base: process.env.ASTRO_BASE || '/personal-blog',
  output: 'static',
  trailingSlash: 'always',
});
