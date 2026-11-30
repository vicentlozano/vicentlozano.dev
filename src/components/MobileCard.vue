<script setup lang="ts">
import { mdiAndroid, mdiApple } from '@mdi/js'
import BentoCard from '@/components/BentoCard.vue'

const phones = [
  { os: 'ios', icon: mdiApple, store: 'App Store' },
  { os: 'android', icon: mdiAndroid, store: 'Google Play' },
] as const

// Coordenadas del viewBox (60 × 206): del centro del código al centro de cada teléfono
const arrows = ['M0 103 C30 103 30 48 60 48', 'M0 103 C30 103 30 158 60 158']
</script>

<template>
  <BentoCard
    area="m"
    :label="$t('mobile.label')"
    :title="$t('mobile.title')"
    :description="$t('mobile.text')"
  >
    <div class="mobile-illu" aria-hidden="true">
      <div class="mobile-illu__inner d-flex align-center justify-center w-100">
        <div class="code">
          <span class="text-label-small font-mono text-label mb-1">&lt;/&gt;</span>
          <i class="skel skel--accent skel--60" />
          <i class="skel skel--80" />
          <i class="skel skel--70" />
          <i class="skel skel--40" />
          <i class="skel skel--80" />
          <i class="skel skel--60" />
          <i class="skel skel--70" />
        </div>

        <!-- preserveAspectRatio="none": las flechas se estiran al hueco disponible -->
        <svg class="arrows" viewBox="0 0 60 206" preserveAspectRatio="none">
          <template v-for="d in arrows" :key="d">
            <path class="flow-line" :d="d" />
            <path class="flow-line flow-line--live" :d="d" />
          </template>
        </svg>

        <div class="phones d-flex flex-column flex-shrink-0">
          <div v-for="phone in phones" :key="phone.os" class="phone-item d-flex align-center ga-3">
            <div class="phone" :class="`phone--${phone.os}`">
              <i class="skel skel--accent skel--60" />
              <span class="row"><span class="row__avatar" /><i class="skel" /></span>
              <span class="row"><span class="row__avatar" /><i class="skel skel--70" /></span>
              <span class="phone__buy">{{ $t('mobile.buy') }}</span>
            </div>
            <div class="store d-flex align-center ga-2">
              <v-icon :icon="phone.icon" size="20" />
              <div class="text-no-wrap">
                <span
                  class="store__caption d-block text-label-small text-uppercase font-mono text-label"
                >
                  {{ $t('mobile.published') }}
                </span>
                <span class="store__name d-block text-body-small font-weight-bold">{{
                  phone.store
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BentoCard>
</template>

<style scoped>
/* container-type: el dibujo se adapta al ancho de la tarjeta, no al de la pantalla */
.mobile-illu {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 130px;
  margin-top: 6px;
  container-type: inline-size;
}

.code {
  flex-shrink: 0;
  width: 118px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 10px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 12px;
}

/* Mismo alto que la columna de teléfonos: las flechas llegan a su centro */
.arrows {
  flex: 1;
  min-width: 28px;
  max-width: 90px;
  height: 206px;
}
.phones {
  gap: 14px;
}

.phone {
  position: relative;
  flex-shrink: 0;
  width: 58px;
  height: 96px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 6px 7px;
  border: 1.5px solid rgb(var(--v-theme-outline));
  border-radius: 11px;
  background-color: rgb(var(--v-theme-surface));

  /* Cámara: isla en iOS, agujero en Android */
  &::before {
    content: '';
    position: absolute;
    top: 6px;
    left: 50%;
    height: 5px;
    transform: translateX(-50%);
    border-radius: 999px;
    background-color: rgb(var(--v-theme-outline));
  }
  &.phone--ios::before {
    width: 16px;
  }
  &.phone--android {
    border-radius: 8px;
  }
  &.phone--android::before {
    width: 5px;
  }
}
.phone .skel {
  height: 4.5px;
}
.row {
  display: flex;
  align-items: center;
  gap: 4px;
}
.row__avatar {
  flex-shrink: 0;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: rgba(var(--v-theme-on-surface), 0.12);
}
.row .skel {
  flex: 1;
}
.phone__buy {
  margin-top: auto;
  padding: 3px;
  border-radius: 5px;
  font-size: 7px;
  font-weight: 600;
  text-align: center;
  background-color: rgba(var(--v-theme-primary), 0.16);
  color: rgb(var(--v-theme-primary));
}
.phone--android .phone__buy {
  border-radius: 999px;
}

.skel {
  display: block;
  height: 6px;
  border-radius: 3px;
  background-color: rgba(var(--v-theme-on-surface), 0.1);

  &.skel--accent {
    background-color: rgba(var(--v-theme-primary), 0.5);
  }
  &.skel--40 {
    width: 40%;
  }
  &.skel--60 {
    width: 60%;
  }
  &.skel--70 {
    width: 70%;
  }
  &.skel--80 {
    width: 80%;
  }
}

.store__caption {
  letter-spacing: 0.12em;
}

/*
 * Tarjeta estrecha: la tienda pasa debajo de cada teléfono (solo logo y nombre). Va en absolute para
 * no cambiar la altura del teléfono; el hueco extra entre teléfonos le deja sitio
 */
@container (max-width: 400px) {
  .code {
    width: 84px;
  }
  .mobile-illu__inner {
    padding-bottom: 22px; /* sitio para la tienda del último teléfono */
  }
  .phones {
    gap: 30px;
  }
  .arrows {
    height: 222px;
  }
  .phone-item {
    position: relative;
  }
  .store {
    position: absolute;
    top: calc(100% + 4px);
    left: 50%;
    gap: 4px !important;
    transform: translateX(-50%);
  }
  .store__caption {
    display: none !important;
  }
  .store__name {
    font-size: 11px !important;
  }
}
</style>
