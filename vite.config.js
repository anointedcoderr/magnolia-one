import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

// MAGNOLIA ONE | Anointed Coder
export default defineConfig({
  plugins: [react(), cloudflare()],
  server: { port: 5180, strictPort: true, open: false },
})