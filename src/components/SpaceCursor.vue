<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { useDocumentVisibility, useEventListener, useMediaQuery } from '@vueuse/core'
import { motion, useMotionValue } from 'motion-v'
import { useResumeMotion } from '@/composables/useResumeMotion'

withDefaults(defineProps<{ target?: string }>(), { target: 'body' })

const motionEnabled = useResumeMotion()
const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
const forcedColors = useMediaQuery('(forced-colors: active)')
const documentVisibility = useDocumentVisibility()
const enabled = computed(
  () =>
    motionEnabled.value &&
    finePointer.value &&
    !forcedColors.value &&
    documentVisibility.value === 'visible',
)
const visible = ref(false)
const interactive = ref(false)
const pressed = ref(false)
const cursorId = useId()
const shapeId = `${cursorId}-shape`
const fillId = `${cursorId}-fill`
const borderId = `${cursorId}-border`
const x = useMotionValue(0)
const y = useMotionValue(0)
const nativeTargets =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-native-cursor], iframe'
const interactiveTargets =
  'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary, label[for]'

function hideCursor() {
  visible.value = false
  interactive.value = false
  pressed.value = false
}

function moveCursor(event: PointerEvent) {
  const target = event.target
  if (
    !enabled.value ||
    event.pointerType !== 'mouse' ||
    !(target instanceof Element) ||
    target.closest(nativeTargets)
  ) {
    if (visible.value) hideCursor()
    return
  }

  // Anchor the arrow tip to the hit point, including during hover and press scaling.
  x.set(event.clientX)
  y.set(event.clientY)
  interactive.value = !!target.closest(interactiveTargets)
  visible.value = true
}

useEventListener('pointermove', moveCursor, { passive: true })
useEventListener('pointerover', moveCursor, { passive: true })
useEventListener('pointerout', (event: PointerEvent) => {
  if (!event.relatedTarget) hideCursor()
})
useEventListener('pointerdown', (event: PointerEvent) => {
  moveCursor(event)
  if (visible.value) pressed.value = true
})
useEventListener('pointerup', () => {
  pressed.value = false
})
useEventListener('pointercancel', hideCursor)
useEventListener('blur', hideCursor)
useEventListener('keydown', hideCursor)
watch(enabled, (active) => {
  if (!active) hideCursor()
})
</script>

<template>
  <Teleport :to="target">
    <div
      class="space-cursor"
      :data-active="visible"
      :data-interactive="interactive"
      :data-pressed="pressed"
      aria-hidden="true"
    >
      <motion.div class="space-cursor-point" :style="{ x, y }">
        <svg class="cursor-arrow" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <defs>
            <path
              :id="shapeId"
              d="M5.1 3.8L21.9 10.2Q24 11 21.9 11.8L15.6 14.2Q14.6 14.6 14.2 15.6L11.8 21.9Q11 24 10.2 21.9L3.8 5.1Q2.7 2.7 5.1 3.8Z"
            />
            <linearGradient
              :id="fillId"
              x1="3"
              y1="3"
              x2="24"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#292d3b" />
              <stop offset="1" stop-color="#0b0d16" />
            </linearGradient>
            <linearGradient
              :id="borderId"
              x1="3"
              y1="3"
              x2="24"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#f5f4ff" />
              <stop offset="0.55" stop-color="#d9d5ec" />
              <stop offset="1" stop-color="#b6a4e8" />
            </linearGradient>
          </defs>
          <use class="cursor-border-glow" :href="`#${shapeId}`" />
          <use
            class="cursor-body"
            :href="`#${shapeId}`"
            :fill="`url(#${fillId})`"
            :stroke="`url(#${borderId})`"
          />
          <use class="cursor-border-highlight" :href="`#${shapeId}`" />
        </svg>
      </motion.div>
    </div>
  </Teleport>
</template>

<style>
.space-cursor {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
  visibility: hidden;
}
.space-cursor-point {
  position: absolute;
  top: -3px;
  left: -3px;
  width: 28px;
  height: 28px;
}
.cursor-arrow {
  display: block;
  overflow: visible;
  transform-origin: 3px 3px;
  stroke-linejoin: round;
  stroke-linecap: round;
  transition: transform 160ms ease-out;
}
.cursor-body {
  stroke-width: 1.4;
  filter: drop-shadow(0 2px 2px #00000080);
}
.cursor-border-glow,
.cursor-border-highlight {
  fill: none;
  opacity: 0;
  transition: opacity 160ms ease-out;
}
.cursor-border-glow {
  stroke: #cbbdf8;
  stroke-width: 2;
  filter: drop-shadow(0 0 3px #e0d4ff) drop-shadow(0 0 7px #b89aef);
}
.cursor-border-highlight {
  stroke: #f5efff;
  stroke-width: 1.4;
}
.space-cursor[data-interactive='true'] .cursor-arrow {
  transform: scale(1.06);
}
.space-cursor[data-interactive='true'] .cursor-border-glow {
  opacity: 0.85;
}
.space-cursor[data-interactive='true'] .cursor-border-highlight {
  opacity: 0.75;
}
.space-cursor[data-pressed='true'] .cursor-arrow {
  transform: scale(0.94);
}
.space-cursor[data-pressed='true'] .cursor-border-glow,
.space-cursor[data-pressed='true'] .cursor-border-highlight {
  opacity: 1;
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  .space-cursor {
    display: block;
  }
  .space-cursor[data-active='true'] {
    visibility: visible;
  }
  .space-cursor[data-active='true'] .space-cursor-point {
    will-change: transform;
  }
  body:has(.space-cursor[data-active='true']),
  body:has(.space-cursor[data-active='true']) * {
    cursor: none !important;
  }
}
@media print {
  .space-cursor {
    display: none;
  }
}
</style>
