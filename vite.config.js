import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/youtube-rss': {
        target: 'https://www.youtube.com',
        changeOrigin: true,
        rewrite: () => '/feeds/videos.xml?channel_id=UCcI-XvMcGLpxra7-aooGlGg',
      },
    },
  },
})
