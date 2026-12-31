import { defineConfig } from 'astro/config';
const base = (process.env.ASTRO_BASE || '/personal-blog').replace(/\/$/, '');
export default defineConfig({
  site: 'https://ksksks000.github.io',
  base: base || '/',
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/posts/article-one': `${base}/posts/article/article-one/`,
    '/posts/article-two': `${base}/posts/article/article-two/`,
    '/posts/project-one': `${base}/posts/project/project-one/`,
    '/posts/project-two': `${base}/posts/project/project-two/`,
    '/posts/photo-one': `${base}/posts/image/photo-one/`,
    '/posts/video-one': `${base}/posts/video/video-one/`,
  },
});
