import { computed, nextTick } from 'vue'
import { useTheme } from 'vuetify'

type ThemeMode = 'light' | 'dark' | 'system'
type SavedThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'theme-mode'

// Preferencia guardada en este dispositivo. La lee plugins/vuetify.ts al arrancar (defaultTheme),
// para que la página nazca ya con el tema elegido, sin destello del otro
export function readSavedThemeMode(): SavedThemeMode | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

export function useThemeMode() {
  const theme = useTheme()
  // La opción elegida: claro, oscuro o seguir al sistema
  const mode = computed<ThemeMode>(() =>
    theme.isSystem.value ? 'system' : (theme.name.value as SavedThemeMode),
  )
  // Lo que se está viendo ahora (si sigue al sistema, lo que diga el sistema)
  const isDark = computed(() => theme.current.value.dark)

  function setMode(newMode: ThemeMode) {
    // Sin transiciones mientras cambia: si no, cada pieza funde su color a su ritmo.
    // Se reactivan cuando el tema nuevo ya está pintado
    const root = document.documentElement
    root.classList.add('theme-switching')
    theme.change(newMode)
    nextTick(() => {
      void root.offsetHeight // obliga al navegador a aplicar ya los estilos nuevos
      root.classList.remove('theme-switching')
    })
    // "Sistema" no se guarda: sin nada guardado, al arrancar se sigue al sistema (plugins/vuetify.ts)
    try {
      if (newMode === 'system') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, newMode)
    } catch {
      // modo privado o almacenamiento bloqueado: se aplica, pero no se recuerda
    }
  }

  // Botón de tema: al contrario de lo que se ve ahora
  function toggleMode() {
    setMode(isDark.value ? 'light' : 'dark')
  }

  return { mode, isDark, setMode, toggleMode }
}
