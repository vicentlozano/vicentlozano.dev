<script setup lang="ts">
import { mdiDownload, mdiEmailOutline, mdiGithub, mdiLinkedin } from '@mdi/js'
import BentoCard from '@/components/BentoCard.vue'
import { CV_PATH, EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/links'
import PageControls from '@/components/PageControls.vue'
</script>

<template>
  <BentoCard area="h" class="hero-card">
    <PageControls class="page-controls" />
    <div class="d-flex flex-column justify-space-between flex-grow-1 ga-3 pa-2">
      <span class="banner-text d-flex align-center ga-2 text-body-small text-soft">
        <span class="hero-status__dot rounded-circle bg-success" aria-hidden="true" />
        <span>{{ $t('hero.status') }}</span>
      </span>

      <div class="d-flex flex-column ga-3">
        <h1 class="hero-name font-heading ma-0">
          <span class="d-block">{{ $t('hero.firstName') }}</span>
          <span class="d-block">{{ $t('hero.lastName') }}</span>
        </h1>
        <p class="hero-role font-heading text-primary ma-0">
          {{ $t('hero.role') }}
        </p>
        <p class="hero-description text-body-medium text-muted ma-0">
          {{ $t('hero.tagline') }}
        </p>
      </div>

      <div class="d-flex flex-wrap ga-3">
        <v-btn :href="CV_PATH" download variant="flat" color="inverse" :prepend-icon="mdiDownload">
          {{ $t('actions.downloadCv') }}
        </v-btn>
        <v-btn
          :href="`mailto:${EMAIL}`"
          variant="tonal"
          color="on-surface"
          :prepend-icon="mdiEmailOutline"
        >
          {{ $t('actions.contact') }}
        </v-btn>
        <v-btn
          class="hero-cta-secondary"
          :href="GITHUB_URL"
          target="_blank"
          rel="noopener"
          variant="outlined"
          color="on-surface"
          :prepend-icon="mdiGithub"
        >
          {{ $t('contact.github') }}
        </v-btn>
        <v-btn
          class="hero-cta-secondary"
          :href="LINKEDIN_URL"
          target="_blank"
          rel="noopener"
          variant="outlined"
          color="on-surface"
          :prepend-icon="mdiLinkedin"
        >
          {{ $t('contact.linkedin') }}
        </v-btn>
      </div>
    </div>
  </BentoCard>
</template>

<style scoped>
/* Brillo azul en la esquina superior derecha, encima del color de la tarjeta (el del tema) */
.hero-card {
  background-image: radial-gradient(
    120% 120% at 100% 0%,
    rgba(var(--v-theme-primary), 0.16),
    transparent 55%
  );
}

/*
 * Punto de «disponible» con pulso: un anillo (solo spread, sin blur) que crece de 0 a 10 px
 * mientras se vuelve transparente, y encoge ya invisible para que el reinicio no se note
 */
.hero-status__dot {
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  box-shadow: 0 0 0 0 rgba(var(--v-theme-success), 0.6);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  70% {
    box-shadow: 0 0 0 10px rgba(var(--v-theme-success), 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(var(--v-theme-success), 0);
  }
}

/* Nombre: el texto más grande de la página. Fluido entre 34 y 78 px según el ancho de la ventana */
.hero-name {
  font-weight: 800;
  font-size: clamp(34px, 6vw, 78px);
  line-height: 0.92;
  letter-spacing: -0.04em;
}

/* Ningún rol de texto de Vuetify encaja: tamaño fluido entre 15 y 19 px */
.hero-role {
  font-weight: 600;
  font-size: clamp(15px, 1.6vw, 19px);
}

.hero-description {
  max-width: 55ch;
}

/* GitHub y LinkedIn: texto del color normal y borde gris del tema (no el del texto) */
.hero-cta-secondary {
  border-color: rgb(var(--v-theme-border));
}

/* Idioma y tema en la esquina superior derecha (BentoCard/VCard ya es position: relative) */
.page-controls {
  position: absolute;
  top: 22px;
  right: 22px;
}

/* El estado deja sitio a la columna: si el texto es largo (móvil), pasa a dos líneas */
.banner-text {
  padding-right: 52px;
}
</style>
