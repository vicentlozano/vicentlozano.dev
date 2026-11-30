<script setup lang="ts">
import BentoCard from '@/components/BentoCard.vue'

const studies = ['daw', 'highSchool'] as const
</script>

<template>
  <BentoCard area="f" :label="$t('education.label')">
    <div
      v-for="(study, i) in studies"
      :key="study"
      class="d-flex justify-space-between align-start ga-3 py-3"
      :class="{ 'border-t': i > 0 }"
    >
      <div>
        <p class="text-title-small font-weight-bold font-heading ma-0">
          {{ $t(`education.items.${study}.title`) }}
        </p>
        <p class="text-body-small text-muted ma-0">
          {{ $t(`education.items.${study}.center`) }}
        </p>
      </div>
      <span class="font-mono text-label-small text-label text-no-wrap">
        {{ $t(`education.items.${study}.dates`) }}
      </span>
    </div>
  </BentoCard>
</template>
