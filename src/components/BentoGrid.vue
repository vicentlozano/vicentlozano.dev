<script setup lang="ts">
import { useSpotlight } from '@/composables/useSpotlight'

// Luz que sigue al ratón: escribe --x / --y en cada tarjeta (la pinta el CSS de BentoCard)
const { onPointerMove, onPointerLeave } = useSpotlight()
</script>

<template>
  <div class="bento-grid" @pointermove="onPointerMove" @pointerleave="onPointerLeave">
    <slot />
  </div>
</template>

<style scoped>
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-areas:
    'h h h h h p p p c c c c'
    'h h h h h p p p c c c c'
    'n n n n m m m m a a a a'
    'e e e e e e f f f f f f'
    'e e e e e e q q q q q q'
    'k k k k k k k k k k k k';
  grid-auto-rows: minmax(110px, auto);
  gap: 12px;
}
/* Pantallas medianas: la foto y el carrusel no caben en 1 y 2 columnas */
@media (max-width: 1100px) {
  .bento-grid {
    grid-template-areas:
      'h h h h h h h h p p p p'
      'h h h h h h h h p p p p'
      'c c c c c c m m m m m m'
      'n n n n n n a a a a a a'
      'e e e e e e f f f f f f'
      'e e e e e e q q q q q q'
      'k k k k k k k k k k k k';
  }
}
@media (max-width: 760px) {
  .bento-grid {
    grid-template-columns: 1fr;
    grid-template-areas: none;
  }
}
</style>
