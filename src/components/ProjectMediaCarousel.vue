<script setup lang="ts">
import { computed, ref, shallowRef, useId } from 'vue'
import { useDocumentVisibility } from '@vueuse/core'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectFade } from 'swiper/modules'
import type { Swiper as SwiperInstance } from 'swiper'
import type { Project } from '@/data/resume'
import { useResumeMotion } from '@/composables/useResumeMotion'
import IconGlyph from '@/components/IconGlyph.vue'
import ProjectMediaSlide from '@/components/ProjectMediaSlide.vue'
import 'swiper/css'
import 'swiper/css/effect-fade'

const props = withDefaults(defineProps<{ project: Project; active?: boolean }>(), { active: true })
const enabled = useResumeMotion()
const visibility = useDocumentVisibility()
const swiper = shallowRef<SwiperInstance>()
const slideId = `project-media-${useId()}`
const current = ref(0)
const slide = computed(() => props.project.media[current.value])
const canAutoplay = computed(() => props.active && enabled.value && visibility.value === 'visible')

function select(index: number) {
  const count = props.project.media.length
  if (!count || !props.active) return
  swiper.value?.slideTo((index + count) % count)
}

function onSlideChange(instance: SwiperInstance) {
  current.value = instance.realIndex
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
</script>

<template>
  <section
    v-if="slide"
    class="project-media"
    :class="{ 'project-media-animated': enabled }"
    aria-roledescription="carousel"
    :aria-label="`Медиа проекта «${project.name}»`"
    @keydown="onKeydown"
  >
    <Swiper
      :id="slideId"
      class="project-media-stage"
      :modules="[EffectFade]"
      effect="fade"
      :fade-effect="{ crossFade: true }"
      :speed="enabled ? 450 : 0"
      :rewind="true"
      :allow-touch-move="active && project.media.length > 1"
      :simulate-touch="false"
      @swiper="swiper = $event"
      @slide-change="onSlideChange"
    >
      <SwiperSlide
        v-for="(item, index) in project.media"
        :key="`${index}-${item.src}`"
        class="project-media-slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${index + 1} из ${project.media.length}: ${item.caption}`"
        :aria-hidden="current !== index"
        :inert="current !== index"
      >
        <ProjectMediaSlide
          :media="item"
          :active="active && current === index && visibility === 'visible'"
          :autoplay="canAutoplay"
        />
      </SwiperSlide>
    </Swiper>
    <div class="project-media-footer">
      <p class="project-media-caption" aria-live="polite" aria-atomic="true">{{ slide.caption }}</p>
      <div v-if="project.media.length > 1" class="project-media-controls">
        <button
          type="button"
          class="media-arrow"
          aria-label="Предыдущий слайд"
          :aria-controls="slideId"
          @click="select(current - 1)"
        >
          <IconGlyph name="right" :size="16" class="media-arrow-back" />
        </button>
        <div class="project-media-selectors" role="group" aria-label="Выбрать слайд">
          <button
            v-for="(item, index) in project.media"
            :key="index"
            type="button"
            :aria-label="`Слайд ${index + 1} из ${project.media.length}: ${item.caption}`"
            :aria-current="current === index ? 'true' : undefined"
            :aria-controls="slideId"
            @click="select(index)"
          >
            <span aria-hidden="true" class="media-dot" />
          </button>
        </div>
        <button
          type="button"
          class="media-arrow"
          aria-label="Следующий слайд"
          :aria-controls="slideId"
          @click="select(current + 1)"
        >
          <IconGlyph name="right" :size="16" />
        </button>
      </div>
    </div>
  </section>
</template>
