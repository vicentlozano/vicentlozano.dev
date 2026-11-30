<script setup lang="ts">
import BentoCard from '@/components/BentoCard.vue'
</script>

<template>
  <BentoCard area="q" :label="$t('quote.label')" class="justify-space-between">
    <blockquote class="text-title-large font-heading font-weight-medium ma-0">
      {{ $t('quote.text') }}
    </blockquote>
    <div>
      <p class="text-body-medium text-muted ma-0">{{ $t('quote.author') }}</p>
      <p class="font-mono text-label-small text-label ma-0 mt-1">{{ $t('quote.note') }}</p>
    </div>
  </BentoCard>
</template>
