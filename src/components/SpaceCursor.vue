<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useDocumentVisibility, useEventListener, useMediaQuery } from '@vueuse/core'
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
const interactive = ref(false)
const pressed = ref(false)
const x = useMotionValue(0)
const y = useMotionValue(0)
const spring = { stiffness: 500, damping: 38, mass: 0.45 }
const haloX = useSpring(x, spring)
const haloY = useSpring(y, spring)
const nativeTargets =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-native-cursor], iframe, dialog'
const interactiveTargets =
  'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary, label[for]'

function hideCursor() {
  visible.value = false
  interactive.value = false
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

  // Keep the black hole centered on the hit point; only its glow trails the pointer.
  x.set(event.clientX)
  y.set(event.clientY)
  if (!visible.value) {
    haloX.jump(event.clientX)
    haloY.jump(event.clientY)
  }
  interactive.value = !!target.closest(interactiveTargets)
  visible.value = true
}

useEventListener('pointermove', moveCursor, { passive: true })
useEventListener('pointerover', moveCursor, { passive: true })
useEventListener('pointerout', (event: PointerEvent) => {
  if (!event.relatedTarget) hideCursor()
})
useEventListener('pointerdown', () => {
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
  <Teleport to="body">
    <div
      class="space-cursor"
      :data-active="visible"
      :data-interactive="interactive"
      :data-pressed="pressed"
      aria-hidden="true"
    >
      <motion.div class="space-cursor-glow" :style="{ x: haloX, y: haloY }">
        <div class="black-hole-halo" />
      </motion.div>
      <motion.div class="space-cursor-point" :style="{ x, y }">
        <div class="black-hole">
          <div class="black-hole-disk"><div class="black-hole-flow" /></div>
          <div class="black-hole-lensing"><div class="black-hole-photons" /></div>
          <div class="black-hole-core" />
          <div class="black-hole-disk black-hole-disk-front">
            <div class="black-hole-flow" />
          </div>
        </div>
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
.space-cursor-point,
.space-cursor-glow {
  position: absolute;
}
.space-cursor-point {
  top: -24px;
  left: -24px;
  width: 48px;
  height: 48px;
}
.space-cursor-glow {
  top: -30px;
  left: -30px;
  width: 60px;
  height: 60px;
}
.black-hole,
.black-hole-halo {
  width: 100%;
  height: 100%;
  transition:
    transform 180ms ease-out,
    opacity 180ms ease-out;
}
.black-hole {
  position: relative;
  isolation: isolate;
}
.black-hole-halo {
  border-radius: 50%;
  opacity: 0.55;
  background: radial-gradient(
    circle,
    transparent 14%,
    #ffdda63d 23%,
    #cbbdf830 34%,
    #8f70d11a 46%,
    transparent 69%
  );
}
.black-hole-disk {
  position: absolute;
  inset: 0;
  transform: rotate(-18deg) scaleY(0.32);
}
.black-hole-flow {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(
    #fff5dc,
    #ffcf88 12%,
    #ac8fdd 26%,
    #70529580 38%,
    #ffdc9e 52%,
    #fff8e8 63%,
    #bda9f0 77%,
    #8261bca6 89%,
    #fff5dc
  );
  mask-image: radial-gradient(
    closest-side,
    transparent 29%,
    #0008 39%,
    #000 48%,
    #000 58%,
    #0009 69%,
    transparent 88%
  );
  animation: cursor-accretion 4.5s linear infinite;
  animation-play-state: paused;
}
.black-hole-lensing {
  position: absolute;
  inset: 14px;
  border: 1px solid #ffe6bda6;
  border-radius: 50%;
  background: #050610;
  box-shadow:
    0 0 4px #ffe0ae66,
    0 0 9px #ba9cef4d;
}
.black-hole-photons {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(#fff5d9, #bda9f0, #9c71c8, #ffd69c, #fff5d9);
  mask-image: radial-gradient(closest-side, transparent 68%, #000 87%, #000 96%, transparent);
  animation: cursor-accretion 7s linear infinite reverse;
  animation-play-state: paused;
}
.black-hole-core {
  position: absolute;
  inset: 17px;
  border-radius: 50%;
  background: #010208;
  box-shadow: 0 0 2px 1px #03040a;
}
.black-hole-disk-front {
  clip-path: inset(50% 0 0);
}
.space-cursor[data-active='true'] .black-hole-flow,
.space-cursor[data-active='true'] .black-hole-photons {
  animation-play-state: running;
}
.space-cursor[data-interactive='true'] .black-hole {
  transform: scale(1.18);
}
.space-cursor[data-interactive='true'] .black-hole-halo {
  transform: scale(1.18);
  opacity: 1;
}
.space-cursor[data-pressed='true'] .black-hole {
  transform: scale(0.84);
}
.space-cursor[data-pressed='true'] .black-hole-halo {
  transform: scale(0.9);
  opacity: 0.8;
}
@keyframes cursor-accretion {
  to {
    transform: rotate(360deg);
  }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  .space-cursor {
    display: block;
  }
  .space-cursor[data-active='true'] {
    visibility: visible;
  }
  .space-cursor[data-active='true'] .space-cursor-point,
  .space-cursor[data-active='true'] .space-cursor-glow {
    will-change: transform;
  }
  body:has(.space-cursor[data-active='true']):not(:has(dialog[open])),
  body:has(.space-cursor[data-active='true']):not(:has(dialog[open])) * {
    cursor: none !important;
  }
}
body:has(dialog[open]) .space-cursor {
  visibility: hidden;
}
body:has(dialog[open]) .space-cursor .black-hole-flow,
body:has(dialog[open]) .space-cursor .black-hole-photons {
  animation-play-state: paused;
}
@media print {
  .space-cursor {
    display: none;
  }
}
</style>
