import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/northern-current/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        journal: resolve(__dirname, 'journal.html'),
        article: resolve(__dirname, 'article.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
