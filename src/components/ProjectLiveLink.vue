<script setup lang="ts">
import type { Project } from '@/data/resume'
import IconGlyph from '@/components/IconGlyph.vue'

defineProps<{ project: Project }>()
</script>

<template>
  <a v-if="project.liveUrl" :href="project.liveUrl" class="button button-secondary project-live-link" target="_blank"
    rel="noopener noreferrer">
    Ссылка на проект
    <IconGlyph name="arrow" :size="16" />
  </a>
  <button v-else class="button button-secondary project-live-link"
    :aria-label="`Ссылка на проект недоступна: ${project.name}`" disabled>
    Ссылка на проект
    <IconGlyph name="arrow" :size="16" />
  </button>
</template>
