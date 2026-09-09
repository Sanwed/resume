<script setup lang="ts">
import { computed, onMounted, onUnmounted, useId, useTemplateRef, watch } from 'vue'
import { useDocumentVisibility, useEventListener, useMediaQuery } from '@vueuse/core'
import {
  animate,
  inView,
  motion,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
} from 'motion-v'
import { useResumeMotion } from '@/composables/useResumeMotion'
import type { Project } from '@/data/resume'

const props = withDefaults(
  defineProps<{
    theme: 'analytics' | 'commerce' | 'system'
    interactive?: boolean
    suspended?: boolean
    delay?: number
    image?: Project['image']
  }>(),
  { interactive: false, suspended: false, delay: 0 },
)
const preview = useTemplateRef<HTMLElement>('preview')
const chartId = `chart-area-${useId()}`
const enabled = useResumeMotion()
const visibility = useDocumentVisibility()
const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
const canMove = computed(
  () => enabled.value && props.interactive && !props.suspended && visibility.value === 'visible',
)
const host = computed(() =>
  props.interactive ? preview.value?.closest<HTMLElement>('.project-card') : undefined,
)
const spring = { stiffness: 150, damping: 23, mass: 0.75 }
const pointerX = useSpring(0, spring)
const pointerY = useSpring(0, spring)
const separation = useSpring(0, { stiffness: 115, damping: 20 })
const sceneX = useTransform(() => separation.get() * 7 - pointerY.get() * 7)
const sceneY = useTransform(() => pointerX.get() * 11 - separation.get() * 8)
const reflectionX = useTransform(pointerX, [-1, 1], [-75, 75])
const reflectionY = useTransform(pointerY, [-1, 1], [-45, 45])
const reflectionOpacity = useTransform(separation, [0, 1], [0, 0.28])
let bounds: DOMRect | undefined
let stopObserver: (() => void) | undefined
let assembled = false
const entrances: AnimationPlaybackControls[] = []

function layer(depth: number, shiftX = 0, shiftY = 0) {
  return {
    x: useTransform(() => pointerX.get() * depth * 0.09 + separation.get() * shiftX),
    y: useTransform(() => pointerY.get() * depth * 0.065 + separation.get() * shiftY),
    z: useTransform(separation, [0, 1], [0, depth]),
  }
}
const layers = {
  navigation: layer(22, -4, -2),
  heading: layer(16, 0, -3),
  primary: layer(58, -3, -6),
  secondary: layer(42, 3, -3),
  feature: layer(86, 5, -8),
  footer: layer(26, 0, 4),
}
function enter() {
  if (!canMove.value || !finePointer.value) return
  bounds = preview.value?.getBoundingClientRect()
  separation.set(1)
}
function move(event: PointerEvent) {
  if (!canMove.value || !finePointer.value || event.pointerType === 'touch') return
  if (!bounds) enter()
  if (!bounds) return
  pointerX.set(Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2)))
  pointerY.set(Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2)))
}
function leave() {
  bounds = undefined
  pointerX.set(0)
  pointerY.set(0)
  separation.set(0)
}
function finishEntrance() {
  for (const animation of entrances) animation.complete()
}
function reset() {
  bounds = undefined
  pointerX.jump(0)
  pointerY.jump(0)
  separation.jump(0)
  finishEntrance()
}
useEventListener(host, 'pointerenter', enter)
useEventListener(host, 'pointermove', move, { passive: true })
useEventListener(host, 'pointerleave', leave)
useEventListener(host, 'pointercancel', leave)
useEventListener(host, 'focusin', () => {
  if (canMove.value) separation.set(0.5)
})
useEventListener(host, 'focusout', leave)
useEventListener('scroll', leave, { passive: true })
useEventListener('resize', reset, { passive: true })
watch(canMove, (active) => {
  if (active) return
  if (props.suspended && enabled.value && visibility.value === 'visible') leave()
  else reset()
})

onMounted(() => {
  if (!props.interactive || !preview.value) return
  stopObserver = inView(
    preview.value,
    (element) => {
      if (!canMove.value || assembled) return
      assembled = true
      const scene = element.querySelector<HTMLElement>('.preview-scene')
      if (scene)
        entrances.push(
          animate(
            scene,
            {
              opacity: [0.25, 1],
              translate: ['0px 32px', '0px 0px'],
            },
            { duration: 0.8, delay: props.delay, ease: [0.22, 1, 0.36, 1] },
          ),
        )
      const parts = element.querySelectorAll<HTMLElement>('[data-preview-layer]')
      for (let index = 0; index < parts.length; index++) {
        entrances.push(
          animate(
            parts[index]!,
            {
              opacity: [0, 1],
              translate: [`0px ${22 + index * 7}px ${35 + index * 10}px`, '0px 0px 0px'],
            },
            { duration: 0.9, delay: props.delay + 0.07 + index * 0.065, ease: [0.22, 1, 0.36, 1] },
          ),
        )
      }
      return finishEntrance
    },
    { amount: 0.2 },
  )
})
onUnmounted(() => {
  stopObserver?.()
  for (const animation of entrances) animation.stop()
})
</script>

<template>
  <div
    ref="preview"
    class="project-preview"
    :class="[
      `preview-${theme}`,
      {
        'preview-motion-enabled': canMove,
        'preview-has-image': image,
      },
    ]"
    :aria-hidden="image ? undefined : true"
  >
    <motion.div
      class="preview-scene"
      :style="{
        rotateX: sceneX,
        rotateY: sceneY,
        flexShrink: 0,
      }"
    >
      <motion.div
        v-if="image"
        class="preview-screenshot"
        data-preview-layer
        :style="layers.primary"
      >
        <img
          class="project-image"
          :src="image.src"
          :alt="image.alt"
          width="600"
          height="440"
          loading="lazy"
        />
      </motion.div>
      <template v-else-if="theme === 'analytics'">
        <div class="preview-orb orb-one" />
        <div class="preview-orb orb-two" />
        <div class="dashboard-mockup">
          <motion.div
            class="mockup-sidebar preview-layer"
            data-preview-layer
            :style="layers.navigation"
          >
            <b>o.</b><span class="side-dot selected" /><span class="side-dot" /><span
              class="side-dot"
            /><span class="side-dot" /><span class="side-dot" />
          </motion.div>
          <div class="dashboard-body">
            <motion.div
              class="mockup-topline preview-layer"
              data-preview-layer
              :style="layers.heading"
              ><span>Overview</span><small>This month ⌄</small></motion.div
            >
            <div class="dashboard-stats">
              <motion.div class="preview-layer" data-preview-layer :style="layers.primary">
                <small>Total revenue</small><b>$24,680<span>↗ 12.8%</span></b>
              </motion.div>
              <motion.div class="preview-layer" data-preview-layer :style="layers.secondary">
                <small>Active users</small><b>1,842<span>↗ 8.2%</span></b>
              </motion.div>
            </div>
            <motion.div
              class="mockup-chart preview-layer"
              data-preview-layer
              :style="layers.feature"
            >
              <div><span>Revenue over time</span><small>• Revenue</small></div>
              <svg viewBox="0 0 360 110" preserveAspectRatio="none">
                <defs>
                  <linearGradient :id="chartId" x1="0" y1="0" x2="0" y2="1">
                    <stop stop-color="#a390e8" stop-opacity=".35" />
                    <stop offset="1" stop-color="#a390e8" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 90C15 90 14 65 32 70S56 92 75 55 109 70 131 50 155 55 176 38 199 65 221 37 246 55 266 24 291 48 313 19 341 25 360 4V110H0Z"
                  :fill="`url(#${chartId})`"
                />
                <path
                  d="M0 90C15 90 14 65 32 70S56 92 75 55 109 70 131 50 155 55 176 38 199 65 221 37 246 55 266 24 291 48 313 19 341 25 360 4"
                  stroke="#b29bee"
                  stroke-width="2"
                  fill="none"
                />
              </svg>
              <div class="chart-dates">
                <span>Jun 01</span><span>Jun 10</span><span>Jun 20</span><span>Jun 30</span>
              </div>
            </motion.div>
            <motion.div
              class="mockup-table preview-layer"
              data-preview-layer
              :style="layers.footer"
            >
              <div><i /><span>Product overview</span><b>View all ↗</b></div>
              <div><i /><span>Latest transactions</span><b>Completed</b></div>
            </motion.div>
          </div>
        </div>
      </template>
      <template v-else-if="theme === 'commerce'">
        <div class="store-mockup">
          <motion.div class="store-header preview-layer" data-preview-layer :style="layers.heading">
            <b>forma.</b><span>Objects&nbsp;&nbsp; Our story</span><small>Bag (0)</small>
          </motion.div>
          <div class="store-main">
            <motion.div class="store-copy preview-layer" data-preview-layer :style="layers.primary">
              <small>LESS, BUT BETTER.</small>
              <h4>Objects for<br />everyday living.</h4>
              <p>Considered design.<br />Made to stay.</p>
              <span class="store-cta">Explore collection ↗</span>
            </motion.div>
            <motion.div class="vase-scene preview-layer" data-preview-layer :style="layers.feature">
              <div class="vase-shadow" />
              <div class="vase vase-back" />
              <div class="vase vase-front"><i /></div>
              <div class="vase-stem" />
            </motion.div>
          </div>
          <motion.div class="store-footer preview-layer" data-preview-layer :style="layers.footer">
            <span>01 — The everyday collection</span><span>← &nbsp; →</span>
          </motion.div>
        </div>
      </template>
      <template v-else>
        <div class="system-mockup">
          <motion.div
            class="system-heading preview-layer"
            data-preview-layer
            :style="layers.heading"
          >
            <span class="prism-mark">✳</span><b>prism</b><small>DESIGN SYSTEM / v1.0</small>
          </motion.div>
          <div class="system-tiles">
            <motion.div class="type-tile preview-layer" data-preview-layer :style="layers.primary">
              <span>Typography</span><b>Aa</b><small>Thoughtfully composed.</small>
            </motion.div>
            <motion.div class="color-tile preview-layer" data-preview-layer :style="layers.feature">
              <span>Color palette</span>
              <div class="color-swatches"><i /><i /><i /><i /></div>
              <small>A little room for expression.</small>
            </motion.div>
            <motion.div
              class="component-tile preview-layer"
              data-preview-layer
              :style="layers.secondary"
            >
              <span>Components</span>
              <div><b>Get started ↗</b><i>✓</i><small class="mock-toggle" /></div>
            </motion.div>
            <motion.div
              class="spacing-tile preview-layer"
              data-preview-layer
              :style="layers.footer"
            >
              <span>Spacing</span>
              <div><i /><i /><i /><i /><i /></div>
            </motion.div>
          </div>
        </div>
      </template>
    </motion.div>
    <motion.div
      class="preview-reflection"
      aria-hidden="true"
      :style="{ x: reflectionX, y: reflectionY, opacity: reflectionOpacity }"
    />
    <span v-if="!image" class="preview-label">CONCEPT PREVIEW</span>
  </div>
</template>
