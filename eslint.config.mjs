import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import { defineConfig, globalIgnores } from 'eslint/config'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['**/dist/**', '**/node_modules/**']),

  // Reglas recomendadas: JavaScript, TypeScript y Vue
  js.configs.recommended,
  tseslint.configs.recommended,
  pluginVue.configs['flat/recommended'],

  // Los .vue usan TypeScript dentro de <script lang="ts">
  {
    files: ['**/*.vue'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },

  // Variables globales disponibles en cada entorno
  { files: ['**/*.config.{js,mjs,ts}'], languageOptions: { globals: globals.node } },
  { files: ['src/**/*.{ts,vue}'], languageOptions: { globals: globals.browser } },

  // Reglas del proyecto (ver AGENTS.md)
  {
    rules: {
      'no-console': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      // Componentes Vue: siempre script → template → style, y el script en TypeScript
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      // Con TypeScript, una prop opcional (`title?: string`) ya vale undefined si no se pasa:
      // exigir un valor por defecto no aporta nada
      'vue/require-default-prop': 'off',
      // Slots de Vuetify con punto (#item.actions): para Vue es parte del nombre, no un modificador
      'vue/valid-v-slot': ['error', { allowModifiers: true }],
    },
  },

  // Siempre el último: desactiva las reglas de ESLint que chocan con Prettier
  prettier,
])
