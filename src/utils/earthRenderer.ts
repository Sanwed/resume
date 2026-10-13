import { geoOrthographic, geoPath } from 'd3-geo'
import type { MultiPolygon } from 'geojson'

export type EarthLand = MultiPolygon

// Keep coastlines as vector geometry all the way to the browser. SVG scales to
// the screen's pixel density without enlarging a fixed-resolution bitmap.
export function createEarthRenderer(element: SVGPathElement, land: EarthLand) {
  const projection = geoOrthographic()
    .translate([500, 500])
    .scale(460)
    .clipAngle(90)
    .angle(-12)
    .precision(0.1)
  const path = geoPath(projection)
  const angles: [number, number] = [0, -18]

  function draw(rotation: number) {
    angles[0] = (-rotation * 180) / Math.PI
    projection.rotate(angles)
    element.setAttribute('d', path(land) ?? '')
  }

  return { draw }
}
