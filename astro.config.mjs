import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 部署前请把 site 改成你的正式域名（影响 canonical、Open Graph 与 sitemap）
export default defineConfig({
  site: 'https://example.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Astro 7 使用 Vite 8 / Lightning CSS 压缩生产 CSS，显式声明目标浏览器以保留 -webkit- 前缀
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
