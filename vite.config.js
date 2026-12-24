// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'
// import { defineConfig } from 'vite'


import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    open: true,
  },

  preview: {
    port: 4173,
    strictPort: false,
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {

            // Lucide Icons
            if (id.includes('lucide-react')) {
              return 'icons';
            }

            // React Vendor
            if (
              id.includes('react-router') ||
              id.includes('react-dom') ||
              id.includes('react/')
            ) {
              return 'vendor';
            }
          }
        },
      },
    },
  },
});


// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   build: {
//     rollupOptions: {
//       output: {
//         manualChunks(id) {
//           if (id.includes('node_modules')) {
//             if (id.includes('lucide-react')) return 'icons';
//             if (id.includes('react-router') || id.includes('react-dom') || id.includes('react/')) return 'vendor';
//           }
//         },
//       },
//     },
//   },
// })
