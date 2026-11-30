<script setup lang="ts">
import BentoCard from '@/components/BentoCard.vue'

// Coordenadas del viewBox (280 × 170)
const boxes = [
  { label: 'Express', x: 4, y: 28, w: 62, h: 30 },
  { label: 'cron', x: 4, y: 112, w: 62, h: 30 },
  { label: 'λ Lambda', x: 108, y: 67, w: 70, h: 36, core: true },
  { label: 'DynamoDB', x: 212, y: 28, w: 64, h: 30 },
  { label: 'S3', x: 212, y: 112, w: 64, h: 30 },
]

const arrows = [
  'M66 43 C87 43 87 85 108 85',
  'M66 127 C87 127 87 85 108 85',
  'M178 85 C195 85 195 43 212 43',
  'M178 85 C195 85 195 127 212 127',
]
</script>

<template>
  <BentoCard
    area="a"
    :label="$t('backend.label')"
    :title="$t('backend.title')"
    :description="$t('backend.text')"
  >
    <div class="backend-illu">
      <!-- Este dibujo sí da información: role="img" con su descripción -->
      <svg class="diagram" viewBox="0 0 280 170" role="img" :aria-label="$t('backend.diagram')">
        <template v-for="d in arrows" :key="d">
          <path class="flow-line" :d="d" />
          <path class="flow-line flow-line--live" :d="d" />
        </template>

        <g v-for="box in boxes" :key="box.label">
          <rect
            class="diagram__box"
            :class="{ 'diagram__box--core': box.core }"
            :x="box.x"
            :y="box.y"
            :width="box.w"
            :height="box.h"
            rx="8"
          />
          <text class="diagram__text" :x="box.x + box.w / 2" :y="box.y + box.h / 2">
            {{ box.label }}
          </text>
        </g>
      </svg>
    </div>
  </BentoCard>
</template>

<style scoped>
.backend-illu {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 130px;
  margin-top: 6px;
}
.diagram {
  width: 100%;
  max-width: 320px;
  height: auto;
  overflow: visible;
}
.diagram__box {
  fill: rgba(var(--v-theme-on-surface), 0.03);
  stroke: rgb(var(--v-theme-outline));
}
.diagram__box--core {
  fill: rgba(var(--v-theme-primary), 0.08);
  stroke: rgba(var(--v-theme-primary), 0.55);
}
/* Tamaño en unidades del viewBox: escala con el dibujo */
.diagram__text {
  fill: rgb(var(--v-theme-soft));
  font-family: var(--font-mono);
  font-size: 9.5px;
  text-anchor: middle;
  dominant-baseline: middle;
}
</style>
