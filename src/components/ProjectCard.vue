<script setup lang="ts">
import SkillTags from '@/components/SkillTags.vue'
import type { Project } from '@/data/resume'
import IconGlyph from '@/components/IconGlyph.vue'
import ProjectPreview from '@/components/ProjectPreview.vue'
import ProjectLiveLink from '@/components/ProjectLiveLink.vue'

withDefaults(defineProps<{ project: Project; opened?: boolean }>(), {
  opened: false,
})
defineEmits<{ open: [project: Project] }>()
</script>

<template>
  <article class="project-card">
    <button
      type="button"
      class="project-visual"
      :aria-label="`View project: ${project.name}`"
      aria-haspopup="dialog"
      :aria-expanded="opened"
      @click="$emit('open', project)"
    >
      <ProjectPreview :image="project.image" :name="project.name" />
    </button>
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
    <SkillTags :skills="project.technologies" class="project-card-skills" />
    <div class="project-card-actions">
      <ProjectLiveLink :project="project" />
    </div>
  </article>
</template>
