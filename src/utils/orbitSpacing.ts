interface OrbitBody {
  renderX: number
  renderY: number
  renderSize: number
  offsetX: number
  offsetY: number
  velocityX: number
  velocityY: number
}

// Keep a gap between the solid logo discs, including during cursor repulsion.
export function keepOrbitSpacing(bodies: readonly OrbitBody[], padding: number) {
  for (let pass = 0; pass < 6; pass++) {
    for (let index = 0; index < bodies.length; index++) {
      const first = bodies[index]!
      for (let other = index + 1; other < bodies.length; other++) {
        const second = bodies[other]!
        const dx = second.renderX - first.renderX
        const dy = second.renderY - first.renderY
        const distance = Math.hypot(dx, dy)
        const clearance = (first.renderSize + second.renderSize) * 0.34 + padding
        if (distance >= clearance) continue

        const nx = distance > 0.001 ? dx / distance : 1
        const ny = distance > 0.001 ? dy / distance : 0
        const correction = (clearance - distance) / 2
        first.renderX -= nx * correction
        first.renderY -= ny * correction
        first.offsetX -= nx * correction
        first.offsetY -= ny * correction
        second.renderX += nx * correction
        second.renderY += ny * correction
        second.offsetX += nx * correction
        second.offsetY += ny * correction

        const approach =
          (second.velocityX - first.velocityX) * nx + (second.velocityY - first.velocityY) * ny
        if (approach < 0) {
          first.velocityX += (nx * approach) / 2
          first.velocityY += (ny * approach) / 2
          second.velocityX -= (nx * approach) / 2
          second.velocityY -= (ny * approach) / 2
        }
      }
    }
  }
}
