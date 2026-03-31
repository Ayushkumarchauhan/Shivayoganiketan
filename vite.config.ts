import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // {
    //   name: "resolve-missing-assets",
    //   enforce: "pre",
    //   resolveId(id) {
    //     if (id.endsWith(".png") || id.endsWith(".jpg") || id.endsWith(".jpeg")) {
    //       return "\0virtual:placeholder-image";
    //     }
    //   },
    //   load(id) {
    //     if (id === "\0virtual:placeholder-image") {
    //       return `export default "https://placehold.co/800x600/c3dbc5/074240?text=Image"`;
    //     }
    //   },
    // },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})