<script setup lang="ts">
import { computed, ref, useId, useTemplateRef } from 'vue'
import type { Resume } from '@/data/resume'
import { colorsForSkill } from '@/data/skillColors'
import { useResumeMotion } from '@/composables/useResumeMotion'
import RevealBlock from '@/components/RevealBlock.vue'
import IconGlyph from '@/components/IconGlyph.vue'

const props = defineProps<{ groups: Resume['skills'] }>()
const root = useTemplateRef<HTMLElement>('root')
const enabled = useResumeMotion()
const focusIndices = ref<Record<string, number>>({})
const hintId = `skill-hover-hint-${useId()}`
const groups = computed(() =>
  props.groups.map((group) => ({
    ...group,
    skills: group.items.map((name) => ({ name, colors: colorsForSkill(name) })),
  })),
)

function navigate(event: KeyboardEvent, groupIndex: number, index: number) {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const items = root.value
    ?.querySelectorAll('.skill-group')
    [groupIndex]?.querySelectorAll<HTMLElement>('.skill-hover')
  if (!items?.length) return
  let next = index
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next++
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next--
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = items.length - 1
  else return
  event.preventDefault()
  items[(next + items.length) % items.length]?.focus()
}
</script>

<template>
  <div ref="root" class="skills-spotlight" :class="{ 'skill-transitions': enabled }">
    <p :id="hintId" class="skill-keyboard-hint">
      Use the arrow keys to highlight skills within this group.
    </p>
    <div class="skills-grid">
      <RevealBlock
        v-for="(group, groupIndex) in groups"
        :key="group.title"
        :delay="groupIndex * 0.06"
        class="skill-group"
      >
        <div class="skill-icon">
          <IconGlyph
            :name="['code', 'layers', 'compass', 'globe'][groupIndex % 4] || 'code'"
            :size="22"
          />
        </div>
        <h3>{{ group.title }}</h3>
        <p>{{ group.description }}</p>
        <ul :aria-label="group.title" :aria-describedby="hintId">
          <li
            v-for="(skill, index) in group.skills"
            :key="skill.name"
            class="skill-hover"
            :data-skill="skill.name"
            :style="{ '--skill-color': skill.colors[0], '--skill-light': skill.colors[1] }"
            :tabindex="(focusIndices[group.title] ?? 0) === index ? 0 : -1"
            @focus="focusIndices[group.title] = index"
            @keydown="navigate($event, groupIndex, index)"
          >
            <span class="skill-color-star" aria-hidden="true" /><span class="skill-label">{{
              skill.name
            }}</span>
          </li>
        </ul>
      </RevealBlock>
    </div>
  </div>
</template>

<style scoped>
.skills-spotlight {
  position: relative;
  isolation: isolate;
}
.skill-group {
  position: relative;
}
.skill-group .skill-hover {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  margin-top: 0;
  padding: 6px 0;
  border-radius: 5px;
  color: var(--soft);
  outline-offset: 4px;
}
.skill-hover::before {
  content: '';
  position: absolute;
  inset: 2px -8px;
  z-index: -1;
  border-radius: 6px;
  background: linear-gradient(
    100deg,
    color-mix(in srgb, var(--skill-color) 13%, transparent),
    transparent 92%
  );
  opacity: 0;
}
.skill-transitions .skill-hover::before,
.skill-transitions .skill-color-star::after {
  transition: opacity 180ms ease;
}
.skill-hover:focus-visible::before,
.skill-hover:active::before {
  opacity: 1;
}
.skill-hover:focus-visible,
.skill-hover:active {
  color: var(--text);
}
.skill-hover:focus-visible {
  outline: 2px solid var(--soft);
}
.skill-label {
  position: relative;
  min-width: 0;
}
.skill-color-star {
  position: relative;
  width: 6px;
  height: 6px;
  flex: 0 0 6px;
  border-radius: 50%;
  background: var(--skill-color);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--skill-color) 8%, transparent);
}
.skill-color-star::after {
  content: '';
  position: absolute;
  inset: -7px;
  background: radial-gradient(circle, var(--skill-light), transparent 67%);
  opacity: 0;
}
.skill-hover:focus-visible .skill-color-star::after,
.skill-hover:active .skill-color-star::after {
  opacity: 0.65;
}
.skill-keyboard-hint {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  .skill-hover:hover {
    color: var(--text);
  }
  .skill-hover:hover::before {
    opacity: 1;
  }
  .skill-hover:hover .skill-color-star::after {
    opacity: 0.65;
  }
}
@media (prefers-reduced-motion: reduce) {
  .skill-hover::before,
  .skill-color-star::after {
    transition: none !important;
  }
}
@media (forced-colors: active) {
  .skill-color-star {
    display: none;
  }
  .skill-hover:focus-visible {
    outline-color: Highlight;
  }
}
@media print {
  .skill-hover::before,
  .skill-color-star {
    display: none;
  }
  .skill-group .skill-hover {
    min-height: 0;
    padding: 0;
    color: #444;
  }
}
</style>
