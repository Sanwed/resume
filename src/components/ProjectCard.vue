<script setup lang="ts">
import type { Project } from '@/data/resume'
import IconGlyph from '@/components/IconGlyph.vue'
import ProjectPreview from '@/components/ProjectPreview.vue'
import ProjectLiveLink from '@/components/ProjectLiveLink.vue'

withDefaults(defineProps<{ project: Project; index?: number; opened?: boolean }>(), {
  index: 0,
  opened: false,
})
defineEmits<{ open: [project: Project] }>()
</script>

<template>
  <article class="project-card">
    <div class="project-visual">
      <ProjectPreview
        :theme="project.theme"
        :image="project.image"
        :delay="index * 0.09"
        :suspended="opened"
        interactive
      />
    </div>
    <div class="project-meta">
      <span>{{ project.category }}</span
      ><span>{{ project.year }}</span>
    </div>
    <h3>
      <button
        class="project-title-button"
        aria-haspopup="dialog"
        :aria-expanded="opened"
        @click="$emit('open', project)"
      >
        {{ project.name }}<span class="project-arrow"><IconGlyph name="arrow" /></span>
      </button>
    </h3>
    <p>{{ project.description }}</p>
    <div class="tag-list">
      <span v-for="technology in project.technologies" :key="technology" class="tag">{{
        technology
      }}</span>
    </div>
    <div class="project-card-actions">
      <ProjectLiveLink :project="project" />
    </div>
  </article>
</template>
