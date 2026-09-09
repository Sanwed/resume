<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import {
  useDocumentVisibility,
  useEventListener,
  useMediaQuery,
  useMutationObserver,
} from '@vueuse/core'
import { motion, useMotionValue, useSpring } from 'motion-v'
import { useResumeMotion } from '@/composables/useResumeMotion'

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
const interactive = shallowRef<Element | null>(null)
const active = ref(false)
const pressed = ref(false)
const x = useMotionValue(0)
const y = useMotionValue(0)
const spring = { stiffness: 600, damping: 40, mass: 0.35 }
const haloX = useSpring(x, spring)
const haloY = useSpring(y, spring)
const nativeTargets =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-native-cursor], iframe, dialog'
const interactiveTargets =
  'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary, label[for], .skill-hover'

function syncActive() {
  active.value = !!interactive.value?.matches(
    '[aria-current]:not([aria-current="false"]), [aria-pressed="true"], [aria-expanded="true"], [aria-selected="true"], [data-state="open"], [data-state="active"]',
  )
}
useMutationObserver(interactive, syncActive, {
  attributes: true,
  attributeFilter: ['aria-current', 'aria-pressed', 'aria-expanded', 'aria-selected', 'data-state'],
})

function hideCursor() {
  visible.value = false
  interactive.value = null
  active.value = false
  pressed.value = false
  haloX.jump(x.get())
  haloY.jump(y.get())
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
  // Keep the arrow's tip exactly at the hit point; only its subtle halo follows a spring.
  x.set(event.clientX)
  y.set(event.clientY)
  if (!visible.value) {
    haloX.jump(event.clientX)
    haloY.jump(event.clientY)
  }
  interactive.value = target.closest(interactiveTargets)
  syncActive()
  visible.value = true
}

useEventListener('pointermove', moveCursor, { passive: true })
useEventListener('pointerover', moveCursor, { passive: true })
useEventListener('pointerout', (event: PointerEvent) => {
  if (!event.relatedTarget) hideCursor()
})
useEventListener('pointerdown', (event: PointerEvent) => {
  if (visible.value && event.button === 0) pressed.value = true
})
useEventListener('pointerup', () => {
  pressed.value = false
})
useEventListener('pointercancel', hideCursor)
useEventListener('blur', hideCursor)
useEventListener('keydown', hideCursor)
watch(enabled, (value) => {
  if (!value) hideCursor()
})
</script>

<template>
  <Teleport to="body">
    <div
      class="space-cursor"
      :data-visible="visible"
      :data-interactive="!!interactive"
      :data-active="active"
      :data-pressed="pressed"
      aria-hidden="true"
    >
      <motion.div class="cursor-halo-position" :style="{ x: haloX, y: haloY }">
        <div class="cursor-halo" />
      </motion.div>
      <motion.div class="cursor-point" :style="{ x, y }">
        <svg class="cursor-arrow" width="23" height="29" viewBox="0 0 23 29" fill="none">
          <path
            d="M1.5 1.5 20.5 17 12 18.1 8.2 26.5Z"
            fill="currentColor"
            stroke="#302640"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            class="cursor-arrow-highlight"
            d="m4.5 6 10 8.2"
            stroke="white"
            stroke-width="1.2"
            stroke-linecap="round"
          />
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
.cursor-point,
.cursor-halo-position {
  position: absolute;
  left: 0;
  top: 0;
}
.cursor-point {
  margin: -1.5px 0 0 -1.5px;
}
.cursor-arrow {
  color: #f5f1ff;
  filter: drop-shadow(0 2px 3px #03040b80);
  transform-origin: 1.5px 1.5px;
  transition:
    transform 150ms ease-out,
    color 150ms ease-out;
}
.cursor-arrow-highlight {
  opacity: 0;
  transition: opacity 150ms ease-out;
}
.cursor-halo-position {
  margin: -15px 0 0 -15px;
  width: 30px;
  height: 30px;
}
.cursor-halo {
  width: 100%;
  height: 100%;
  border: 1px solid #d3c7fa70;
  border-radius: 50%;
  background: #cbbdf810;
  opacity: 0;
  transform: scale(0.6);
  transition:
    transform 180ms ease-out,
    opacity 180ms ease-out,
    background 180ms ease-out;
}
.space-cursor[data-interactive='true'] .cursor-arrow {
  color: #cbbdf8;
  transform: scale(1.08) rotate(-6deg);
}
.space-cursor[data-interactive='true'] .cursor-arrow-highlight {
  opacity: 0.75;
}
.space-cursor[data-interactive='true'] .cursor-halo {
  opacity: 1;
  transform: scale(1.2);
}
.space-cursor[data-active='true'] .cursor-halo {
  background: #cbbdf833;
  border-color: #e4d9ff;
}
.space-cursor[data-pressed='true'] .cursor-arrow {
  transform: scale(0.88);
}
.space-cursor[data-pressed='true'] .cursor-halo {
  opacity: 1;
  transform: scale(0.75);
  background: #cbbdf840;
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  .space-cursor {
    display: block;
  }
  .space-cursor[data-visible='true'] {
    visibility: visible;
  }
  .space-cursor[data-visible='true'] .cursor-point,
  .space-cursor[data-visible='true'] .cursor-halo-position {
    will-change: transform;
  }
  body:has(.space-cursor[data-visible='true']):not(:has(dialog[open])),
  body:has(.space-cursor[data-visible='true']):not(:has(dialog[open])) * {
    cursor: none !important;
  }
}
body:has(dialog[open]) .space-cursor {
  visibility: hidden;
}
@media print {
  .space-cursor {
    display: none;
  }
}
</style>
