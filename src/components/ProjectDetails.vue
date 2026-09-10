<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import { animate, type AnimationPlaybackControls } from 'motion-v'
import type { Project } from '@/data/resume'
import { colorsForSkill } from '@/data/skillColors'
import { useResumeMotion } from '@/composables/useResumeMotion'
import IconGlyph from '@/components/IconGlyph.vue'
import ProjectMediaCarousel from '@/components/ProjectMediaCarousel.vue'
import ProjectLiveLink from '@/components/ProjectLiveLink.vue'

const props = defineProps<{ project: Project | null }>()
const emit = defineEmits<{ close: [] }>()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const closeButton = useTemplateRef<HTMLButtonElement>('closeButton')
const content = useTemplateRef<HTMLElement>('content')
const panel = useTemplateRef<HTMLElement>('panel')
const backdrop = useTemplateRef<HTMLElement>('backdrop')
const enabled = useResumeMotion()
const phase = ref<'closed' | 'opening' | 'open' | 'closing'>('closed')
const animations: AnimationPlaybackControls[] = []
const ease = [0.22, 1, 0.36, 1] as const
let trigger: HTMLElement | null = null

function stopAnimations() {
  for (const animation of animations) animation.stop()
  animations.length = 0
}

watch(
  () => props.project,
  async (project) => {
    if (!project) {
      close()
      return
    }
    if (!dialog.value || dialog.value.open) return
    trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    phase.value = 'opening'
    if (panel.value) {
      panel.value.style.opacity = enabled.value ? '0' : '1'
      panel.value.style.transform = enabled.value ? 'translateY(18px)' : 'none'
    }
    if (backdrop.value) backdrop.value.style.opacity = enabled.value ? '0' : '1'
    dialog.value.showModal()
    await nextTick()
    if (phase.value !== 'opening' || !dialog.value?.open) return
    if (content.value) content.value.scrollTop = 0
    closeButton.value?.focus({ preventScroll: true })
    if (!enabled.value || !panel.value || !backdrop.value) {
      phase.value = 'open'
      return
    }
    animations.push(
      animate(backdrop.value, { opacity: 1 }, { duration: 0.24, ease }),
      animate(
        panel.value,
        { opacity: 1, transform: 'translateY(0px)' },
        {
          duration: 0.28,
          ease,
          onComplete: () => {
            phase.value = 'open'
          },
        },
      ),
    )
  },
  { flush: 'post' },
)

function close() {
  if (!dialog.value?.open || phase.value === 'closing') return
  stopAnimations()
  phase.value = 'closing'
  if (!enabled.value || !panel.value || !backdrop.value) {
    dialog.value.close()
    return
  }
  animations.push(
    animate(backdrop.value, { opacity: 0 }, { duration: 0.2, ease: 'easeInOut' }),
    animate(
      panel.value,
      { opacity: 0, transform: 'translateY(12px)' },
      {
        duration: 0.2,
        ease: 'easeInOut',
        onComplete: () => dialog.value?.close(),
      },
    ),
  )
}
async function onClose() {
  stopAnimations()
  phase.value = 'closed'
  emit('close')
  await nextTick()
  trigger?.focus({ preventScroll: true })
  trigger = null
}
watch(enabled, (active) => {
  if (active || !dialog.value?.open) return
  stopAnimations()
  if (phase.value === 'closing') dialog.value.close()
  else {
    if (panel.value) {
      panel.value.style.opacity = '1'
      panel.value.style.transform = 'none'
    }
    if (backdrop.value) backdrop.value.style.opacity = '1'
    phase.value = 'open'
  }
})
onBeforeUnmount(() => {
  stopAnimations()
  dialog.value?.close()
  trigger?.focus({ preventScroll: true })
})
</script>

<template>
  <Teleport to="body">
    <dialog
      id="project-dialog"
      ref="dialog"
      class="project-dialog"
      :data-state="phase"
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-description"
      @cancel.prevent="close"
      @close="onClose"
    >
      <div ref="backdrop" class="project-dialog-backdrop" aria-hidden="true" />
      <div class="project-dialog-overlay" @click.self="close">
        <article v-if="project" ref="panel" class="project-dialog-panel">
          <header class="project-dialog-header">
            <div class="project-dialog-heading">
              <h2 id="project-dialog-title">{{ project.name }}</h2>
              <p class="section-label">{{ project.category }} · {{ project.year }}</p>
            </div>
            <button
              ref="closeButton"
              class="dialog-close icon-button"
              aria-label="Close project details"
              autofocus
              @click="close"
            >
              <IconGlyph name="close" :size="18" />
            </button>
          </header>
          <div ref="content" class="project-dialog-content">
            <ProjectMediaCarousel
              v-if="project.media.length"
              :key="project.id"
              :project="project"
              :active="phase !== 'closing'"
            />
            <div class="project-dialog-body">
              <ul class="project-dialog-skills" aria-label="Technologies">
                <li
                  v-for="technology in project.technologies"
                  :key="technology"
                  class="project-skill"
                  :style="{ '--skill-color': colorsForSkill(technology)[0] }"
                >
                  <span class="project-skill-dot" aria-hidden="true" />{{ technology }}
                </li>
              </ul>
              <div class="project-dialog-links">
                <ProjectLiveLink :project="project" />
                <a
                  v-if="project.sourceUrl"
                  :href="project.sourceUrl"
                  class="button button-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  >Source code <IconGlyph name="github" :size="17"
                /></a>
              </div>
              <p id="project-dialog-description" class="project-dialog-intro">
                {{ project.description }}
              </p>
              <p class="project-role">{{ project.role }}</p>
              <div class="project-case-section">
                <h3>The challenge</h3>
                <p>{{ project.problem }}</p>
              </div>
              <div class="project-case-section">
                <h3>My contribution</h3>
                <p>{{ project.contribution }}</p>
              </div>
              <div class="project-case-section">
                <h3>The outcome</h3>
                <p>{{ project.outcome }}</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </dialog>
  </Teleport>
</template>
