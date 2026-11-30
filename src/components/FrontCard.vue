<script setup lang="ts">
import BentoCard from '@/components/BentoCard.vue'
</script>

<template>
  <BentoCard
    area="n"
    :label="$t('front.label')"
    :title="$t('front.title')"
    :description="$t('front.text')"
  >
    <div class="front-illu" aria-hidden="true">
      <div class="front-illu__wrap">
        <div class="browser">
          <div class="browser__bar">
            <i v-for="i in 3" :key="i" class="browser__dot" />
          </div>
          <div class="browser__body">
            <div class="browser__side" />
            <div class="d-flex flex-column ga-2 flex-grow-1">
              <i class="skel skel--accent" />
              <i class="skel" />
              <i class="skel skel--70" />
              <div class="d-flex ga-2">
                <span class="browser__card" />
                <span class="browser__card" />
              </div>
              <i class="skel skel--60" />
            </div>
          </div>
        </div>
        <div class="phone">
          <i class="skel skel--sm skel--accent" />
          <i class="skel skel--sm" />
          <i class="skel skel--sm" />
          <i class="skel skel--sm skel--70" />
        </div>
      </div>
    </div>
  </BentoCard>
</template>

<style scoped>
.front-illu {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 130px;
  margin-top: 6px;
}
.front-illu__wrap {
  position: relative;
  width: 100%;
  padding-right: 22px;
}

.browser {
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 10px;
  overflow: hidden;
  background-color: rgb(var(--v-theme-surface));
}
.browser__bar {
  display: flex;
  gap: 4px;
  padding: 6px 8px;
  border-bottom: 1px solid rgb(var(--v-theme-outline));
}
.browser__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: rgb(var(--v-theme-outline));
}
.browser__body {
  display: flex;
  gap: 8px;
  padding: 9px;
}
.browser__side {
  width: 34px;
  border-radius: 4px;
  background-color: rgba(var(--v-theme-on-surface), 0.08);
}
.browser__card {
  flex: 1;
  height: 22px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 4px;
}

.skel {
  display: block;
  height: 8px;
  border-radius: 3px;
  background-color: rgba(var(--v-theme-on-surface), 0.08);

  &.skel--sm {
    height: 5px;
  }
  &.skel--accent {
    width: 40%;
    background-color: rgba(var(--v-theme-primary), 0.5);
  }
  &.skel--70 {
    width: 70%;
  }
  &.skel--60 {
    width: 60%;
  }
}

.phone {
  position: absolute;
  right: 0;
  bottom: -10px;
  width: 44px;
  height: 78px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 5px;
  border: 1.5px solid rgb(var(--v-theme-outline));
  border-radius: 9px;
  background-color: rgb(var(--v-theme-surface));
}
.phone .skel--accent {
  width: 60%;
}
</style>
