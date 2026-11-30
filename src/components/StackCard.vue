<script setup lang="ts">
import BentoCard from '@/components/BentoCard.vue'

const rows = [
  { items: ['Vue 3', 'Vuetify', 'Quasar', 'Pinia', 'TypeScript', 'Flutter', 'Dart', 'Capacitor'] },
  {
    items: ['Node.js', 'Express', 'AWS Lambda', 'DynamoDB', 'S3', 'CDK', 'PostgreSQL', 'MongoDB'],
    reverse: true,
  },
]

const REPEAT = 3
const tracks = rows.map((row) => ({
  ...row,
  track: Array(REPEAT * 2)
    .fill(row.items)
    .flat(),
}))
</script>

<template>
  <BentoCard area="k" :label="$t('stack.label')" class="stack-card">
    <!-- Lista real para lectores de pantalla; la cinta es solo visual -->
    <ul class="d-sr-only" :aria-label="$t('stack.listLabel')">
      <li v-for="item in rows.flatMap((row) => row.items)" :key="item">{{ item }}</li>
    </ul>

    <div
      v-for="(row, i) in tracks"
      :key="i"
      class="marquee mt-2"
      :class="{ 'marquee--reverse': row.reverse }"
      aria-hidden="true"
    >
      <!-- Dos mitades iguales: al desplazar el 50 % la segunda ocupa el sitio de la primera y el
           bucle no se nota. Cada mitad repite la lista para ser más ancha que la tarjeta: si no,
           antes de reiniciar asoma un hueco vacío -->
      <div class="marquee__track">
        <span
          v-for="(item, j) in row.track"
          :key="j"
          class="marquee__item text-title-medium font-weight-bold font-heading"
          :class="j % 2 ? 'text-label' : 'text-soft'"
        >
          {{ item }}
        </span>
      </div>
    </div>
  </BentoCard>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee 100s linear infinite;
}
.marquee--reverse .marquee__track {
  animation-direction: reverse;
  animation-duration: 120s;
}
.stack-card:hover .marquee__track {
  animation-play-state: paused;
}
/* Margen en cada elemento (no gap): así las dos copias miden exactamente lo mismo */
.marquee__item {
  margin-inline-end: 24px;
  white-space: nowrap;
}
@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}
</style>
