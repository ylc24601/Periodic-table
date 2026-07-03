import { defineConfig } from 'vite'

export default defineConfig({
  base: '/spiritual-periodic-table/slides/',
  server: {
    fs: {
      // slides.md 的元件會讀取上層的 script.js（單一資料來源）
      allow: ['..'],
    },
  },
})
