<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { useDocumentVisibility, useElementBounding, useMediaQuery } from '@vueuse/core'
import { motion, useInView, useSpring, useTransform, type MotionValue } from 'motion-v'
import { useResumeMotion } from '@/composables/useResumeMotion'
import ConstellationField from '@/components/ConstellationField.vue'

const props = defineProps<{
  photo: { src: string; alt: string; objectPosition: string }
  initials: string
  name: string
  scrollProgress: MotionValue<number>
}>()
const imageFailed = ref(false)
watch(
  () => props.photo.src,
  () => {
    imageFailed.value = false
  },
)

const scene = useTemplateRef<HTMLElement>('scene')
const motionEnabled = useResumeMotion()
const visible = useInView(scene, { amount: 0 })
const documentVisibility = useDocumentVisibility()
const ambientActive = computed(
  () => motionEnabled.value && visible.value && documentVisibility.value === 'visible',
)
const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
const parallaxActive = computed(() => ambientActive.value && finePointer.value)
const { left, top, width, height, update: updateBounds } = useElementBounding(scene)
const spring = { stiffness: 90, damping: 20, mass: 0.7 }
const portraitX = useSpring(0, spring)
const portraitY = useSpring(0, spring)
const portraitScrollY = useTransform(props.scrollProgress, [0, 1], ['0%', '-14%'])

function movePortrait(event: PointerEvent) {
  if (!parallaxActive.value || event.pointerType === 'touch' || !width.value || !height.value)
    return

  // The stationary scene supplies cached bounds, so the moving card cannot feed back into its position.
  const x = Math.max(-1, Math.min(1, ((event.clientX - left.value) / width.value - 0.5) * 2))
  const y = Math.max(-1, Math.min(1, ((event.clientY - top.value) / height.value - 0.5) * 2))
  portraitX.set(x * -14)
  portraitY.set(y * -10)
}

function resetPortrait() {
  portraitX.set(0)
  portraitY.set(0)
}

watch(parallaxActive, (active) => {
  if (!active) {
    portraitX.jump(0)
    portraitY.jump(0)
  }
})
</script>

<template>
  <div ref="scene" class="portrait-scene" :class="{ 'ambient-active': ambientActive }" @pointerenter="updateBounds"
    @pointermove="movePortrait" @pointerleave="resetPortrait" @pointercancel="resetPortrait">
    <div class="scene-grid" aria-hidden="true" />
    <ConstellationField :active="ambientActive" />
    <motion.div class="portrait-parallax" :style="{ x: portraitX, y: portraitY }">
      <motion.div class="portrait-frame portrait-scroll" :style="{ y: motionEnabled ? portraitScrollY : '0%' }">
        <span class="frame-corner top-left" aria-hidden="true" /><span class="frame-corner bottom-right"
          aria-hidden="true" />
        <img v-if="photo.src && !imageFailed" class="portrait-photo" :src="photo.src" :alt="photo.alt"
          :style="{ objectPosition: photo.objectPosition }" width="400" height="500" fetchpriority="high"
          @error="imageFailed = true" />
        <div class="portrait-caption">
          <span>{{ name }}</span>
        </div>
      </motion.div>
    </motion.div>
  </div>
</template>
