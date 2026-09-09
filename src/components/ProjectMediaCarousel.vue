<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, useTemplateRef, watch } from 'vue'
import { useDocumentVisibility } from '@vueuse/core'
import type { Project } from '@/data/resume'
import { useResumeMotion } from '@/composables/useResumeMotion'
import IconGlyph from '@/components/IconGlyph.vue'

const props = withDefaults(defineProps<{ project: Project; active?: boolean }>(), { active: true })
const enabled = useResumeMotion()
const visibility = useDocumentVisibility()
const video = useTemplateRef<HTMLVideoElement>('video')
const slideId = `project-media-${useId()}`
const current = ref(0)
const failed = ref(false)
const slide = computed(() => props.project.media[current.value])
const canAutoplay = computed(() => props.active && enabled.value && visibility.value === 'visible')

function select(index: number) {
  if (!props.project.media.length) return
  const next = (index + props.project.media.length) % props.project.media.length
  if (next === current.value) return
  video.value?.pause()
  failed.value = false
  current.value = next
}

function onKeydown(event: KeyboardEvent) {
  // Leave the video player's own seeking and volume shortcuts intact.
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

watch(
  [video, canAutoplay],
  ([element, autoplay]) => {
    if (!element) return
    if (!autoplay) element.pause()
    else {
      element.muted = true
      // Native controls remain available if the browser blocks autoplay.
      void element.play().catch(() => {})
    }
  },
  { flush: 'post' },
)
onBeforeUnmount(() => video.value?.pause())
</script>

<template>
  <section
    v-if="slide"
    class="project-media"
    aria-roledescription="carousel"
    :aria-label="`${project.name} media`"
    @keydown="onKeydown"
  >
    <div class="project-media-heading">
      <IconGlyph :name="slide.type === 'video' ? 'play' : 'layers'" :size="16" />
      <span>{{ slide.type === 'video' ? 'Project walkthrough' : 'A closer look' }}</span>
    </div>
    <div
      :id="slideId"
      class="project-media-stage"
      role="group"
      aria-roledescription="slide"
      :aria-label="`${current + 1} of ${project.media.length}: ${slide.caption}`"
    >
      <div v-if="failed" class="project-media-error" role="status">
        <IconGlyph name="layers" :size="32" />
        <p>This {{ slide.type }} couldn’t load.</p>
        <span>You can still explore the other slides.</span>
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
        @error="failed = true"
      />
    </div>
    <div class="project-media-caption" aria-live="polite" aria-atomic="true">
      <p>{{ slide.caption }}</p>
      <span v-if="slide.placeholder" class="project-media-placeholder"
        >{{ slide.type === 'video' ? 'Video' : 'Image' }} placeholder</span
      >
    </div>
    <div v-if="project.media.length > 1" class="project-media-controls">
      <button
        class="media-arrow"
        aria-label="Previous slide"
        :aria-controls="slideId"
        @click="select(current - 1)"
      >
        <IconGlyph name="right" :size="19" class="media-arrow-back" />
      </button>
      <div class="project-media-selectors" role="group" aria-label="Choose a slide">
        <button
          v-for="(item, index) in project.media"
          :key="index"
          :aria-label="`Slide ${index + 1}: ${item.caption}`"
          :aria-current="current === index ? 'true' : undefined"
          :aria-controls="slideId"
          @click="select(index)"
        >
          <IconGlyph v-if="item.type === 'video'" name="play" :size="14" />
          <span v-else aria-hidden="true" class="media-dot" />
        </button>
      </div>
      <span class="project-media-count" aria-hidden="true"
        >{{ String(current + 1).padStart(2, '0') }} /
        {{ String(project.media.length).padStart(2, '0') }}</span
      >
      <button
        class="media-arrow"
        aria-label="Next slide"
        :aria-controls="slideId"
        @click="select(current + 1)"
      >
        <IconGlyph name="right" :size="19" />
      </button>
    </div>
  </section>
</template>
