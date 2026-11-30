import { createI18n } from 'vue-i18n'
import en from '@/locales/en.json'
import es from '@/locales/es.json'

// es.json es la referencia: define qué claves existen. Otro idioma = otro JSON con las mismas claves
export type MessageSchema = typeof es

// Con esto, t('clave') autocompleta y marca en rojo las claves que no existen en es.json
declare module 'vue-i18n' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefineLocaleMessage extends MessageSchema {}
}

// Idiomas de la página: uno por JSON de locales/. El nombre, en su propio idioma
export const LANGUAGES = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
] as const
export type Language = (typeof LANGUAGES)[number]['code']

export const LANGUAGE_STORAGE_KEY = 'language'

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((language) => language.code === value)
}

// Al arrancar: el elegido en este dispositivo; si no, el del navegador; si no, español.
// También lo lee plugins/vuetify.ts, para que la página nazca ya en su idioma
export function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (isLanguage(saved)) return saved
  } catch {
    // modo privado o almacenamiento bloqueado
  }
  const browser = navigator.language.slice(0, 2)
  return isLanguage(browser) ? browser : 'es'
}

const language = initialLanguage()
// index.html dice lang="es": se corrige al arrancar (lectores de pantalla, traductor del navegador)
document.documentElement.lang = language

// <[MessageSchema], Language, false>: en.json tiene que tener las mismas claves que es.json, y
// false (sin legacy) hace que i18n.global.locale sea un ref que se puede cambiar
export const i18n = createI18n<[MessageSchema], Language, false>({
  legacy: false, // API de Composition: useI18n() / t()
  locale: language,
  fallbackLocale: 'es',
  messages: { es, en },
})
