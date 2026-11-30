# AGENTS.md — Contexto del proyecto

Portfolio de una sola página en **https://vicentlozano.dev**.

## Stack

- **Vite + Vue 3 + TypeScript** (strict). Node 24 (`.nvmrc`).
- **Vuetify 4** (tema, componentes, iconos) y **vue-i18n** (castellano por defecto e inglés).
- Sin vue-router ni Pinia: es una sola página.
- Despliegue en **Vercel**. CI en **GitHub Actions** (`.github/workflows/ci.yml`): tipos, lint, formato y build.

## Comandos

| Comando                           | Qué hace                                                  |
| --------------------------------- | --------------------------------------------------------- |
| `npm run dev`                     | Servidor de desarrollo                                    |
| `npm run build`                   | Comprueba tipos y genera `dist/`                          |
| `npm run preview`                 | Sirve `dist/` en local                                    |
| `npm run lint` / `lint:fix`       | ESLint / corrigiendo lo automático                        |
| `npm run format` / `format:check` | Prettier: formatear todo / solo comprobar                 |
| `npm run check`                   | `typecheck` + `lint` + `format:check` (lo que hace la CI) |

## Estructura (`src/`)

```
main.ts           # arranque: Vue + i18n + Vuetify
App.vue           # v-app > v-main > la página
plugins/
  vuetify.ts      # design system: temas oscuro y claro, iconos, defaults
  i18n.ts         # vue-i18n e idiomas (LANGUAGES)
locales/
  es.json         # textos (referencia de claves)
  en.json         # los mismos en inglés (mismas claves: lo comprueba TypeScript)
composables/
  useLanguage.ts  # idioma actual y setLanguage
  useThemeMode.ts # tema claro / oscuro / sistema
styles/app.css    # solo lo que Vuetify no cubre
```

## Convenciones

- Imports con el alias `@/` (apunta a `src/`).
- Componentes: `<script setup lang="ts">` → `<template>` → `<style scoped>` (lo exige ESLint). Snippet `vts`.
- Nombres de componentes de dos o más palabras.
- Sin `enum` de TypeScript (`erasableSyntaxOnly`): uniones de strings.
- **Colores siempre del tema**, nunca a mano: `color="primary"`, clases `bg-surface` / `text-primary`, o en CSS `rgb(var(--v-theme-border))`. Un color nuevo se añade en los **dos** temas de `plugins/vuetify.ts`.
- **Fuentes** con `@fontsource` (sin Google Fonts), cargadas en `plugins/vuetify.ts`; variables en `styles/app.css`.
- **Iconos** como SVG de `@mdi/js`: `import { mdiGithub } from '@mdi/js'` → `<v-icon :icon="mdiGithub" />`.
- **Ningún texto visible escrito a mano**: `$t('clave')` / `t('clave')`, con la clave en `es.json` **y** `en.json`.
- Animaciones: respetar `prefers-reduced-motion`.

## Antes de dar una tarea por terminada

- [ ] `npm run check` y `npm run build` sin errores
- [ ] Probado en móvil y en los dos temas e idiomas
- [ ] Cambios acotados a lo que se pidió

## Notas para asistentes de IA

### Regla principal: el propietario escribe el código; la IA hace de profesor

- **No escribas código de la aplicación salvo que el propietario lo pida explícitamente** ("hazlo", "escríbelo").
- **Antes de cualquier cambio, explica qué vas a tocar y por qué, y espera el visto bueno.** Haz solo lo acordado.
- Por defecto, actúa como profesor: explica qué hay que hacer, en qué archivo y por qué; da pistas o un esqueleto mínimo; revisa lo que escriba el propietario (`npm run check`) y explica errores y mejoras.
- No añadas dependencias ni herramientas sin proponerlo antes.
- No despliegues ni toques Vercel, Cloudflare o GitHub sin que el propietario lo pida.
- Comentarios en español.
