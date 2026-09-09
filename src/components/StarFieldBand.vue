<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from 'vue'

const props = defineProps<{ index: number; width: number; height: number; active: boolean }>()
const band = useTemplateRef<SVGSVGElement>('band')
const visible = ref(false)
const colors = ['#edf3ff', '#d5e2ff', '#9dcaff', '#ccbbf4', '#ffd4a3']
let observer: IntersectionObserver | undefined

const stars = computed(() => {
  let seed = 97 + props.index * 7919
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const count = Math.round((props.width * props.height) / 6200)
  const makeStar = (x: number, y: number, clustered = false) => {
    const kind = random()
    const bright = !clustered && kind > 0.87
    const size = clustered
      ? 0.35 + random() * 0.55
      : bright
        ? 1.2 + random() * 1.1
        : 0.45 + random() * 0.85
    const color = Math.floor(random() * colors.length)
    const ray = 3 + size * 2.1
    return {
      x,
      y,
      size,
      color,
      bright,
      opacity: clustered ? 0.16 + random() * 0.28 : 0.28 + random() * 0.5,
      duration: 6 + random() * 7,
      delay: -random() * 15,
      rays: kind > 0.96 && bright ? `M ${-ray} 0 H ${ray} M 0 ${-ray} V ${ray}` : '',
      companion: !clustered && kind > 0.81 && kind < 0.87,
      companionX: 3 + random() * 4,
      companionY: 2 + random() * 3,
    }
  }

  const points = Array.from({ length: count }, () =>
    makeStar(12 + random() * Math.max(1, props.width - 24), 14 + random() * (props.height - 28)),
  )
  // Every band has its own sparse clusters, so the pattern never repeats down the page.
  for (let cluster = 0; cluster < 2; cluster++) {
    const centerX = props.width * (0.12 + random() * 0.76)
    const centerY = props.height * (0.2 + random() * 0.6)
    const spread = 35 + random() * 65
    const members = 8 + Math.floor(random() * 13)
    for (let index = 0; index < members; index++) {
      const angle = random() * Math.PI * 2
      const distance = Math.pow(random(), 0.75) * spread
      points.push(
        makeStar(
          Math.max(12, Math.min(props.width - 12, centerX + Math.cos(angle) * distance)),
          centerY + Math.sin(angle) * distance * 0.55,
          true,
        ),
      )
    }
  }
  return points
})

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = !!entry?.isIntersecting
    },
    { rootMargin: '120px 0px' },
  )
  if (band.value) observer.observe(band.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <svg
    ref="band"
    class="star-band"
    :class="{ 'is-moving': active && visible }"
    :viewBox="`0 0 ${width} ${height}`"
    :width="width"
    :height="height"
    :style="{ top: `${index * height}px`, '--drift-duration': `${64 + (index % 5) * 11}s` }"
    aria-hidden="true"
  >
    <defs>
      <radialGradient
        v-for="(color, colorIndex) in colors"
        :id="`star-glow-${index}-${colorIndex}`"
        :key="color"
      >
        <stop offset="0" :stop-color="color" stop-opacity="0.65" />
        <stop offset="0.25" :stop-color="color" stop-opacity="0.22" />
        <stop offset="1" :stop-color="color" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g class="star-drift">
      <g
        v-for="(star, starIndex) in stars"
        :key="starIndex"
        :transform="`translate(${star.x} ${star.y})`"
        :opacity="star.opacity"
        :class="{ 'star-twinkle': star.bright }"
        :style="
          star.bright
            ? {
                '--star-opacity': star.opacity,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              }
            : undefined
        "
      >
        <circle
          v-if="star.bright"
          :r="star.size * 4.5"
          :fill="`url(#star-glow-${index}-${star.color})`"
        />
        <path
          v-if="star.rays"
          :d="star.rays"
          :stroke="colors[star.color]"
          stroke-width="0.55"
          opacity="0.55"
        />
        <circle :r="star.size" :fill="colors[star.color]" />
        <circle
          v-if="star.companion"
          :cx="star.companionX"
          :cy="star.companionY"
          r="0.65"
          :fill="colors[(star.color + 2) % colors.length]"
          opacity="0.65"
        />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.star-band {
  position: absolute;
  left: 0;
  width: 100%;
  overflow: visible;
}
.star-drift {
  animation: star-drift var(--drift-duration) ease-in-out infinite alternate;
  animation-play-state: paused;
}
.star-twinkle {
  animation: star-twinkle ease-in-out infinite alternate;
  animation-play-state: paused;
}
.is-moving .star-drift,
.is-moving .star-twinkle {
  animation-play-state: running;
}
@keyframes star-drift {
  from {
    transform: translate(-3px, -2px);
  }
  to {
    transform: translate(4px, 3px);
  }
}
@keyframes star-twinkle {
  from {
    opacity: calc(var(--star-opacity) * 0.6);
  }
  to {
    opacity: var(--star-opacity);
  }
}
@media (prefers-reduced-motion: reduce) {
  .star-drift,
  .star-twinkle {
    animation: none;
  }
}
</style>
