<script setup lang="ts">
import { ref } from 'vue'
import BentoCard from '@/components/BentoCard.vue'

const slides = ['comms', 'modules', 'redesign', 'app'] as const
const SLIDE_MS = 6500

const current = ref(0)
const paused = ref(false)
// Cambia en cada paso: es la key de la barra activa, así su animación empieza de cero aunque
// se repita el mismo índice
const cycle = ref(0)

// Con movimiento reducido no avanza solo (la red global de app.css acorta la animación de la
// barra y animationend llegaría al instante)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function go(index: number) {
  current.value = index
  cycle.value++
}

// El avance lo marca la propia barra: cuando termina de llenarse, pasa a la siguiente
function next() {
  if (!reducedMotion) go((current.value + 1) % slides.length)
}
</script>

<template>
  <BentoCard
    area="c"
    :label="$t('projects.label')"
    class="projects"
    :class="{ 'projects--paused': paused }"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="d-flex align-center ga-3 mt-2">
      <div class="d-flex ga-1 flex-grow-1">
        <button
          v-for="(slide, i) in slides"
          :key="slide"
          type="button"
          class="projects__bar"
          :class="{ 'projects__bar--done': i < current }"
          :aria-label="$t(`projects.items.${slide}.title`)"
          :aria-current="i === current"
          @click="go(i)"
        >
          <span
            v-if="i === current"
            :key="cycle"
            class="projects__fill"
            :style="{ animationDuration: `${SLIDE_MS}ms` }"
            @animationend="next"
          />
        </button>
      </div>
      <span class="font-mono text-label-small text-label"
        >{{ current + 1 }} / {{ slides.length }}</span
      >
    </div>

    <!-- Todas las diapositivas en la misma celda: la tarjeta mide lo que la más alta y no
         cambia de tamaño al pasar de una a otra -->
    <div class="projects__slides mt-3">
      <div
        v-for="(slide, i) in slides"
        :key="slide"
        class="projects__slide d-flex flex-column"
        :class="{ 'is-active': i === current }"
        :aria-hidden="i !== current"
        :inert="i !== current"
      >
        <h3 class="text-title-medium font-weight-bold font-heading ma-0">
          {{ $t(`projects.items.${slide}.title`) }}
        </h3>
        <p class="text-body-medium text-muted ma-0 mt-1">
          {{ $t(`projects.items.${slide}.text`) }}
        </p>

        <!-- El panel llena lo que sobra y centra el dibujo: el hueco es igual en todas -->
        <div class="projects__stage" aria-hidden="true">
          <div v-if="slide === 'comms'" class="d-flex flex-column ga-2">
            <div class="bubble">
              <span class="bubble__tag font-mono text-label-small text-primary">
                {{ $t('projects.items.comms.bubbles.auto.tag') }}
              </span>
              <span class="d-block text-body-small">
                {{ $t('projects.items.comms.bubbles.auto.text') }}
              </span>
              <span class="bubble__meta font-mono text-label-small text-muted">
                {{ $t('projects.items.comms.bubbles.auto.meta') }}
              </span>
            </div>
            <div class="bubble bubble--me">
              <span class="d-block text-body-small">
                {{ $t('projects.items.comms.bubbles.reply.text') }}
              </span>
              <span class="bubble__meta font-mono text-label-small text-muted">
                {{ $t('projects.items.comms.bubbles.reply.meta') }}
              </span>
            </div>
            <div class="bubble">
              <span class="bubble__tag font-mono text-label-small text-primary">
                {{ $t('projects.items.comms.bubbles.scheduled.tag') }}
              </span>
              <span class="d-block text-body-small">
                {{ $t('projects.items.comms.bubbles.scheduled.text') }}
              </span>
              <span class="bubble__meta font-mono text-label-small text-muted">
                {{ $t('projects.items.comms.bubbles.scheduled.meta') }}
              </span>
            </div>
          </div>

          <div v-else-if="slide === 'modules'">
            <div class="d-flex flex-wrap align-center ga-2">
              <template v-for="(step, j) in ['api', 'web', 'backoffice']" :key="step">
                <span v-if="j > 0" class="font-mono text-label">→</span>
                <span
                  class="node font-mono text-label-small"
                  :style="{ animationDelay: `${j * 0.9}s` }"
                >
                  {{ $t(`projects.items.modules.pipeline.${step}`) }}
                </span>
              </template>
            </div>
            <div class="d-flex flex-wrap ga-1 mt-3">
              <span
                v-for="feature in ['leads', 'surveys', 'guides', 'newsletters']"
                :key="feature"
                class="chip font-mono text-label-small text-soft"
              >
                {{ $t(`projects.items.modules.features.${feature}`) }}
              </span>
            </div>
          </div>

          <div v-else-if="slide === 'redesign'" class="devices">
            <div class="desk">
              <i class="skel desk__side" />
              <i class="skel" />
              <i class="skel skel--70" />
              <i class="skel skel--50" />
              <span class="desk__error text-label-small">
                {{ $t('projects.items.redesign.error') }}
                <strong class="text-on-surface ms-1">{{
                  $t('projects.items.redesign.retry')
                }}</strong>
              </span>
            </div>
            <div class="mob">
              <i class="skel" />
              <i class="skel skel--70" />
              <i class="skel" />
            </div>
            <span class="tour text-label-small">{{ $t('projects.items.redesign.tour') }}</span>
          </div>

          <div v-else class="d-flex align-center justify-center ga-6">
            <div class="app-phone">
              <i class="skel skel--50" />
              <span class="app-phone__plan app-phone__plan--on" />
              <span class="app-phone__plan" />
              <span class="app-phone__buy" />
            </div>
            <div class="d-flex flex-column ga-2">
              <span
                v-for="(step, j) in ['plan', 'details', 'done']"
                :key="step"
                class="node font-mono text-label-small"
                :class="{ 'node--ok': step === 'done' }"
                :style="{ animationDelay: `${j * 0.9}s` }"
              >
                {{ j + 1 }} · {{ $t(`projects.items.app.steps.${step}`)
                }}<template v-if="step === 'done'"> ✓</template>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BentoCard>
</template>

<style scoped>
.projects__bar {
  position: relative;
  flex: 1;
  height: 3px;
  padding: 0;
  border: 0;
  border-radius: 2px;
  overflow: hidden;
  background-color: rgb(var(--v-theme-border));
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid rgb(var(--v-theme-primary));
    outline-offset: 3px;
  }
}
.projects__bar--done,
.projects__fill {
  background-color: rgb(var(--v-theme-primary));
}
.projects__fill {
  position: absolute;
  inset: 0;
  transform-origin: left;
  animation: projects-fill linear forwards;
}
.projects--paused .projects__fill {
  animation-play-state: paused;
}
@keyframes projects-fill {
  from {
    transform: scaleX(0);
  }
}

.projects__slides {
  display: grid;
  grid-template-columns: minmax(
    0,
    1fr
  ); /* sin esto, la diapositiva más ancha ensancha la tarjeta */
  flex: 1;
}
.projects__slide {
  grid-area: 1 / 1;
  min-width: 0;
  visibility: hidden;

  &.is-active {
    visibility: visible;
    animation: projects-in 0.45s ease both;
  }
}
@keyframes projects-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}
.projects__stage {
  flex: 1;
  display: flex;
  align-items: center;
  margin-top: 14px;
  padding: 16px;
  border: 1px solid rgb(var(--v-theme-border));
  border-radius: 14px;
  background-color: rgba(var(--v-theme-on-surface), 0.03);

  & > * {
    width: 100%;
  }
}

/* Las animaciones de cada dibujo solo se aplican en la diapositiva activa: al activarse,
   empiezan de nuevo */
.bubble {
  max-width: 88%;
  padding: 8px 11px;
  border-radius: 14px;
  background-color: rgb(var(--v-theme-bubble));
  opacity: 0;
}
.bubble--me {
  align-self: flex-end;
  background-color: rgb(var(--v-theme-bubble-me));
}
.is-active .bubble {
  animation: projects-pop 0.4s ease forwards;
}
.is-active .bubble:nth-child(2) {
  animation-delay: 1.1s;
}
.is-active .bubble:nth-child(3) {
  animation-delay: 2.2s;
}
.bubble__tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  text-transform: uppercase;
  letter-spacing: 0.12em;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: currentColor;
  }
}
.bubble__meta {
  display: block;
  margin-top: 2px;
  text-align: right;
}

.node {
  padding: 6px 10px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 10px;
  color: rgb(var(--v-theme-soft));
  opacity: 0.45;
}
.is-active .node {
  animation: projects-lit 0.5s ease forwards;
}
.is-active .node--ok {
  animation-name: projects-ok;
}
.app-phone {
  flex-shrink: 0;
  width: 70px;
  height: 124px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 7px 8px;
  border: 1.5px solid rgb(var(--v-theme-outline));
  border-radius: 14px;
}
.app-phone__plan {
  height: 22px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 6px;
}
.app-phone__plan--on {
  border-color: rgba(var(--v-theme-primary), 0.6);
  background-color: rgba(var(--v-theme-primary), 0.1);
}
.app-phone__buy {
  margin-top: auto;
  height: 12px;
  border-radius: 999px;
  background-color: rgba(var(--v-theme-primary), 0.5);
}
.chip {
  padding: 2px 9px;
  border-radius: 999px;
  background-color: rgba(var(--v-theme-on-surface), 0.06);
}

.devices {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding-top: 26px;
}
.desk {
  position: relative;
  flex: 1;
  height: 104px;
  display: grid;
  grid-template-columns: 28px 1fr;
  grid-auto-rows: min-content;
  gap: 6px;
  padding: 8px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 10px;
}
.desk__side {
  grid-row: span 3;
  height: auto !important;
}
.desk__error {
  position: absolute;
  left: 44px;
  right: 8px;
  bottom: 8px;
  padding: 3px 7px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  border: 1px solid rgba(var(--v-theme-error), 0.3);
  border-radius: 7px;
  background-color: rgba(var(--v-theme-error), 0.1);
  color: rgb(var(--v-theme-error));
  opacity: 0;
}
.mob {
  width: 46px;
  height: 86px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px 5px;
  border: 1.5px solid rgb(var(--v-theme-outline));
  border-radius: 10px;
}
.mob .skel {
  height: 6px;
}
.tour {
  position: absolute;
  top: 0;
  left: 40px;
  padding: 4px 9px;
  border-radius: 8px;
  background-color: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-on-primary));
  opacity: 0;

  &::after {
    content: '';
    position: absolute;
    left: 14px;
    bottom: -5px;
    border: 5px solid transparent;
    border-bottom: 0;
    border-top-color: rgb(var(--v-theme-primary));
  }
}
.is-active .tour {
  animation: projects-pop 0.4s ease 0.8s forwards;
}
.is-active .desk__error {
  animation: projects-pop 0.4s ease 2s forwards;
}

.skel {
  display: block;
  height: 10px;
  border-radius: 3px;
  background-color: rgba(var(--v-theme-on-surface), 0.08);

  &.skel--50 {
    width: 50%;
  }
  &.skel--70 {
    width: 70%;
  }
}

@keyframes projects-pop {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes projects-lit {
  to {
    opacity: 1;
    border-color: rgba(var(--v-theme-primary), 0.55);
    background-color: rgba(var(--v-theme-primary), 0.08);
    color: rgb(var(--v-theme-on-surface));
  }
}
@keyframes projects-ok {
  to {
    opacity: 1;
    border-color: rgba(var(--v-theme-success), 0.55);
    background-color: rgba(var(--v-theme-success), 0.1);
    color: rgb(var(--v-theme-on-surface));
  }
}
</style>
