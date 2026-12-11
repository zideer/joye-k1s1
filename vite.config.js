import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k1s1/
export default defineConfig({
  base: '/joye-k1s1/',
  server: {
    port: 5174,
    open: false
  },
  preview: {
    port: 4174
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
