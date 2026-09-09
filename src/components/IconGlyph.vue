<script setup lang="ts">
withDefaults(defineProps<{ name: string; size?: number }>(), { size: 20 })

const paths: Record<string, string> = {
  arrow: 'M7 17 17 7M7 7h10v10',
  right: 'M4 12h15m-6-6 6 6-6 6',
  down: 'M12 4v16m-6-6 6 6 6-6',
  download: 'M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5',
  mail: 'M4 5h16v14H4zM4 6l8 7 8-7',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  github:
    'M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.5c3.3-.4 6.5-1.6 6.5-7A5.5 5.5 0 0 0 19 4.7 5 5 0 0 0 18.9 1S17.6.6 15 2.5a13 13 0 0 0-6 0C6.4.6 5.1 1 5.1 1A5 5 0 0 0 5 4.7a5.5 5.5 0 0 0-1.5 3.8c0 5.4 3.2 6.6 6.5 7A3.5 3.5 0 0 0 9 18v4',
  linkedin: 'M5 9v11M5 4v.1M10 20V9h4v2c2-3 6-2 6 2v7M14 20v-7',
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M6 18 18 6',
  check: 'm5 12 4 4L19 6',
  copy: 'M9 9h12v12H9zM15 5V3H3v12h2',
  pause: 'M8 5v14M16 5v14',
  play: 'm8 4 12 8-12 8V4Z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  layers: 'm12 3 10 5-10 5L2 8 12 3ZM2 12l10 5 10-5M2 16l10 5 10-5',
  building: 'M5 21V3h14v18M3 21h18M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-5h4v5',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16 8l-3 5-5 3 3-5 5-3Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20Z',
  book: 'M3 3h6l3 2 3-2h6v16h-6l-3 2-3-2H3V3Zm9 2v16',
  star: 'm12 2 2.7 6.2L21 11l-6.3 2.8L12 20l-2.7-6.2L3 11l6.3-2.8L12 2Z',
}
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name] || paths.star" />
  </svg>
</template>
