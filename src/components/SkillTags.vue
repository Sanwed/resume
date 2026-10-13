<script setup lang="ts">
import { colorsForSkill } from '@/data/skillColors'

defineProps<{ skills: string[] }>()
</script>

<template>
  <ul class="skill-tags" aria-label="Technologies">
    <li
      v-for="skill in skills"
      :key="skill"
      class="skill-tag"
      :style="{ '--skill-color': colorsForSkill(skill)[0] }"
    >
      <span class="skill-tag-dot" aria-hidden="true" />{{ skill }}
    </li>
  </ul>
</template>

<style scoped>
.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
}
.skill-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 9px;
  border: 1px solid color-mix(in srgb, var(--skill-color) 35%, transparent);
  border-radius: 6px;
  background: color-mix(in srgb, var(--skill-color) 10%, transparent);
  color: var(--soft);
  font-size: 12px;
  line-height: 1.5;
}
.skill-tag-dot {
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--skill-color);
}
@media print {
  .skill-tag {
    color: #384052;
    border-color: #dce0e8;
    background: none;
  }
}
</style>
