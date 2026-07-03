import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : '/spiritual-periodic-table/slides/',
  server: {
    fs: {
      // slides.md 的元件會讀取上層的 script.js（單一資料來源）
      allow: ['..'],
    },
    watch: {
      ignored: [
        '**/.git/**',
        '**/node_modules/**',
        '**/dist/**',
        '../design_handoff_spiritual_periodic_table/**',
        '../ds/**',
      ],
    },
  },
}))
