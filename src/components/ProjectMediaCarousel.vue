<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, useTemplateRef, watch } from 'vue'
import { useDocumentVisibility, useEventListener } from '@vueuse/core'
import { animate, motion, useMotionValue, type AnimationPlaybackControls } from 'motion-v'
import type { Project } from '@/data/resume'
import { useResumeMotion } from '@/composables/useResumeMotion'
import IconGlyph from '@/components/IconGlyph.vue'

const props = withDefaults(defineProps<{ project: Project; active?: boolean }>(), { active: true })
const enabled = useResumeMotion()
const visibility = useDocumentVisibility()
const video = useTemplateRef<HTMLVideoElement>('video')
const stage = useTemplateRef<HTMLElement>('stage')
const slideId = `project-media-${useId()}`
const current = ref(0)
const failed = ref(false)
const dragging = ref(false)
const dragX = useMotionValue(0)
const slide = computed(() => props.project.media[current.value])
const canAutoplay = computed(() => props.active && enabled.value && visibility.value === 'visible')
const swipe = { pointerId: -1, x: 0, y: 0, width: 0, startedAt: 0 }
let settling: AnimationPlaybackControls | undefined
let suppressClick = false

function settle(from?: number) {
  settling?.stop()
  if (!enabled.value) {
    dragX.jump(0)
    return
  }
  if (from !== undefined) dragX.jump(from)
  settling = animate(dragX, 0, { duration: 0.18, ease: [0.22, 1, 0.36, 1] })
}

function releasePointer() {
  const pointerId = swipe.pointerId
  swipe.pointerId = -1
  dragging.value = false
  if (stage.value?.hasPointerCapture(pointerId)) stage.value.releasePointerCapture(pointerId)
}

function select(index: number) {
  releasePointer()
  if (!props.project.media.length) return
  const next = (index + props.project.media.length) % props.project.media.length
  if (next === current.value) {
    settle()
    return
  }
  const direction = index > current.value ? 1 : -1
  video.value?.pause()
  failed.value = false
  current.value = next
  settle(direction * 32)
}

function onPointerDown(event: PointerEvent) {
  if (
    !props.active ||
    props.project.media.length < 2 ||
    !event.isPrimary ||
    event.button !== 0 ||
    !stage.value
  )
    return
  const bounds = stage.value.getBoundingClientRect()
  // The native video control strip keeps its seeking, volume and fullscreen gestures.
  if (slide.value?.type === 'video' && event.clientY > bounds.bottom - 56) return
  settling?.stop()
  suppressClick = false
  swipe.pointerId = event.pointerId
  swipe.x = event.clientX
  swipe.y = event.clientY
  swipe.width = bounds.width
  swipe.startedAt = event.timeStamp
}

function onPointerMove(event: PointerEvent) {
  if (event.pointerId !== swipe.pointerId) return
  const dx = event.clientX - swipe.x
  const dy = event.clientY - swipe.y
  if (!dragging.value) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return
    // Let a vertical gesture scroll the modal instead of changing slides.
    if (Math.abs(dy) > Math.abs(dx)) {
      releasePointer()
      settle()
      return
    }
    dragging.value = true
    suppressClick = true
    stage.value?.setPointerCapture(event.pointerId)
  }
  if (event.cancelable) event.preventDefault()
  dragX.set(dx * 0.8)
}

function onPointerUp(event: PointerEvent) {
  if (event.pointerId !== swipe.pointerId) return
  const dx = event.clientX - swipe.x
  const elapsed = Math.max(1, event.timeStamp - swipe.startedAt)
  const didDrag = dragging.value
  releasePointer()
  const threshold = Math.min(80, swipe.width * 0.16)
  if (
    didDrag &&
    (Math.abs(dx) >= threshold || (Math.abs(dx) > 24 && Math.abs(dx) / elapsed > 0.45))
  ) {
    select(current.value + (dx < 0 ? 1 : -1))
  } else settle()
}

function cancelDrag() {
  releasePointer()
  settle()
}
function onClick(event: MouseEvent) {
  if (!suppressClick) return
  event.preventDefault()
  event.stopPropagation()
  suppressClick = false
}
function onKeydown(event: KeyboardEvent) {
  if (event.target instanceof HTMLElement && event.target.closest('video')) return
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const destinations: Record<string, number> = {
    ArrowLeft: current.value - 1,
    ArrowRight: current.value + 1,
    Home: 0,
    End: props.project.media.length - 1,
  }
  const destination = destinations[event.key]
  if (destination === undefined) return
  event.preventDefault()
  select(destination)
}

useEventListener('pointerup', onPointerUp)
useEventListener('blur', cancelDrag)
watch(enabled, (value) => {
  if (!value) cancelDrag()
})
watch(
  () => props.active,
  (active) => {
    if (!active) cancelDrag()
  },
)
watch(
  [video, canAutoplay],
  ([element, autoplay]) => {
    if (!element) return
    if (!autoplay) element.pause()
    else {
      element.muted = true
      void element.play().catch(() => {})
    }
  },
  { flush: 'post' },
)
onBeforeUnmount(() => {
  releasePointer()
  settling?.stop()
  video.value?.pause()
})
</script>

<template>
  <section
    v-if="slide"
    class="project-media"
    aria-roledescription="carousel"
    :aria-label="`${project.name} media`"
    @keydown="onKeydown"
  >
    <div
      :id="slideId"
      ref="stage"
      class="project-media-stage"
      :data-dragging="dragging"
      :data-swipeable="project.media.length > 1"
      role="group"
      aria-roledescription="slide"
      :aria-label="`${current + 1} of ${project.media.length}: ${slide.caption}`"
      tabindex="0"
      @pointerdown.capture="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="cancelDrag"
      @lostpointercapture="cancelDrag"
      @click.capture="onClick"
      @dragstart.prevent
    >
      <motion.div class="project-media-slide" :style="{ x: dragX }">
        <div v-if="failed" class="project-media-error" role="status">
          <IconGlyph name="layers" :size="32" />
          <p>This {{ slide.type }} couldn’t load.</p>
          <span>Try another slide.</span>
        </div>
        <video
          v-else-if="slide.type === 'video'"
          :key="current"
          ref="video"
          :src="slide.src"
          :poster="slide.poster"
          :aria-label="`${slide.caption}${slide.placeholder ? ' — placeholder video' : ''}`"
          :autoplay="canAutoplay"
          muted
          loop
          playsinline
          controls
          preload="metadata"
          @error="failed = true"
        >
          <track
            v-if="slide.captions"
            kind="captions"
            :src="slide.captions.src"
            :srclang="slide.captions.language"
            :label="slide.captions.label"
            default
          />
        </video>
        <img
          v-else
          :key="current"
          :src="slide.src"
          :alt="slide.alt"
          width="1280"
          height="720"
          draggable="false"
          @error="failed = true"
        />
      </motion.div>
    </div>
    <div class="project-media-footer">
      <div class="project-media-caption" aria-live="polite" aria-atomic="true">
        <p>{{ slide.caption }}</p>
        <span v-if="slide.placeholder" class="project-media-placeholder">Sample media</span>
      </div>
      <div
        v-if="project.media.length > 1"
        class="project-media-controls"
        role="group"
        aria-label="Slide navigation"
      >
        <button
          class="media-arrow"
          aria-label="Previous slide"
          :aria-controls="slideId"
          @click="select(current - 1)"
        >
          <IconGlyph name="right" :size="18" class="media-arrow-back" />
        </button>
        <span class="project-media-count" aria-hidden="true"
          >{{ current + 1 }} / {{ project.media.length }}</span
        >
        <button
          class="media-arrow"
          aria-label="Next slide"
          :aria-controls="slideId"
          @click="select(current + 1)"
        >
          <IconGlyph name="right" :size="18" />
        </button>
      </div>
    </div>
  </section>
</template>
