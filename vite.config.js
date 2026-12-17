import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue' // или ваш плагин

export default defineConfig({
  base: './', // Делает пути относительными
  plugins: [vue()],
  server: { host: "0.0.0.0" },
})