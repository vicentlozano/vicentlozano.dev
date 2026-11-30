import { computed } from 'vue'
import { useLocale } from 'vuetify'
import { i18n, LANGUAGE_STORAGE_KEY, type Language } from '@/plugins/i18n'

// Idioma de la página: el actual y cómo cambiarlo (lista de idiomas: LANGUAGES en plugins/i18n.ts)
export function useLanguage() {
  const vuetifyLocale = useLocale()
  const language = computed(() => i18n.global.locale.value)

  // Cambia los textos propios (vue-i18n), los de Vuetify y el lang del documento, y lo recuerda
  // en este dispositivo
  function setLanguage(code: Language) {
    i18n.global.locale.value = code
    vuetifyLocale.current.value = code
    document.documentElement.lang = code
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, code)
    } catch {
      // se aplica, pero no se recuerda
    }
  }

  return { language, setLanguage }
}
