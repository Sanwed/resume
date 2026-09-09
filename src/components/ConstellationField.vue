<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef, watch } from 'vue'
import { useEventListener } from '@vueuse/core'
import { useAnimationFrame, useMotionValue } from 'motion-v'
import { keepOrbitSpacing } from '@/utils/orbitSpacing'

const props = defineProps<{ active: boolean }>()
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const colors = ['#edf6ff', '#9bcaff', '#d6c7ff', '#ffd5ac']
const pointerX = useMotionValue(-1000)
const pointerY = useMotionValue(-1000)
let context: CanvasRenderingContext2D | null = null
let resizeObserver: ResizeObserver | undefined
let hero: HTMLElement | null = null
let bounds: DOMRect | undefined
let width = 0
let height = 0
let elapsed = 0
let frameDelta = 0
let compact = false
let pointerInside = false
let pixelScale = 1
let technologyOrbitRadiusX = 0
let galaxyRadius = 0
let seed = 73

function random() {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

interface Particle {
  offsetX: number
  offsetY: number
  velocityX: number
  velocityY: number
  escapeAngle: number
}

function particle(): Particle {
  return { offsetX: 0, offsetY: 0, velocityX: 0, velocityY: 0, escapeAngle: random() * Math.PI * 2 }
}

// Geometry, spring state, and textures are allocated once, outside the frame loop.
const stars = Array.from({ length: 2400 }, (_, index) => {
  const radius = 0.09 + Math.pow(random(), 0.75) * 0.96
  const angle = (index % 3) * ((Math.PI * 2) / 3) - radius * 5 + (random() - 0.5) * 0.42
  return {
    ...particle(),
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    z: (random() - 0.5) * 0.12 * (1.15 - radius),
    size: random() > 0.91 ? 1.4 + random() * 1.1 : 0.4 + random() * 0.8,
    opacity: 0.4 + random() * 0.6,
    color: Math.floor(random() * colors.length),
  }
})
const dust = Array.from({ length: 130 }, () => ({
  ...particle(),
  x: random(),
  y: random(),
  size: random() * 1.1 + 0.3,
  opacity: random() * 0.4 + 0.15,
}))
const satellites = [
  { phase: 0.5, radius: 1.01, size: 14, color: '#7fb5d1', ring: false },
  { phase: 1.65, radius: 0.95, size: 6, color: '#ceb7ef', ring: false },
  { phase: 2.55, radius: 1.09, size: 9, color: '#b2abc5', ring: false },
  { phase: 3.65, radius: 0.94, size: 22, color: '#c8a281', ring: true },
  { phase: 4.65, radius: 1.12, size: 6, color: '#98acc5', ring: false },
  { phase: 5.5, radius: 0.99, size: 8, color: '#bcb5d1', ring: false },
].map((planet) => ({ ...planet, ...particle() }))
const glowSprites: HTMLCanvasElement[] = []
const planetSprites: HTMLCanvasElement[] = []
const technologies = [
  { logo: 'nextjs', size: 82, color: '#dce5f5' },
  { logo: 'javascript', size: 76, color: '#f7df1e' },
  { logo: 'nuxtjs', size: 86, color: '#00dc82' },
  { logo: 'vuejs', size: 86, color: '#41b883' },
  { logo: 'typescript', size: 80, color: '#3178c6' },
  { logo: 'react', size: 88, color: '#61dafb' },
].map((technology, index, list) => ({
  ...technology,
  ...particle(),
  phase: 0.6 + (index * Math.PI * 2) / list.length,
  renderX: 0,
  renderY: 0,
  renderSize: 0,
  sprite: null as HTMLCanvasElement | null,
}))
const technologyImages: HTMLImageElement[] = []

function loadTechnologySprites() {
  for (const technology of technologies) {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      // Paint each halo and logo once, then reuse the texture in the galaxy frame.
      const sprite = document.createElement('canvas')
      sprite.width = sprite.height = 160
      const ctx = sprite.getContext('2d')!
      const halo = ctx.createRadialGradient(80, 80, 38, 80, 80, 78)
      halo.addColorStop(0, technology.color + '35')
      halo.addColorStop(0.45, technology.color + '12')
      halo.addColorStop(1, technology.color + '00')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, 160, 160)

      const surface = ctx.createRadialGradient(61, 53, 3, 97, 107, 81)
      surface.addColorStop(0, '#283444')
      surface.addColorStop(0.55, '#131b29')
      surface.addColorStop(1, '#090d17')
      ctx.fillStyle = surface
      ctx.beginPath()
      ctx.arc(80, 80, 49, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = technology.color + '80'
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.strokeStyle = '#eef6ff55'
      ctx.beginPath()
      ctx.arc(80, 80, 47, Math.PI * 1.02, Math.PI * 1.65)
      ctx.stroke()
      ctx.drawImage(image, 44, 44, 72, 72)
      technology.sprite = sprite
      // Loaded logos must also appear when motion is paused or reduced.
      draw()
    }
    image.src = `${import.meta.env.BASE_URL}images/technologies/${technology.logo}.svg`
    technologyImages.push(image)
  }
}

function makeSprites() {
  for (const color of colors) {
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 48
    const ctx = sprite.getContext('2d')!
    const glow = ctx.createRadialGradient(24, 24, 0, 24, 24, 24)
    glow.addColorStop(0, '#ffffff')
    glow.addColorStop(0.06, '#ffffff')
    glow.addColorStop(0.13, color)
    glow.addColorStop(0.3, color + '55')
    glow.addColorStop(0.65, color + '0d')
    glow.addColorStop(1, color + '00')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, 48, 48)
    glowSprites.push(sprite)
  }

  for (const planet of satellites) {
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 256
    const ctx = sprite.getContext('2d')!
    const ring = (front: boolean) => {
      ctx.save()
      ctx.translate(128, 128)
      ctx.rotate(-0.4)
      for (let band = 0; band < 12; band++) {
        ctx.strokeStyle = planet.color + (band % 3 === 0 ? '8c' : '44')
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.ellipse(
          0,
          0,
          101 + band,
          30 + band * 0.24,
          0,
          front ? 0 : Math.PI,
          front ? Math.PI : Math.PI * 2,
        )
        ctx.stroke()
      }
      ctx.restore()
    }
    if (planet.ring) ring(false)
    ctx.save()
    ctx.beginPath()
    ctx.arc(128, 128, 59, 0, Math.PI * 2)
    ctx.clip()
    const surface = ctx.createRadialGradient(105, 103, 4, 144, 146, 79)
    surface.addColorStop(0, '#eee4d7')
    surface.addColorStop(0.2, planet.color)
    surface.addColorStop(0.63, '#414555')
    surface.addColorStop(0.91, '#111723')
    surface.addColorStop(1, '#070b14')
    ctx.fillStyle = surface
    ctx.fillRect(65, 65, 126, 126)
    // Surface texture is painted only once, never in the animation loop.
    for (let detail = 0; detail < 38; detail++) {
      const x = 79 + random() * 99
      const y = 77 + random() * 100
      const size = 0.5 + random() * 4
      ctx.fillStyle = detail % 2 ? '#00000016' : '#ffffff0c'
      ctx.beginPath()
      ctx.ellipse(x, y, size * 1.6, size, -0.25, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let band = 0; band < 7; band++) {
      ctx.strokeStyle = '#d9e8f50a'
      ctx.lineWidth = 2 + (band % 3)
      ctx.beginPath()
      ctx.ellipse(126, 89 + band * 13, 62, 9, -0.2, 0, Math.PI)
      ctx.stroke()
    }
    ctx.restore()
    ctx.strokeStyle = planet.color + '66'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(128, 128, 59, Math.PI * 0.88, Math.PI * 1.8)
    ctx.stroke()
    if (planet.ring) ring(true)
    planetSprites.push(sprite)
  }
}

function cacheBounds() {
  bounds = canvas.value?.getBoundingClientRect()
  pixelScale = bounds?.width ? width / bounds.width : 1
  if (bounds?.width) {
    const centerX = bounds.left + bounds.width / 2
    const edgeRoom = Math.min(centerX, window.innerWidth - centerX) * pixelScale
    // Reserve room for the projected arms as well as the orbiting logos.
    galaxyRadius = Math.max(
      0,
      Math.min(width * 0.43, height * 0.43, (edgeRoom - 20 * pixelScale) / 1.2),
    )
    // Keep the outer logo track inside narrow screens, including its halo.
    technologyOrbitRadiusX = Math.max(
      0,
      Math.min(galaxyRadius * 0.9, (edgeRoom - 28 * pixelScale) / 1.02),
    )
  }
  pointerInside = false
}

function movePointer(event: PointerEvent) {
  if (!props.active || event.pointerType === 'touch' || !bounds?.width || !bounds.height) {
    pointerInside = false
    return
  }
  pointerInside =
    !!hero?.contains(event.target as Node) &&
    event.clientX >= bounds.left &&
    event.clientX <= bounds.right &&
    event.clientY >= bounds.top &&
    event.clientY <= bounds.bottom
  if (!pointerInside) return
  pointerX.set(((event.clientX - bounds.left) / bounds.width) * width)
  pointerY.set(((event.clientY - bounds.top) / bounds.height) * height)
}

function clearPointer() {
  pointerInside = false
}

useEventListener('pointermove', movePointer, { passive: true })
useEventListener('pointerout', (event: PointerEvent) => {
  if (!event.relatedTarget) clearPointer()
})
useEventListener('blur', clearPointer)
useEventListener('scroll', cacheBounds, { passive: true })
useEventListener('resize', cacheBounds, { passive: true })

function displace(body: Particle, x: number, y: number, delta: number) {
  if (!delta) return
  if (
    !pointerInside &&
    Math.abs(body.offsetX) + Math.abs(body.offsetY) < 0.02 * pixelScale &&
    Math.abs(body.velocityX) + Math.abs(body.velocityY) < 0.05 * pixelScale
  ) {
    body.offsetX = body.offsetY = body.velocityX = body.velocityY = 0
    return
  }
  // Small integration steps keep quick cursor sweeps stable on different displays.
  // Displacement stays relative to the continuing orbit, rather than a fixed origin.
  const steps = Math.ceil(delta / (1 / 120))
  const step = delta / steps
  const influence = 50 * pixelScale
  const influenceSquared = influence * influence
  const cursorX = pointerX.get()
  const cursorY = pointerY.get()
  for (let index = 0; index < steps; index++) {
    let forceX = -body.offsetX * 18 - body.velocityX * 6.8
    let forceY = -body.offsetY * 18 - body.velocityY * 6.8
    if (pointerInside) {
      const dx = x + body.offsetX - cursorX
      const dy = y + body.offsetY - cursorY
      const distanceSquared = dx * dx + dy * dy
      if (distanceSquared < influenceSquared) {
        const distance = Math.sqrt(distanceSquared)
        const falloff = 1 - distance / influence
        const force = 9500 * pixelScale * falloff * falloff
        // Also handle the cursor landing exactly on a particle.
        forceX += (distance > 0.01 ? dx / distance : Math.cos(body.escapeAngle)) * force
        forceY += (distance > 0.01 ? dy / distance : Math.sin(body.escapeAngle)) * force
      }
    }
    body.velocityX += forceX * step
    body.velocityY += forceY * step
    body.offsetX += body.velocityX * step
    body.offsetY += body.velocityY * step
  }
}

function draw(delta = 0) {
  if (!context || !width || !height) return
  const ctx = context
  ctx.clearRect(0, 0, width, height)
  const centerX = width * 0.5
  const centerY = height * 0.49
  const radius = galaxyRadius
  // About one revolution per minute. The camera stays fixed; individual
  // celestial bodies, rather than the entire scene, react to the cursor.
  const rotation = elapsed * 0.0001 + 0.45
  const pitch = 0.62
  const yaw = -0.22
  const sinR = Math.sin(rotation)
  const cosR = Math.cos(rotation)
  const sinP = Math.sin(pitch)
  const cosP = Math.cos(pitch)
  const sinY = Math.sin(yaw)
  const cosY = Math.cos(yaw)

  for (const point of dust) {
    const x = point.x * width
    const y = point.y * height
    displace(point, x, y, delta)
    ctx.globalAlpha = point.opacity
    ctx.fillStyle = '#c8d5ec'
    ctx.fillRect(x + point.offsetX, y + point.offsetY, point.size, point.size)
  }
  ctx.globalCompositeOperation = 'lighter'
  const step = compact ? 2 : 1
  for (let index = 0; index < stars.length; index += step) {
    const star = stars[index]!
    const rx = star.x * cosR - star.y * sinR
    const ry = star.x * sinR + star.y * cosR
    const ty = ry * cosP - star.z * sinP
    const tz = ry * sinP + star.z * cosP
    const tx = rx * cosY + tz * sinY
    const depth = -rx * sinY + tz * cosY
    const perspective = 2.7 / (2.7 + depth)
    const anchorX = centerX + tx * radius * perspective
    const anchorY = centerY + ty * radius * perspective
    displace(star, anchorX, anchorY, delta)
    const x = anchorX + star.offsetX
    const y = anchorY + star.offsetY
    const size = star.size * perspective
    ctx.globalAlpha = star.opacity * Math.min(1, 0.65 + perspective * 0.3)
    if (star.size > 1.4) {
      const glowSize = size * 9
      ctx.drawImage(
        glowSprites[star.color]!,
        x - glowSize / 2,
        y - glowSize / 2,
        glowSize,
        glowSize,
      )
    } else {
      ctx.fillStyle = colors[star.color]!
      ctx.fillRect(x, y, size, size)
    }
  }
  ctx.globalCompositeOperation = 'source-over'
  ctx.globalAlpha = 1
  for (let index = 0; index < satellites.length; index++) {
    const planet = satellites[index]!
    const angle = planet.phase + (elapsed * 0.000105) / Math.pow(planet.radius, 1.5)
    const x = Math.cos(angle) * planet.radius
    const y = Math.sin(angle) * planet.radius
    const depth = y * sinP
    const perspective = 2.7 / (2.7 + depth)
    const anchorX = centerX + (x * cosY + depth * sinY) * radius * perspective
    const anchorY = centerY + y * cosP * radius * perspective
    displace(planet, anchorX, anchorY, delta)
    const size = planet.size * 4.2 * perspective * (compact ? 0.85 : 1)
    ctx.drawImage(
      planetSprites[index]!,
      anchorX + planet.offsetX - size / 2,
      anchorY + planet.offsetY - size / 2,
      size,
      size,
    )
  }

  for (const technology of technologies) {
    // Shared speed and equal angular spacing prevent the logos from overtaking one another.
    const angle = technology.phase + elapsed * 0.000065
    const x = Math.cos(angle)
    const y = Math.sin(angle)
    const depth = y * sinP
    const perspective = 2.7 / (2.7 + depth)
    const anchorX = centerX + x * technologyOrbitRadiusX
    const anchorY = centerY + height * 0.035 + y * cosP * radius * 0.93 * perspective
    displace(technology, anchorX, anchorY, delta)
    const offset = Math.hypot(technology.offsetX, technology.offsetY)
    const maxOffset = 18 * pixelScale
    if (offset > maxOffset) {
      const nx = technology.offsetX / offset
      const ny = technology.offsetY / offset
      technology.offsetX = nx * maxOffset
      technology.offsetY = ny * maxOffset
      const outwardSpeed = Math.max(0, technology.velocityX * nx + technology.velocityY * ny)
      technology.velocityX -= nx * outwardSpeed
      technology.velocityY -= ny * outwardSpeed
    }
    technology.renderX = anchorX + technology.offsetX
    technology.renderY = anchorY + technology.offsetY
    technology.renderSize = technology.size * perspective
  }
  keepOrbitSpacing(technologies, 12 * pixelScale)
  for (const technology of technologies) {
    if (!technology.sprite) continue
    const size = technology.renderSize
    // Keep the marks upright while their position and scale follow the orbit.
    ctx.drawImage(
      technology.sprite,
      technology.renderX - size / 2,
      technology.renderY - size / 2,
      size,
      size,
    )
  }
}

useAnimationFrame((_, delta) => {
  if (!props.active) return
  const boundedDelta = Math.min(delta, 40)
  elapsed += boundedDelta
  frameDelta += boundedDelta
  if (compact && frameDelta < 32) return
  draw(frameDelta / 1000)
  frameDelta = 0
})

watch(
  () => props.active,
  () => {
    frameDelta = 0
    cacheBounds()
    draw()
  },
)

onMounted(() => {
  if (!canvas.value) return
  hero = canvas.value.closest('section')
  context = canvas.value.getContext('2d', { alpha: true })
  makeSprites()
  loadTechnologySprites()
  resizeObserver = new ResizeObserver(([entry]) => {
    if (!entry || !canvas.value) return
    width = entry.contentRect.width
    height = entry.contentRect.height
    compact = window.matchMedia('(max-width: 680px)').matches
    const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2)
    canvas.value.width = Math.round(width * ratio)
    canvas.value.height = Math.round(height * ratio)
    context?.setTransform(ratio, 0, 0, ratio, 0, 0)
    cacheBounds()
    draw()
  })
  resizeObserver.observe(canvas.value)
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  for (const image of technologyImages) image.onload = null
})
</script>

<template>
  <canvas ref="canvas" class="constellation-field" aria-hidden="true" />
</template>
