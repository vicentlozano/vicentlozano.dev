<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { mdiWeatherNight, mdiWeatherSunny } from '@mdi/js'
import { useLanguage } from '@/composables/useLanguage'
import { useThemeMode } from '@/composables/useThemeMode'

// Controles de la página: idioma y tema. Cada botón muestra lo que activa al pulsarlo
const { t } = useI18n()
const { language, setLanguage } = useLanguage()
const { isDark, toggleMode } = useThemeMode()

// El idioma al que se cambia (el que muestra el botón)
const nextLanguage = computed(() => (language.value === 'es' ? 'en' : 'es'))

// Tooltips solo con ratón: en táctil, al tocar, el navegador simula el hover y el tooltip se
// quedaría abierto. Ahí basta el aria-label
const canHover = window.matchMedia('(hover: hover)').matches

// Textos de cada botón: los usan el tooltip y el aria-label (lectores de pantalla).
// El de idioma, en el idioma de destino
const languageLabel = computed(() => t('actions.switchLanguage'))
const themeLabel = computed(() =>
  isDark.value ? t('actions.themeToLight') : t('actions.themeToDark'),
)
</script>

<template>
  <div class="d-flex flex-column ga-2">
    <!-- Tooltips a la izquierda: los botones están pegados al borde derecho de la tarjeta -->
    <v-tooltip :text="languageLabel" location="left" :disabled="!canHover">
      <template #activator="{ props }">
        <v-btn
          v-bind="props"
          class="page-control"
          variant="outlined"
          size="small"
          icon
          color="on-surface"
          :aria-label="languageLabel"
          @click="setLanguage(nextLanguage)"
        >
          <span class="font-mono text-label-medium">{{ nextLanguage.toUpperCase() }}</span>
        </v-btn>
      </template>
    </v-tooltip>

    <v-tooltip :text="themeLabel" location="left" :disabled="!canHover">
      <template #activator="{ props }">
        <v-btn
          v-bind="props"
          class="page-control"
          variant="outlined"
          size="small"
          color="on-surface"
          :icon="isDark ? mdiWeatherSunny : mdiWeatherNight"
          :aria-label="themeLabel"
          @click="toggleMode"
        />
      </template>
    </v-tooltip>
  </div>
</template>

<style scoped>
/* Borde gris del tema (con outlined, Vuetify usaría el color del texto, casi blanco) */
.page-control {
  border-color: rgb(var(--v-theme-border));
}
</style>
