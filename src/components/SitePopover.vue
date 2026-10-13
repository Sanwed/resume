<script setup lang="ts">
import { nextTick, ref, useId, useTemplateRef, watch } from 'vue'
import { onClickOutside, useEventListener } from '@vueuse/core'
import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/vue'
import { useResumeMotion } from '@/composables/useResumeMotion'

const props = withDefaults(
  defineProps<{ label: string; align?: 'start' | 'end'; compact?: boolean }>(),
  { align: 'start', compact: false },
)
const open = ref(false)
const anchor = useTemplateRef<HTMLElement>('anchor')
const panel = useTemplateRef<HTMLElement>('panel')
const enabled = useResumeMotion()
const panelId = `popover-${useId()}`
const { floatingStyles, isPositioned } = useFloating(anchor, panel, {
  open,
  placement: () => `bottom-${props.align}` as const,
  strategy: 'fixed',
  transform: false,
  whileElementsMounted: autoUpdate,
  middleware: [
    offset(12),
    flip({ padding: 16 }),
    shift({ padding: 16 }),
    size({
      padding: 16,
      apply({ availableHeight, elements }) {
        elements.floating.style.maxHeight = `${Math.max(0, availableHeight)}px`
      },
    }),
  ],
})

function trigger() {
  return anchor.value?.querySelector<HTMLButtonElement>('button')
}

function close(restoreFocus = true) {
  open.value = false
  if (restoreFocus) trigger()?.focus({ preventScroll: true })
}

watch(isPositioned, async (positioned) => {
  await nextTick()
  if (positioned && open.value) panel.value?.focus({ preventScroll: true })
})
onClickOutside(panel, () => close(false), { ignore: [anchor] })
useEventListener('focusin', (event: FocusEvent) => {
  if (!open.value || !(event.target instanceof Node)) return
  if (!panel.value?.contains(event.target) && !anchor.value?.contains(event.target)) close(false)
})
useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    close()
  }
})

function deactivatePanel(element: Element) {
  element.setAttribute('inert', '')
  element.setAttribute('aria-hidden', 'true')
}

async function navigate(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !panel.value) return
  const focusable = Array.from(
    panel.value.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), [tabindex="0"]'),
  )
  const active = document.activeElement
  const atStart = active === panel.value || active === focusable[0]
  const atEnd = !focusable.length || active === focusable.at(-1)
  if (event.shiftKey && atStart) {
    event.preventDefault()
    close()
  } else if (!event.shiftKey && atEnd) {
    event.preventDefault()
    const button = trigger()
    close(false)
    await nextTick()
    const pageControls = Array.from(
      document.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), [tabindex="0"]'),
    ).filter(
      (element) =>
        element.tabIndex >= 0 &&
        element.getClientRects().length &&
        !element.closest('.site-popover'),
    )
    const index = button ? pageControls.indexOf(button) : -1
    ;(pageControls[index + 1] ?? button)?.focus({ preventScroll: true })
  }
}
</script>

<template>
  <div ref="anchor" class="popover-anchor">
    <slot name="trigger" :open="open" :toggle="() => (open = !open)" :panel-id="panelId" />
  </div>
  <Teleport to="body">
    <Transition name="popover" :css="enabled" @before-leave="deactivatePanel">
      <div
        v-if="open"
        :id="panelId"
        ref="panel"
        class="site-popover"
        :class="{ 'site-popover-compact': compact }"
        :style="[floatingStyles, { visibility: isPositioned ? 'visible' : 'hidden' }]"
        role="dialog"
        :inert="!open"
        :aria-hidden="!open"
        :aria-label="label"
        tabindex="-1"
        @keydown="navigate"
      >
        <slot :close="close" />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.popover-anchor {
  min-width: 0;
}
.site-popover {
  z-index: 70;
  width: min(370px, calc(100vw - 32px));
  padding: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid #71648c;
  border-radius: 12px;
  background: #121722;
  box-shadow: 0 16px 48px #0008;
  color: var(--text);
  transform-origin: top center;
}
.site-popover:focus {
  outline: none;
}
.site-popover-compact {
  width: min(256px, calc(100vw - 32px));
}
.popover-enter-active,
.popover-leave-active {
  transition:
    opacity 160ms ease,
    transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.popover-enter-from,
.popover-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.98);
}
@media (prefers-reduced-motion: reduce) {
  .popover-enter-active,
  .popover-leave-active {
    transition: none;
  }
}
@media print {
  .site-popover {
    display: none;
  }
}
</style>
