<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, type ComponentPublicInstance } from 'vue'
import { useI18n } from 'vue-i18n'
import BentoCard from '@/components/BentoCard.vue'

const jobs = [
  { key: 'likes', tech: ['Vue 3', 'Node.js', 'AWS', 'Flutter'] },
  { key: 'autis', tech: ['Vue 3', 'Quasar', 'Express', 'MQTT'] },
] as const

type JobKey = (typeof jobs)[number]['key']
type Point = { title: string; text: string }

const openJob = ref<JobKey | null>(null)

// $t() solo devuelve textos: para el array de puntos, tm() lo devuelve tal cual y rt() convierte
// cada mensaje en texto
const { tm, rt } = useI18n()
const points = computed(() =>
  openJob.value
    ? (tm(`experience.jobs.${openJob.value}.points`) as Point[]).map((point) => ({
        title: rt(point.title),
        text: rt(point.text),
      }))
    : [],
)

// Al abrir, el foco va a «Volver»; al cerrar, vuelve al trabajo abierto (teclado y lectores)
const backButton = useTemplateRef<ComponentPublicInstance>('backButton')
const jobButtons = useTemplateRef<HTMLButtonElement[]>('jobButtons')

async function open(key: JobKey) {
  openJob.value = key
  await nextTick()
  ;(backButton.value?.$el as HTMLElement | undefined)?.focus()
}

async function close() {
  const key = openJob.value
  openJob.value = null
  await nextTick()
  jobButtons.value?.find((button) => button.dataset.job === key)?.focus()
}
</script>

<template>
  <BentoCard area="e" :label="$t('experience.label')">
    <!-- La lista sigue en el DOM con el detalle abierto: marca la altura, así la tarjeta no
         cambia de tamaño -->
    <div
      class="d-flex flex-column flex-grow-1"
      :class="{ 'exp-card__list--under': openJob }"
      :inert="openJob !== null"
    >
      <button
        v-for="job in jobs"
        ref="jobButtons"
        :key="job.key"
        type="button"
        class="exp-card__job py-3"
        :data-job="job.key"
        @click="open(job.key)"
      >
        <span class="d-flex align-center ga-3">
          <span class="exp-card__company text-title-small font-weight-bold font-heading">
            {{ $t(`experience.jobs.${job.key}.company`) }}
          </span>
          <span class="ms-auto font-mono text-label-small text-label text-no-wrap">
            {{ $t(`experience.jobs.${job.key}.dates`) }}
          </span>
          <span class="exp-card__arrow font-mono text-label" aria-hidden="true">›</span>
        </span>
        <span class="d-block text-body-small text-soft">
          {{ $t(`experience.jobs.${job.key}.role`) }}
        </span>
        <span class="d-block text-body-small text-muted mt-1">
          {{ $t(`experience.jobs.${job.key}.summary`) }}
        </span>
        <span class="d-flex flex-wrap ga-1 mt-2">
          <span
            v-for="tech in job.tech"
            :key="tech"
            class="exp-card__chip font-mono text-label-small text-soft"
          >
            {{ tech }}
          </span>
        </span>
      </button>

      <span class="mt-auto pt-2 font-mono text-label-small text-label">
        {{ $t('experience.hint') }}
      </span>
    </div>

    <div v-if="openJob" class="exp-card__detail pa-4" @keydown.esc="close">
      <v-btn
        ref="backButton"
        class="exp-card__back align-self-start"
        variant="outlined"
        size="small"
        color="on-surface"
        @click="close"
      >
        ← {{ $t('experience.back') }}
      </v-btn>

      <div>
        <h3 class="text-title-medium font-weight-bold font-heading ma-0">
          {{ $t(`experience.jobs.${openJob}.company`) }}
        </h3>
        <span class="font-mono text-label-small text-label">
          {{ $t(`experience.jobs.${openJob}.role`) }} · {{ $t(`experience.jobs.${openJob}.dates`) }}
        </span>
      </div>

      <!-- tabindex: con teclado también se puede hacer scroll -->
      <ul class="exp-card__points text-body-medium text-soft" tabindex="0">
        <li v-for="point in points" :key="point.title">
          <strong class="text-on-surface">{{ point.title }}</strong> {{ point.text }}
        </li>
      </ul>
    </div>
  </BentoCard>
</template>

<style scoped>
.exp-card__job {
  display: block;
  width: 100%;
  text-align: left;
  color: inherit;
  background: none;
  border: 0;
  border-top: 1px solid rgb(var(--v-theme-border));
  cursor: pointer;

  &:first-of-type {
    border-top: 0;
  }
  &:focus-visible {
    outline: 2px solid rgb(var(--v-theme-primary));
    outline-offset: 2px;
    border-radius: 6px;
  }
}
.exp-card__company,
.exp-card__arrow {
  transition:
    color 0.2s,
    transform 0.2s;
}
.exp-card__job:hover .exp-card__company,
.exp-card__job:hover .exp-card__arrow {
  color: rgb(var(--v-theme-primary));
}
.exp-card__job:hover .exp-card__arrow {
  transform: translateX(3px);
}
.exp-card__chip {
  padding: 1px 9px;
  border-radius: 999px;
  background-color: rgba(var(--v-theme-on-surface), 0.06);
}

.exp-card__list--under {
  visibility: hidden;
}

/* Capa encima de la lista: VCard ya es position: relative */
.exp-card__detail {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: rgb(var(--v-theme-surface));
  animation: exp-card-in 0.28s ease both;
}
.exp-card__back {
  border-color: rgb(var(--v-theme-border));
}
.exp-card__points {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: grid;
  align-content: start;
  gap: 8px;
  margin: 0;
  padding: 0 6px 12px 18px;
}
@keyframes exp-card-in {
  from {
    opacity: 0;
    transform: translateX(14px);
  }
}
</style>
