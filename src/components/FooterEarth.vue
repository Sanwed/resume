<script setup lang="ts">
import { computed, onUnmounted, ref, useId, useTemplateRef, watch } from 'vue'
import { useDocumentVisibility, useIntersectionObserver } from '@vueuse/core'
import { useResumeMotion } from '@/composables/useResumeMotion'
import { createEarthRenderer, type EarthLand } from '@/utils/earthRenderer'

const stage = useTemplateRef<HTMLElement>('stage')
const continents = useTemplateRef<SVGPathElement>('continents')
const gradientId = useId()
const motionEnabled = useResumeMotion()
const documentVisibility = useDocumentVisibility()
const visible = ref(false)
const ready = ref(false)
const running = computed(
  () =>
    ready.value && visible.value && motionEnabled.value && documentVisibility.value === 'visible',
)

let renderer: ReturnType<typeof createEarthRenderer> | null = null
let mapRequest: AbortController | undefined
let animationFrame = 0
let previousTime = 0
let rotation = (20 * Math.PI) / 180
const rotationSpeed = (Math.PI * 2) / 120_000

async function loadMap() {
  if (mapRequest || renderer || !continents.value) return
  mapRequest = new AbortController()
  try {
    const response = await fetch('/images/earth-land.json', { signal: mapRequest.signal })
    if (!response.ok) return
    const land: EarthLand = await response.json()
    if (!continents.value) return
    renderer = createEarthRenderer(continents.value, land)
    renderer.draw(rotation)
    ready.value = true
  } catch {
    // Retain the decorative horizon if the local map cannot load or is aborted.
  } finally {
    mapRequest = undefined
  }
}

function render(time: number) {
  if (!running.value) return
  if (!previousTime) previousTime = time
  const elapsed = time - previousTime
  if (elapsed >= 1000 / 30 - 0.5) {
    rotation = (rotation + Math.min(elapsed, 100) * rotationSpeed) % (Math.PI * 2)
    renderer?.draw(rotation)
    previousTime = time
  }
  animationFrame = requestAnimationFrame(render)
}

function stop() {
  cancelAnimationFrame(animationFrame)
  previousTime = 0
}

useIntersectionObserver(
  stage,
  ([entry]) => {
    visible.value = !!entry?.isIntersecting
    if (visible.value) void loadMap()
  },
  { rootMargin: '120px 0px' },
)

watch(running, (active) => {
  stop()
  if (active) animationFrame = requestAnimationFrame(render)
})

onUnmounted(() => {
  stop()
  mapRequest?.abort()
  renderer = null
})
</script>

<template>
  <div ref="stage" class="footer-earth" aria-hidden="true">
    <div class="earth-atmosphere" />
    <svg
      class="earth-globe"
      :class="{ 'is-ready': ready }"
      viewBox="0 0 1000 1000"
      focusable="false"
    >
      <defs>
        <radialGradient
          :id="`${gradientId}-ocean`"
          gradientUnits="userSpaceOnUse"
          cx="340"
          cy="230"
          r="760"
        >
          <stop stop-color="#203c59" />
          <stop offset="0.55" stop-color="#102238" />
          <stop offset="1" stop-color="#080e1b" />
        </radialGradient>
        <radialGradient
          :id="`${gradientId}-land`"
          gradientUnits="userSpaceOnUse"
          cx="340"
          cy="230"
          r="760"
        >
          <stop stop-color="#8bb7b2" />
          <stop offset="0.55" stop-color="#668c90" />
          <stop offset="1" stop-color="#294054" />
        </radialGradient>
        <radialGradient :id="`${gradientId}-rim`">
          <stop offset="0.82" stop-color="#91a4ea" stop-opacity="0" />
          <stop offset="0.95" stop-color="#91a4ea" stop-opacity="0.1" />
          <stop offset="1" stop-color="#b2c5f4" stop-opacity="0.4" />
        </radialGradient>
        <clipPath :id="`${gradientId}-surface`">
          <circle cx="500" cy="500" r="460" />
        </clipPath>
      </defs>
      <circle cx="500" cy="500" r="460" :fill="`url(#${gradientId}-ocean)`" />
      <path
        ref="continents"
        :fill="`url(#${gradientId}-land)`"
        :clip-path="`url(#${gradientId}-surface)`"
        stroke="#bedde7"
        stroke-opacity="0.4"
        stroke-width="0.5"
        stroke-linejoin="round"
      />
      <circle cx="500" cy="500" r="460" :fill="`url(#${gradientId}-rim)`" />
    </svg>
  </div>
</template>

<style scoped>
.footer-earth {
  --earth-size: 100vw;
  position: relative;
  /* The top quarter of the globe spans about 80% of the viewport at the crop. */
  height: calc(var(--earth-size) * 0.27);
  margin-top: clamp(64px, 8vw, 112px);
  overflow: hidden;
  pointer-events: none;
  isolation: isolate;
  mask-image: linear-gradient(
    to bottom,
    transparent,
    #000 min(32px, 4vw),
    #000 80%,
    transparent 100%
  );
}

.earth-atmosphere {
  position: absolute;
  top: calc(var(--earth-size) * 0.04);
  left: 50%;
  width: calc(var(--earth-size) * 0.92);
  aspect-ratio: 1;
  border-radius: 50%;
  transform: translateX(-50%);
  background: #0b1324;
  box-shadow:
    0 -2px 4px #cbbdf84d,
    0 -10px 35px #91a4ea1f,
    0 -28px 90px #9274d614;
}

.earth-globe {
  position: absolute;
  top: 0;
  left: 50%;
  display: block;
  width: var(--earth-size);
  height: var(--earth-size);
  transform: translateX(-50%);
  opacity: 0;
}

.earth-globe.is-ready {
  opacity: 1;
}

@media print, (forced-colors: active) {
  .footer-earth {
    display: none;
  }
}
</style>
