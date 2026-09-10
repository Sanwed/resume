<script setup lang="ts">
import { computed, ref, useId, useTemplateRef } from 'vue'
import type { Project, Resume } from '@/data/resume'
import { colorsForSkill } from '@/data/skillColors'
import { useResumeMotion } from '@/composables/useResumeMotion'
import RevealBlock from '@/components/RevealBlock.vue'
import IconGlyph from '@/components/IconGlyph.vue'

const props = defineProps<{ groups: Resume['skills']; projects: Project[] }>()
defineEmits<{ open: [project: Project] }>()
const root = useTemplateRef<HTMLElement>('root')
const enabled = useResumeMotion()
const focusIndices = ref<Record<string, number>>({})
const selectedSkill = ref<string | null>(null)
const hintId = `skill-hover-hint-${useId()}`
const evidenceId = `skill-evidence-${useId()}`
const groups = computed(() =>
  props.groups.map((group) => ({
    ...group,
    skills: group.items.map((name) => ({
      name,
      colors: colorsForSkill(name),
      evidence: props.projects.flatMap((project) => {
        const description = project.skillEvidence?.[name]
        return description ? [{ project, description }] : []
      }),
    })),
  })),
)

function navigate(event: KeyboardEvent, groupIndex: number) {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const items = root.value
    ?.querySelectorAll('.skill-group')
    [groupIndex]?.querySelectorAll<HTMLButtonElement>('button.skill-hover')
  if (!items?.length) return
  const index = Array.from(items).indexOf(event.currentTarget as HTMLButtonElement)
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
      Use the arrow keys to move between skills with project evidence. Press Enter or Space to
      expand.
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
            :style="{ '--skill-color': skill.colors[0], '--skill-light': skill.colors[1] }"
          >
            <button
              v-if="skill.evidence.length"
              type="button"
              class="skill-hover"
              :data-skill="skill.name"
              :aria-expanded="selectedSkill === skill.name"
              :aria-controls="`${evidenceId}-${groupIndex}-${index}`"
              :tabindex="
                (focusIndices[group.title] ??
                  group.skills.findIndex((item) => item.evidence.length)) === index
                  ? 0
                  : -1
              "
              @focus="focusIndices[group.title] = index"
              @keydown="navigate($event, groupIndex)"
              @click="selectedSkill = selectedSkill === skill.name ? null : skill.name"
            >
              <span class="skill-color-star" aria-hidden="true" />
              <span class="skill-label">{{ skill.name }}</span>
              <IconGlyph name="down" :size="13" class="skill-disclosure" />
            </button>
            <span v-else class="skill-hover" :data-skill="skill.name">
              <span class="skill-color-star" aria-hidden="true" />
              <span class="skill-label">{{ skill.name }}</span>
            </span>
            <div
              v-if="skill.evidence.length"
              v-show="selectedSkill === skill.name"
              :id="`${evidenceId}-${groupIndex}-${index}`"
              class="skill-evidence"
            >
              <article
                v-for="item in skill.evidence"
                :key="item.project.id"
                class="skill-evidence-project"
              >
                <h4>{{ item.project.name }}</h4>
                <p>{{ item.description }}</p>
                <button
                  type="button"
                  class="text-link"
                  aria-haspopup="dialog"
                  :aria-label="`View case study: ${item.project.name}`"
                  @click="$emit('open', item.project)"
                >
                  View case study <IconGlyph name="arrow" :size="14" />
                </button>
              </article>
            </div>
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
  width: 100%;
  background: transparent;
  text-align: left;
  font: inherit;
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
.skill-hover:active::before,
.skill-hover[aria-expanded='true']::before {
  opacity: 1;
}
.skill-hover:focus-visible,
.skill-hover:active,
.skill-hover[aria-expanded='true'] {
  color: var(--text);
}
.skill-hover:focus-visible {
  outline: 2px solid var(--soft);
}
.skill-label {
  position: relative;
  min-width: 0;
}
.skill-disclosure {
  margin-left: auto;
  flex-shrink: 0;
  color: var(--muted);
}
.skill-hover[aria-expanded='true'] .skill-disclosure {
  transform: rotate(180deg);
  color: var(--accent);
}
.skill-evidence {
  margin: 8px 0 16px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--skill-color) 25%, var(--line));
  border-radius: 8px;
  background: #10131de8;
}
.skill-evidence-project + .skill-evidence-project {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.skill-evidence h4 {
  font-family: var(--display);
  font-size: 15px;
  font-weight: 500;
  color: var(--text);
}
.skill-group .skill-evidence p {
  margin: 8px 0 12px;
  font-size: 13px;
  line-height: 1.75;
  color: var(--soft);
}
.skill-evidence .text-link {
  font-size: 12px;
  min-height: 36px;
  padding: 0;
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
@media (max-width: 600px) {
  .skills-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .skill-group {
    padding: 24px 0 0;
    border-left: 0;
    border-top: 1px solid var(--line);
  }
  .skill-group:first-child {
    padding-top: 0;
    border-top: 0;
  }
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
  .skill-evidence,
  .skill-disclosure {
    display: none;
  }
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
