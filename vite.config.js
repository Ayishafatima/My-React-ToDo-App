import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/My-React-ToDo-App/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'My To-Do List',
        short_name: 'To-Do',
        theme_color: '#f8c8dc',
        background_color: '#fff0f5',
        display: 'standalone',
        start_url: './',
        scope: './'
      }
    })
  ]
})
