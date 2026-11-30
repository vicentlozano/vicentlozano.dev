<script setup lang="ts">
import { mdiGithub, mdiLinkedin } from '@mdi/js'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/links'

const year = new Date().getFullYear()
</script>

<template>
  <!-- Contacto por escrito: el email se puede seleccionar y copiar (no todo el mundo tiene un
       programa de correo configurado para el botón «Escríbeme») -->
  <footer
    class="page-footer d-flex flex-wrap justify-space-between align-center ga-3 font-mono text-label-medium text-muted"
  >
    <div class="d-flex flex-wrap align-center ga-4">
      <span class="page-footer__email text-soft">{{ EMAIL }}</span>
      <a :href="GITHUB_URL" target="_blank" rel="noopener" class="page-footer__link">
        <v-icon :icon="mdiGithub" size="14" />
        {{ $t('contact.github') }}
      </a>
      <a :href="LINKEDIN_URL" target="_blank" rel="noopener" class="page-footer__link">
        <v-icon :icon="mdiLinkedin" size="14" />
        {{ $t('contact.linkedin') }}
      </a>
    </div>
    <span>© {{ year }} {{ $t('hero.firstName') }} {{ $t('hero.lastName') }}</span>
  </footer>
</template>

<style scoped>
.page-footer__email {
  user-select: all; /* un clic selecciona el email entero */
}
.page-footer__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: inherit;
  text-decoration: none;
}
.page-footer__link:hover {
  color: rgb(var(--v-theme-on-surface));
}
</style>
