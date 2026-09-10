<script setup lang="ts">
import type { Project } from '@/data/resume'
import IconGlyph from '@/components/IconGlyph.vue'

defineProps<{ project: Project }>()
</script>

<template>
  <a
    v-if="project.liveUrl"
    :href="project.liveUrl"
    class="button button-secondary project-live-link"
    :aria-label="`View live project: ${project.name} (opens in a new tab)`"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live project <IconGlyph name="arrow" :size="16" />
  </a>
  <button
    v-else
    class="button button-secondary project-live-link"
    :aria-label="`Live project unavailable: ${project.name}`"
    disabled
  >
    Live project <IconGlyph name="arrow" :size="16" />
  </button>
</template>
