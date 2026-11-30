<script setup lang="ts">
import BentoGrid from '@/components/BentoGrid.vue'
import HeroCard from '@/components/HeroCard.vue'
import PhotoCard from '@/components/PhotoCard.vue'
import ProjectsCard from '@/components/ProjectsCard.vue'
import FrontCard from '@/components/FrontCard.vue'
import MobileCard from '@/components/MobileCard.vue'
import BackendCard from '@/components/BackendCard.vue'
import ExperienceCard from '@/components/ExperienceCard.vue'
import EducationCard from '@/components/EducationCard.vue'
import QuoteCard from '@/components/QuoteCard.vue'
import StackCard from '@/components/StackCard.vue'
import PageFooter from '@/components/PageFooter.vue'
</script>

<template>
  <v-app>
    <v-main>
      <!-- Rejilla y pie dentro del mismo contenedor: comparten ancho y márgenes -->
      <div class="page">
        <!-- El orden de las tarjetas es el orden en móvil -->
        <BentoGrid>
          <HeroCard />
          <PhotoCard />
          <ProjectsCard />
          <FrontCard />
          <MobileCard />
          <BackendCard />
          <ExperienceCard />
          <EducationCard />
          <QuoteCard />
          <StackCard />
        </BentoGrid>

        <PageFooter />
      </div>
    </v-main>
  </v-app>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 1400px;
  margin-inline: auto;
  padding: 24px 3.8rem 40px;
}
@media (max-width: 760px) {
  .page {
    padding: 1.3rem 1.3rem 32px;
  }
}
</style>
