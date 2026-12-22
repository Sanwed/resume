<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Project } from '@/data/resume'
import IconGlyph from '@/components/IconGlyph.vue'

const props = defineProps<{ image?: Project['image']; name: string }>()
const failed = ref(false)
watch(
  () => props.image?.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="project-cover">
    <img
      v-if="image?.src && !failed"
      :src="image.src"
      :alt="image.alt"
      width="800"
      height="600"
      loading="lazy"
      decoding="async"
      @error="failed = true"
    />
    <div v-else class="project-cover-placeholder">
      <IconGlyph name="image" :size="32" />
      <span>{{ name }}</span>
      <small>Изображение проекта</small>
    </div>
  </div>
</template>

<style scoped>
.project-cover {
  aspect-ratio: 4 / 3;
  width: 100%;
  background: var(--surface);
}
.project-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.project-cover-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  background-image:
    linear-gradient(#939fbd06 1px, transparent 1px),
    linear-gradient(90deg, #939fbd06 1px, transparent 1px);
  background-size: 32px 32px;
}
.project-cover-placeholder svg {
  color: var(--accent);
  margin-bottom: 7px;
}
.project-cover-placeholder span {
  font-family: var(--display);
  font-size: 19px;
}
.project-cover-placeholder small {
  color: var(--muted);
  font-size: 12px;
}
</style>
