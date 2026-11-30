<script setup lang="ts">
import BentoCard from '@/components/BentoCard.vue'
import photo from '@/assets/yo-perfil.jpg'
</script>

<template>
  <BentoCard area="p" image class="photo-card">
    <!-- Fuera del flujo (absolute): rellena el hueco que da la rejilla sin estirar las filas -->
    <VImg :src="photo" cover position="52% 30%" class="photo-card__img" />
  </BentoCard>
</template>

<style scoped>
.photo-card {
  position: relative;
}
.photo-card__img {
  position: absolute;
  inset: 0;
}

/* En móvil la tarjeta va en una sola fila y la foto no tiene altura propia: se la damos */
@media (max-width: 760px) {
  .photo-card {
    height: 320px;
  }
}
</style>
