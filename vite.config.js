import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Everything inside src/assets (images, music, textures) is served as-is from
// the site root, so in siteConfig.js you can simply write "/images/photo-01.jpg"
// or "/music/my-song.mp3" — no code changes needed.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: 'src/assets',
})
