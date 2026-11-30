// Fuentes incluidas en el bundle (no Google Fonts): cargan antes y no envían la IP del visitante a
// Google. Bricolage para títulos, Hanken para texto, Plex Mono para etiquetas y datos (app.css)
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource/ibm-plex-mono/500.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
// Iconos como SVG: solo se empaquetan los que se importan de @mdi/js (no la fuente entera)
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import { en, es } from 'vuetify/locale'
import { readSavedThemeMode } from '@/composables/useThemeMode'
import { initialLanguage } from '@/plugins/i18n'

// Design system: los colores de los temas oscuro y claro.
// Cada color lleva su `on-*`: el color del texto e iconos que van encima.
// Los propios (border, muted, label…) se usan en CSS con rgb(var(--v-theme-border))
export const vuetify = createVuetify({
  theme: {
    // El que eligió el visitante en este dispositivo; si no eligió, sigue al sistema
    defaultTheme: readSavedThemeMode() ?? 'system',
    themes: {
      dark: {
        dark: true,
        colors: {
          background: '#090B10', // fondo de la página
          'on-background': '#E8ECF3',
          surface: '#10141B', // fondo de cada tarjeta
          'on-surface': '#E8ECF3', // texto principal
          primary: '#7CB7FF', // acento: luz, botón principal, puesto
          'on-primary': '#0B1220',
          success: '#3CCB8A', // punto de «disponible»
          'on-success': '#0B1220',
          border: '#1E2430', // borde de las tarjetas
          outline: '#2C3442', // trazo de las ilustraciones (más marcado que border)
          muted: '#8C95A6', // texto suave: párrafos
          soft: '#C9D0DC', // texto intermedio: estado, datos secundarios
          label: '#7D8698', // etiquetas en mono de las tarjetas
          bubble: '#1A2030', // burbuja de chat recibida
          'on-bubble': '#E8ECF3',
          'bubble-me': '#2B4C8C', // burbuja de chat propia
          'on-bubble-me': '#E8ECF3',
          // Invertido: el color del texto como fondo (botón principal sobrio, «Descargar CV»)
          inverse: '#E8ECF3',
          'on-inverse': '#10141B',
        },
      },
      light: {
        dark: false,
        colors: {
          background: '#F4F6FA',
          'on-background': '#0E121A',
          surface: '#FFFFFF',
          'on-surface': '#0E121A',
          // El azul del oscuro no se lee sobre blanco: mismo tono, más oscuro
          primary: '#2563EB',
          'on-primary': '#FFFFFF',
          success: '#16A36A',
          'on-success': '#FFFFFF',
          border: '#E1E6EE',
          outline: '#C5CDD9',
          muted: '#5B6577',
          soft: '#3A4352',
          label: '#6B7486',
          bubble: '#EEF1F6',
          'on-bubble': '#0E121A',
          'bubble-me': '#DBE7FB',
          'on-bubble-me': '#0E121A',
          inverse: '#0E121A',
          'on-inverse': '#FFFFFF',
        },
      },
    },
  },

  // Iconos por nombre importado: import { mdiGithub } from '@mdi/js' → <v-icon :icon="mdiGithub" />
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },

  // Textos propios de Vuetify en el mismo idioma que los de la página (useLanguage cambia los dos)
  locale: { locale: initialLanguage(), fallback: 'es', messages: { es, en } },

  // Valores por defecto de los componentes, para no repetirlos en cada uso.
  // Cualquier prop escrita en el componente los sobrescribe (<v-btn variant="outlined">)
  defaults: {
    VIcon: { size: 20 },
    // Botones en píldora, sin mayúsculas y en semibold (600; Vuetify pone 500)
    VBtn: { color: 'primary', rounded: 'pill', class: 'text-none font-weight-semibold' },
    // Tarjetas planas: se separan del fondo por color y borde, radio 18 px
    VCard: { elevation: 0, rounded: 18 },
    VTooltip: { location: 'top' },
  },
})
