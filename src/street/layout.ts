import { projects } from '../data/projects'
import { shops } from './shops'

/** `lift` raises the street so that the wheels always clear the bar at the bottom. */
export type View = { vw: number; vh: number; compact: boolean; s: number; viewW: number; lift: number }

export function measure(vw: number, vh: number): View {
  const compact = vw < 820 || vw / vh < 1.1
  const s = compact ? Math.min(vw / 660, (vh - 320) / 660) : vh / 900
  const k = Math.max(s, 0.3)
  return { vw, vh, compact, s: k, viewW: vw / k, lift: Math.max(0, 57 - 54 * k) }
}

export type Plan = ReturnType<typeof plan>

/** Where everything stands along the street, in world units. */
export function plan(v: View) {
  const heroW = v.compact ? Math.max(900, v.viewW) : Math.max(1440, v.viewW * 0.86)
  const gap = v.compact ? 150 : 250
  let x = heroW
  const stops = projects.map((p) => {
    const w = shops[p.id].w
    const at = { id: p.id, x, w, center: x + w / 2 }
    x += w + gap
    return at
  })
  const endX = x
  const width = Math.max(endX + (v.compact ? 660 : 1000), stops[stops.length - 1].center + v.viewW)
  const maxCam = width - v.viewW
  const focus = v.compact ? 0.5 : 0.655
  const cams = [0, ...stops.map((s) => Math.min(maxCam, Math.max(0, s.center - v.viewW * focus))), maxCam]
  // Speed bumps (+) and potholes (-), in the gaps between shops
  const bumps = stops.map((s, i) => ({ x: s.x - gap / 2, h: i % 3 === 2 ? -9 : 15, r: i % 3 === 2 ? 34 : 30 }))
  return { heroW, gap, stops, endX, width, maxCam, cams, bumps }
}
