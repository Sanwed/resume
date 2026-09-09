<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef, watch } from 'vue'
import { animate, inView, type AnimationPlaybackControls } from 'motion-v'
import { useResumeMotion } from '@/composables/useResumeMotion'

const props = withDefaults(defineProps<{ delay?: number; class?: string }>(), { delay: 0 })
const element = useTemplateRef('element')
const motionEnabled = useResumeMotion()
let stopObserver: (() => void) | undefined
let animation: AnimationPlaybackControls | undefined

onMounted(() => {
  if (!element.value) return
  // Content is visible by default; animation is progressive enhancement.
  stopObserver = inView(
    element.value,
    (target) => {
      if (motionEnabled.value) {
        animation = animate(
          target,
          { opacity: [0.25, 1], transform: ['translateY(28px)', 'translateY(0px)'] },
          {
            duration: 0.7,
            delay: props.delay,
            ease: [0.22, 1, 0.36, 1],
          },
        )
      }
    },
    { amount: 0.12 },
  )
})

watch(motionEnabled, (enabled) => {
  if (!enabled) animation?.complete()
})

onUnmounted(() => {
  stopObserver?.()
  animation?.stop()
})
</script>

<template>
  <div ref="element" :class="props.class" class="reveal-block"><slot /></div>
</template>
