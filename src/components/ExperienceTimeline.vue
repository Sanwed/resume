<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  useId,
  useTemplateRef,
  watch,
} from 'vue'
import SkillTags from '@/components/SkillTags.vue'
import { useDocumentVisibility, useResizeObserver } from '@vueuse/core'
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion-v'
import type { Experience } from '@/data/resume'
import { useResumeMotion } from '@/composables/useResumeMotion'
import RevealBlock from '@/components/RevealBlock.vue'
import IconGlyph from '@/components/IconGlyph.vue'

const props = defineProps<{ jobs: Experience[] }>()
const timeline = useTemplateRef<HTMLElement>('timeline')
const lane = useTemplateRef<HTMLElement>('lane')
const enabled = useResumeMotion()
const visible = useInView(timeline, { amount: 0 })
const visibility = useDocumentVisibility()
const running = computed(() => enabled.value && visible.value && visibility.value === 'visible')
const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 62%', 'end 62%'] })
const progress = useSpring(0, { stiffness: 160, damping: 30, mass: 0.55 })
const craftX = useMotionValue(0)
const craftY = useMotionValue(0)
const craftHeading = useMotionValue(180)
const routeOffset = useMotionValue(1)
const id = `mission-${useId()}`
const route = ref('')
const size = ref({ width: 220, height: 1 })
const compact = ref(false)
const activeStop = ref(-1)
const failedLogos = ref(new Set<string>())
const waypoints = shallowRef<{ x: number; y: number; progress: number }[]>([])

// Cache the route geometry on resize. Scrolling only interpolates these samples;
// it never measures the DOM or asks SVG to calculate a point on every frame.
const sampleCount = 256
const samplesX = new Float32Array(sampleCount + 1)
const samplesY = new Float32Array(sampleCount + 1)
const samplesLength = new Float32Array(sampleCount + 1)
const samplesHeading = new Float32Array(sampleCount + 1)
let totalLength = 0
let measureFrame: number | undefined

function renderFlight(value: number) {
  if (!totalLength) return
  const valueClamped = Math.max(0, Math.min(1, value))
  const position = valueClamped * sampleCount
  const index = Math.min(sampleCount - 1, Math.floor(position))
  const fraction = position - index
  craftX.set(samplesX[index]! + (samplesX[index + 1]! - samplesX[index]!) * fraction)
  craftY.set(samplesY[index]! + (samplesY[index + 1]! - samplesY[index]!) * fraction)
  // Always use the forward path tangent, even when scrolling back along the route.
  craftHeading.set(
    samplesHeading[index]! + (samplesHeading[index + 1]! - samplesHeading[index]!) * fraction,
  )
  const distance =
    samplesLength[index]! + (samplesLength[index + 1]! - samplesLength[index]!) * fraction
  routeOffset.set(1 - distance / totalLength)
  let arrived = -1
  for (let i = 0; i < waypoints.value.length; i++) {
    if (valueClamped >= waypoints.value[i]!.progress - 0.008) arrived = i
  }
  if (arrived !== activeStop.value) activeStop.value = arrived
}

function measure() {
  measureFrame = undefined
  if (!timeline.value || !lane.value) return
  const width = lane.value.clientWidth
  const height = timeline.value.clientHeight
  const isCompact = width < 80
  const rows = timeline.value.querySelectorAll<HTMLElement>('.experience-row')
  const stops = []
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]!
    const period = row.querySelector<HTMLElement>('.experience-period')
    stops.push({
      x: isCompact ? width * (i % 2 ? 0.6 : 0.4) : width * (i % 2 ? 0.7 : 0.38),
      y: row.offsetTop + (isCompact ? 16 : (period?.offsetHeight ?? 45) + 44),
    })
  }
  if (!stops.length || !width || !height) return
  const points = [...stops, { x: width * 0.48, y: Math.max(stops.at(-1)!.y + 40, height - 25) }]
  const firstY = points[0]!.y
  const span = points.at(-1)!.y - firstY
  let path = `M ${points[0]!.x} ${firstY}`
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1]!
    const to = points[i]!
    const gap = (to.y - from.y) / 3
    path += ` C ${from.x} ${from.y + gap}, ${to.x} ${to.y - gap}, ${to.x} ${to.y}`
  }
  let segment = 0
  totalLength = 0
  for (let i = 0; i <= sampleCount; i++) {
    const y = firstY + (i / sampleCount) * span
    while (segment < points.length - 2 && y > points[segment + 1]!.y) segment++
    const from = points[segment]!
    const to = points[segment + 1]!
    const dy = to.y - from.y
    const t = Math.max(0, Math.min(1, (y - from.y) / dy))
    const x = from.x + (to.x - from.x) * t * t * (3 - 2 * t)
    samplesX[i] = x
    samplesY[i] = y
    const tangentX = 6 * (to.x - from.x) * t * (1 - t)
    samplesHeading[i] = 180 - (Math.atan2(tangentX, dy) * 180) / Math.PI
    if (i) totalLength += Math.hypot(x - samplesX[i - 1]!, y - samplesY[i - 1]!)
    samplesLength[i] = totalLength
  }
  size.value = { width, height }
  compact.value = isCompact
  route.value = path
  waypoints.value = stops.map((stop) => ({ ...stop, progress: (stop.y - firstY) / span }))
  progress.jump(scrollYProgress.get())
  renderFlight(progress.get())
}

function scheduleMeasure() {
  if (measureFrame === undefined) measureFrame = requestAnimationFrame(measure)
}

useResizeObserver(timeline, scheduleMeasure)
useResizeObserver(lane, scheduleMeasure)
useMotionValueEvent(scrollYProgress, 'change', (value) => {
  if (running.value) progress.set(value)
})
useMotionValueEvent(progress, 'change', (value) => renderFlight(value))
watch(running, (active) => {
  progress.jump(active ? scrollYProgress.get() : progress.get())
  if (active) renderFlight(progress.get())
})
watch(() => props.jobs, scheduleMeasure, { flush: 'post' })
watch(
  () => props.jobs.map((job) => job.logo?.src),
  () => failedLogos.value.clear(),
)
onMounted(scheduleMeasure)
onBeforeUnmount(() => {
  if (measureFrame !== undefined) cancelAnimationFrame(measureFrame)
  progress.stop()
})
</script>

<template>
  <div
    ref="timeline"
    class="experience-timeline mission-timeline"
    :class="{ 'mission-running': running }"
  >
    <div ref="lane" class="mission-flight-lane" aria-hidden="true">
      <svg class="mission-map" :viewBox="`0 0 ${size.width} ${size.height}`" fill="none">
        <path :d="route" class="mission-route-base" />
        <path :d="route" class="mission-route-dashes" />
        <motion.path
          :d="route"
          pathLength="1"
          class="mission-route-glow"
          :style="{ strokeDashoffset: routeOffset }"
        />
        <motion.path
          :d="route"
          pathLength="1"
          class="mission-route-lit"
          :style="{ strokeDashoffset: routeOffset }"
        />
        <g
          v-for="(stop, index) in waypoints"
          :key="jobs[index]?.id"
          class="mission-waypoint"
          :class="{
            'waypoint-reached': index <= activeStop,
            'waypoint-active': index === activeStop,
          }"
          :transform="`translate(${stop.x} ${stop.y})`"
        >
          <path
            v-if="!compact"
            :d="`M 28 0 H ${size.width - stop.x - 4}`"
            class="mission-connector"
          />
          <rect
            class="mission-ripple"
            :x="compact ? -17 : -30"
            :y="compact ? -17 : -30"
            :width="compact ? 34 : 60"
            :height="compact ? 34 : 60"
            :rx="compact ? 9 : 14"
          />
        </g>
      </svg>
      <div
        v-for="(stop, index) in waypoints"
        :key="jobs[index]?.id"
        class="mission-company-logo"
        :class="{ 'company-logo-reached': index <= activeStop }"
        :style="{ left: `${stop.x}px`, top: `${stop.y}px` }"
      >
        <img
          v-if="jobs[index]?.logo?.src && !failedLogos.has(jobs[index]!.id)"
          :src="jobs[index]!.logo!.src"
          :alt="jobs[index]!.logo!.alt"
          width="54"
          height="54"
          loading="lazy"
          @error="failedLogos.add(jobs[index]!.id)"
        />
        <span v-else class="company-logo-placeholder">
          <IconGlyph name="building" :size="22" />
          <span>Logo</span>
        </span>
      </div>
      <motion.div
        v-if="route"
        class="mission-craft"
        :style="{ x: craftX, y: craftY, rotate: craftHeading }"
      >
        <div class="mission-craft-body">
          <div class="mission-exhaust" />
          <svg viewBox="0 0 48 64" class="mission-spacecraft" fill="none">
            <defs>
              <linearGradient
                :id="`${id}-hull`"
                x1="10"
                x2="36"
                y1="16"
                y2="44"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#fff5ff" />
                <stop offset=".45" stop-color="#c6c9df" />
                <stop offset="1" stop-color="#6d6d91" />
              </linearGradient>
            </defs>
            <path
              d="M18 25 5 46 6 53 20 47M30 25 43 46 42 53 28 47"
              fill="#8d80ad"
              stroke="#dacbed"
              stroke-width=".8"
            />
            <path
              d="M24 4C17 12 15 27 17 45L20 53H28L31 45C33 27 31 12 24 4Z"
              :fill="`url(#${id}-hull)`"
              stroke="#f2e9ff"
              stroke-width=".8"
            />
            <path d="M24 7V49" stroke="#ffffff" opacity=".4" />
            <path
              d="M20 25C20 20 22 17 24 16 26 17 28 20 28 25L27 31H21Z"
              fill="#223447"
              stroke="#a6e0e9"
              stroke-width="1.2"
            />
            <path d="M21 25V22C21 20 22 19 23 18" stroke="#d8fbff" stroke-linecap="round" />
            <path d="M19 42H29M20 49H28" stroke="#695f7b" />
            <path d="M21 54H27L29 58H19Z" fill="#615475" stroke="#bda9d8" />
          </svg>
        </div>
      </motion.div>
    </div>
    <ol class="mission-stops">
      <li
        v-for="job in jobs"
        :key="job.id"
        class="experience-row"
        :class="{ 'experience-current': job.current }"
      >
        <div class="experience-period">
          <span>{{ job.period }}</span>
          <span v-if="job.current" class="sr-only">Currently working here</span>
        </div>
        <RevealBlock class="experience-details">
          <article>
            <div class="experience-title">
              <h3>{{ job.role }}</h3>
              <span class="employment-type">{{ job.type }}</span>
            </div>
            <div class="experience-company">
              {{ job.company }}<span>·</span><span>{{ job.location }}</span>
            </div>
            <p class="experience-description">{{ job.description }}</p>
            <ul class="achievement-list">
              <li v-for="achievement in job.achievements" :key="achievement">{{ achievement }}</li>
            </ul>
            <SkillTags :skills="job.technologies" class="experience-skills" />
          </article>
        </RevealBlock>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.mission-timeline {
  --flight-lane: clamp(180px, 23vw, 265px);
  --flight-gap: 54px;
}
.mission-stops {
  list-style: none;
  padding: 0;
  margin: 0;
}
.mission-timeline .experience-row {
  position: relative;
  grid-template-columns: var(--flight-lane) minmax(0, 1fr);
  gap: var(--flight-gap);
  padding-left: 0;
  padding-bottom: 64px;
}
.mission-timeline .experience-row:last-child {
  padding-bottom: 0;
}
.mission-timeline .experience-period {
  padding-left: 0;
  align-self: start;
  align-items: flex-start;
  flex-direction: column;
  gap: 12px;
  font-size: 13px;
  color: var(--soft);
}
.mission-flight-lane {
  position: absolute;
  isolation: isolate;
  left: 0;
  top: 0;
  bottom: 0;
  width: var(--flight-lane);
  pointer-events: none;
}
.mission-map {
  width: 100%;
  height: 100%;
  overflow: visible;
}
.mission-route-base {
  stroke: #9a86bb40;
  stroke-width: 1;
}
.mission-route-dashes {
  stroke: #bca5d975;
  stroke-width: 1;
  stroke-dasharray: 2 10;
}
.mission-route-lit,
.mission-route-glow {
  stroke: #cfb9f5;
  stroke-width: 1.6;
  stroke-dasharray: 1 1;
  stroke-linecap: round;
}
.mission-route-glow {
  stroke-width: 7;
  opacity: 0.22;
  filter: blur(4px);
}
.mission-connector {
  stroke: #756288;
  stroke-width: 1;
  stroke-dasharray: 2 6;
  opacity: 0.5;
}
.mission-company-logo {
  position: absolute;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  transform: translate(-50%, -50%);
  border: 1px solid #837097;
  border-radius: 12px;
  background: #171421;
  color: #d6c9e9;
}
.mission-company-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 8px;
  border-radius: inherit;
}
.company-logo-placeholder {
  display: grid;
  justify-items: center;
  gap: 2px;
  font-size: 11px;
  line-height: 1.3;
}
.company-logo-reached {
  border-color: #cbbdf8;
  box-shadow: 0 0 22px #b598f12b;
}
.mission-ripple {
  stroke: #cbbdf8;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
}
.waypoint-reached .mission-connector {
  stroke: #cbbdf8;
  opacity: 0.85;
}
.mission-running .waypoint-active .mission-ripple {
  animation: mission-signal 3s ease-out infinite;
}
.mission-craft {
  position: absolute;
  z-index: 1;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
}
.mission-running .mission-craft {
  will-change: transform;
}
.mission-craft-body {
  position: absolute;
  width: 40px;
  height: 54px;
  transform: translate(-50%, -50%);
}
.mission-spacecraft {
  position: relative;
  width: 100%;
  height: 100%;
}
.mission-exhaust {
  position: absolute;
  left: calc(50% - 4px);
  top: 44px;
  width: 8px;
  height: 27px;
  border-radius: 25% 25% 60% 60%;
  background: linear-gradient(#f2ecff, #acbcff 25%, #9370d2a0 60%, transparent);
  box-shadow: 0 -2px 15px #c0adf84d;
  transform-origin: top;
  opacity: 0.65;
}
.mission-running .mission-exhaust {
  animation: mission-thrust 0.7s ease-in-out infinite alternate;
}
@keyframes mission-signal {
  from {
    opacity: 0.5;
    transform: scale(0.7);
  }
  to {
    opacity: 0;
    transform: scale(1.7);
  }
}
@keyframes mission-thrust {
  from {
    transform: scaleY(0.65);
    opacity: 0.55;
  }
  to {
    transform: scaleY(1.1);
    opacity: 0.95;
  }
}
@media (max-width: 1100px) {
  .mission-timeline {
    --flight-lane: 190px;
    --flight-gap: 36px;
  }
}
@media (max-width: 900px) {
  .mission-timeline {
    --flight-lane: 160px;
    --flight-gap: 26px;
  }
}
@media (max-width: 680px) {
  .mission-company-logo {
    width: 32px;
    height: 32px;
    border-radius: 8px;
  }
  .mission-company-logo img {
    padding: 4px;
  }
  .company-logo-placeholder > span {
    display: none;
  }
  .company-logo-placeholder :deep(svg) {
    width: 18px;
    height: 18px;
  }
  .mission-timeline {
    --flight-lane: 38px;
    --flight-gap: 16px;
  }
  .mission-timeline .experience-row {
    display: block;
    padding-left: calc(var(--flight-lane) + var(--flight-gap));
    padding-bottom: 44px;
  }
  .mission-timeline .experience-period {
    flex-direction: row;
    align-items: center;
    margin-bottom: 18px;
    font-size: 12px;
  }
  .mission-craft-body {
    width: 27px;
    height: 36px;
  }
  .mission-exhaust {
    top: 29px;
    width: 6px;
    height: 20px;
    left: calc(50% - 3px);
  }
  .mission-timeline .experience-title {
    align-items: flex-start;
    flex-wrap: wrap;
  }
}
@media (prefers-reduced-motion: reduce) {
  .mission-running .mission-exhaust,
  .mission-running .mission-ripple {
    animation: none;
  }
}
@media print {
  .mission-flight-lane {
    display: none;
  }
  .mission-timeline .experience-row {
    display: block;
    padding: 0 0 24px;
  }
  .mission-timeline .experience-period {
    flex-direction: row;
    margin-bottom: 8px;
  }
}
</style>
