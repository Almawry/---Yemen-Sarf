import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174, // تم التغيير من 5173 إلى 5174
    open: true, // تمت الإضافة من الكود الأول
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
    fs: {
      strict: false, // تمت الإضافة من الكود الأول
    },
  },
  // تمت الإضافة من الكود الأول
  build: {
    rollupOptions: {
      input: '/index.html',
    },
  },
})