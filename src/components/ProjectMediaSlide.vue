<script setup lang="ts">
import { onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import type { ProjectMedia } from '@/data/resume'
import IconGlyph from '@/components/IconGlyph.vue'

const props = defineProps<{ media: ProjectMedia; active: boolean; autoplay: boolean }>()
const video = useTemplateRef<HTMLVideoElement>('video')
const failed = ref(false)

watch(
  [video, () => props.active, () => props.autoplay],
  ([element, active, autoplay]) => {
    if (!element) return
    if (!active || !autoplay) element.pause()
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
  <div v-if="failed" class="project-media-error" role="status">
    <IconGlyph name="layers" :size="32" />
    <p>This {{ media.type }} couldn’t load.</p>
  </div>
  <video
    v-else-if="media.type === 'video'"
    ref="video"
    :src="media.src"
    :poster="media.poster"
    :aria-label="media.caption"
    :autoplay="active && autoplay"
    muted
    loop
    playsinline
    controls
    preload="metadata"
    @error="failed = true"
  >
    <track
      v-if="media.captions"
      kind="captions"
      :src="media.captions.src"
      :srclang="media.captions.language"
      :label="media.captions.label"
      default
    />
  </video>
  <img
    v-else
    :src="media.src"
    :alt="media.alt"
    width="1280"
    height="720"
    draggable="false"
    @error="failed = true"
  />
</template>
