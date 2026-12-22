<script setup lang="ts">
import { computed, ref, useId, useTemplateRef } from 'vue'
import type { Project, Resume } from '@/data/resume'
import { colorsForSkill } from '@/data/skillColors'
import { useResumeMotion } from '@/composables/useResumeMotion'
import RevealBlock from '@/components/RevealBlock.vue'
import SitePopover from '@/components/SitePopover.vue'
import IconGlyph from '@/components/IconGlyph.vue'

const props = defineProps<{ groups: Resume['skills']; projects: Project[] }>()
const emit = defineEmits<{ open: [project: Project] }>()
const root = useTemplateRef<HTMLElement>('root')
const enabled = useResumeMotion()
const focusIndices = ref<Record<string, number>>({})
const hintId = `skill-hover-hint-${useId()}`
const groups = computed(() =>
  props.groups.map((group) => ({
    ...group,
    skills: group.items.map((name) => ({
      name,
      colors: colorsForSkill(name),
      evidence: props.projects.flatMap((project) => {
        const description =
          project.skillEvidence?.[name] ??
          (project.technologies.includes(name) ? project.description : undefined)
        return description ? [{ project, description }] : []
      }),
    })),
  })),
)

function showProject(project: Project, close: () => void) {
  close()
  emit('open', project)
}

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
      Используйте стрелки, чтобы перемещаться между навыками с подтверждёнными проектами. Нажмите
      Enter или пробел, чтобы открыть связанный кейс.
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
            <SitePopover v-if="skill.evidence.length" :label="`${skill.name}: подтверждение в проектах`">
              <template #trigger="{ open, toggle, panelId }">
                <button
                  type="button"
                  class="skill-hover"
                  :data-skill="skill.name"
                  aria-haspopup="dialog"
                  :aria-expanded="open"
                  :aria-controls="open ? panelId : undefined"
                  :tabindex="
                    (focusIndices[group.title] ??
                      group.skills.findIndex((item) => item.evidence.length)) === index
                      ? 0
                      : -1
                  "
                  @focus="focusIndices[group.title] = index"
                  @keydown="navigate($event, groupIndex)"
                  @click="toggle"
                >
                  <span class="skill-color-star" aria-hidden="true" />
                  <span class="skill-label">{{ skill.name }}</span>
                  <span class="skill-project-count"
                    >{{ skill.evidence.length
                    }}<span class="sr-only">
                      {{ skill.evidence.length === 1 ? 'связанный проект' : 'связанных проекта' }}</span
                    ></span
                  >
                  <IconGlyph name="arrow" :size="13" class="skill-disclosure" />
                </button>
              </template>
              <template #default="{ close }">
                <div class="skill-popover-heading">
                  <h3>{{ skill.name }}</h3>
                  <button
                    type="button"
                    class="icon-button"
                    :aria-label="`Закрыть проекты по навыку ${skill.name}`"
                    @click="close()"
                  >
                    <IconGlyph name="close" :size="16" />
                  </button>
                </div>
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
                    :aria-label="`Открыть кейс проекта ${item.project.name}`"
                    @click="showProject(item.project, close)"
                  >
                    Открыть кейс <IconGlyph name="arrow" :size="14" />
                  </button>
                </article>
              </template>
            </SitePopover>
            <span v-else class="skill-hover" :data-skill="skill.name">
              <span class="skill-color-star" aria-hidden="true" />
              <span class="skill-label">{{ skill.name }}</span>
            </span>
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
  color: var(--accent);
}
.skill-project-count {
  margin-left: auto;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 11px;
}
.skill-disclosure {
  margin-left: 0;
}
.skill-popover-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin: -5px -5px 12px 0;
}
.skill-popover-heading h3 {
  font-family: var(--display);
  font-size: 19px;
  font-weight: 500;
}
.skill-popover-heading .icon-button {
  width: 36px;
  height: 36px;
  border-color: transparent;
}
.skill-evidence-project + .skill-evidence-project {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.skill-evidence-project h4 {
  font-family: var(--display);
  font-size: 15px;
  font-weight: 500;
  color: var(--accent);
}
.skill-evidence-project p {
  margin: 8px 0;
  font-size: 13px;
  line-height: 1.75;
  color: var(--soft);
}
.skill-evidence-project .text-link {
  font-size: 12px;
  min-height: 36px;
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
