import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // listen on all addresses (0.0.0.0)
    port: 5173, // you can change the port if needed
    strictPort: true, // fail instead of randomly choosing another port
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      'my-local-dev.com', // add custom domain(s) if needed
    ],
  },
})
