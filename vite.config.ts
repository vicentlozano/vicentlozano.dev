import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import vueDevTools from 'vite-plugin-vue-devtools'
import vuetify from 'vite-plugin-vuetify'

// https://vite.dev/config/
// Desplegado en Vercel en la raíz del dominio (vicentlozano.dev): base '/' (la de por defecto)
export default defineConfig({
  plugins: [
    vue(),
    // Vue DevTools dentro de la página (botón flotante abajo). Solo en `npm run dev`, no en el build
    vueDevTools(),
    // Importa automáticamente solo los componentes de Vuetify que se usan
    vuetify({ autoImport: true }),
  ],
  // Opciones de compilación de vue-i18n: solo la API de Composition (sin la antigua) y sin devtools en producción
  define: {
    __VUE_I18N_FULL_INSTALL__: true,
    __VUE_I18N_LEGACY_API__: false,
    __INTLIFY_PROD_DEVTOOLS__: false,
  },
  resolve: {
    // '@/...' apunta a src/ (también configurado en tsconfig.app.json para TypeScript)
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
