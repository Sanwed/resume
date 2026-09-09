import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import { useStorage } from '@vueuse/core'
import { useReducedMotion } from 'motion-v'

const motionKey: InjectionKey<ComputedRef<boolean>> = Symbol('resume-motion')

export function provideResumeMotion() {
  const paused = useStorage('orbit-resume-motion-paused', false)
  const reducedMotion = useReducedMotion()
  const motionEnabled = computed(() => !paused.value && !reducedMotion.value)
  provide(motionKey, motionEnabled)
  return { paused, reducedMotion, motionEnabled }
}

export function useResumeMotion() {
  return inject(
    motionKey,
    computed(() => false),
  )
}
