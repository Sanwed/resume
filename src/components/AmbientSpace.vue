<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { useDocumentVisibility, useMediaQuery } from '@vueuse/core'
import { motion, useAnimationFrame, useMotionValue } from 'motion-v'
import StarFieldBand from '@/components/StarFieldBand.vue'
import { useResumeMotion } from '@/composables/useResumeMotion'

const field = useTemplateRef<HTMLElement>('field')
const cometLayer = useTemplateRef<HTMLElement>('cometLayer')
const bandHeight = 640
const bandCount = ref(1)
const fieldWidth = ref(0)
const motionEnabled = useResumeMotion()
const documentVisibility = useDocumentVisibility()
const forcedColors = useMediaQuery('(forced-colors: active)')
const active = computed(
  () => motionEnabled.value && documentVisibility.value === 'visible' && !forcedColors.value,
)
const cometX = useMotionValue(0)
const cometY = useMotionValue(0)
const cometAngle = useMotionValue(0)
const cometOpacity = useMotionValue(0)
let seed = 97
let resizeObserver: ResizeObserver | undefined
let width = 0
let height = 0
let elapsed = 0
let nextCometAt = 4.5

function random() {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

const comet = { active: false, start: 0, duration: 0, x: 0, y: 0, dx: 0, dy: 0 }

function launchComet() {
  comet.active = true
  comet.start = elapsed
  comet.duration = 2.8 + random() * 0.9
  comet.x = width * (random() * 0.4 - 0.08)
  comet.y = -80
  comet.dx = width * (1.05 + random() * 0.15) - comet.x
  comet.dy = height + 160
  cometAngle.set((Math.atan2(comet.dy, comet.dx) * 180) / Math.PI)
  nextCometAt = elapsed + 11 + random() * 8
}

function resetComet() {
  comet.active = false
  cometOpacity.jump(0)
}

useAnimationFrame((_, delta) => {
  if (!active.value || !width || !height) return
  const step = Math.min(delta / 1000, 0.06)
  elapsed += step
  if (!comet.active && elapsed >= nextCometAt) launchComet()
  if (!comet.active) return

  const progress = Math.min(1, (elapsed - comet.start) / comet.duration)
  cometX.set(comet.x + comet.dx * progress)
  cometY.set(comet.y + comet.dy * progress)
  cometOpacity.set(Math.min(1, progress * 7, (1 - progress) * 5) * 0.65)
  if (progress === 1) resetComet()
})

watch(active, (enabled) => {
  resetComet()
  if (enabled) nextCometAt = elapsed + 4 + random() * 3
})

onMounted(() => {
  resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      if (entry.target === field.value) {
        fieldWidth.value = entry.contentRect.width
        bandCount.value = Math.max(1, Math.ceil(entry.contentRect.height / bandHeight))
      } else {
        width = entry.contentRect.width
        height = entry.contentRect.height
        resetComet()
      }
    }
  })
  if (field.value) resizeObserver.observe(field.value)
  if (cometLayer.value) resizeObserver.observe(cometLayer.value)
})

onUnmounted(() => resizeObserver?.disconnect())
</script>

<template>
  <div ref="field" class="ambient-space" aria-hidden="true">
    <template v-if="fieldWidth">
      <StarFieldBand
        v-for="band in bandCount"
        :key="band"
        :index="band - 1"
        :width="fieldWidth"
        :height="bandHeight"
        :active="active"
      />
    </template>
  </div>
  <div ref="cometLayer" class="ambient-comets" aria-hidden="true">
    <motion.div
      class="ambient-comet"
      :style="{ x: cometX, y: cometY, rotate: cometAngle, opacity: cometOpacity }"
    >
      <span class="ambient-comet-head" />
    </motion.div>
  </div>
</template>

<style scoped>
.ambient-space,
.ambient-comets {
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  contain: strict;
}
.ambient-space {
  position: absolute;
  opacity: 0.28;
  mask-image: linear-gradient(90deg, #000, #0003 22%, #0002 78%, #000);
}
.ambient-comets {
  position: fixed;
  opacity: 0.3;
}
.ambient-comet {
  --tail-length: 160px;
  position: absolute;
  top: -1px;
  left: calc(-1 * var(--tail-length));
  width: var(--tail-length);
  height: 2px;
  opacity: 0;
  transform-origin: 100% 50%;
  border-radius: 50%;
  background: linear-gradient(90deg, transparent, #a896e130 35%, #c7d9ffc4 82%, #f5f6ff);
}
.ambient-comet-head {
  position: absolute;
  right: -1.5px;
  top: -0.5px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #f1f4ff;
  box-shadow: 0 0 7px 2px #c9d5ff66;
}
@media (max-width: 680px) {
  .ambient-comet {
    --tail-length: 105px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ambient-comet {
    display: none;
  }
}
@media print, (forced-colors: active) {
  .ambient-space,
  .ambient-comets {
    display: none;
  }
}
</style>
