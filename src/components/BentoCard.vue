<script setup lang="ts">
type BentoArea = 'h' | 'p' | 'c' | 'n' | 'm' | 'a' | 'e' | 'f' | 'q' | 'k'
const {
  area,
  label = '',
  title = '',
  description = '',
  image = false,
} = defineProps<{
  area: BentoArea
  label?: string
  title?: string
  description?: string
  image?: boolean
}>()
</script>

<template>
  <VCard class="bento-card d-flex flex-column ga-1" :class="image ? 'pa-0' : 'pa-4'">
    <span
      v-if="label"
      class="bento-card__label text-label-small text-uppercase font-mono text-label"
      >{{ label }}</span
    >
    <span v-if="title" class="text-title-medium font-weight-bold font-heading">{{ title }}</span>
    <span v-if="description" class="text-body-medium text-muted">{{ description }}</span>
    <slot />
  </VCard>
</template>

<style scoped>
.bento-card {
  grid-area: v-bind(area);
  border: 1px solid rgb(var(--v-theme-border));
  /* Posición de la luz relativa a esta tarjeta (la escribe useSpotlight). Al empezar, fuera */
  --x: -500px;
  --y: -500px;
}

/*
 * Luz que sigue al ratón: dos capas que cubren la tarjeta.
 * VCard ya es position: relative + overflow: hidden + z-index: 0 (contexto de apilamiento propio)
 */
.bento-card::before,
.bento-card::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none; /* no bloquean clics */
}

/* Brillo interior. z-index -1: encima del fondo de la tarjeta, debajo de todo su contenido */
.bento-card::before {
  z-index: -1;
  background: radial-gradient(
    220px circle at var(--x) var(--y),
    rgba(var(--v-theme-primary), 0.08),
    transparent 60%
  );
}

/*
 * Borde iluminado: degradado más pequeño e intenso, recortado al anillo de 1 px del padding.
 * Dos máscaras (solo el contenido / todo) y «exclude»: queda solo lo que no comparten, el borde
 */
.bento-card::after {
  padding: 1px;
  border-radius: inherit;
  background: radial-gradient(
    260px circle at var(--x) var(--y),
    rgba(var(--v-theme-primary), 0.7),
    transparent 60%
  );
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
}
.bento-card__label {
  letter-spacing: 0.12em;
}
@media (max-width: 760px) {
  .bento-card {
    grid-area: auto;
  }
}
</style>
