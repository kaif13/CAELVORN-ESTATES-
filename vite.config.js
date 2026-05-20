import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return undefined;
          }

          if (id.includes('react-icons')) {
            return 'icons';
          }

          if (id.includes('framer-motion')) {
            return 'motion';
          }

          if (id.includes('react') || id.includes('react-router-dom')) {
            return 'react';
          }

          return undefined;
        },
      },
    },
  },
})
