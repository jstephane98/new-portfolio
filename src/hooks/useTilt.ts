import { useRef, useState, useCallback } from 'react'

type TiltState = { rx: number; ry: number; mx: number; my: number; active: boolean }

export function useTilt(intensity = 12) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState<TiltState>({
    rx: 0,
    ry: 0,
    mx: 50,
    my: 50,
    active: false,
  })

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const px = x / rect.width
      const py = y / rect.height
      const rx = (0.5 - py) * intensity
      const ry = (px - 0.5) * intensity
      setTilt({ rx, ry, mx: px * 100, my: py * 100, active: true })
    },
    [intensity],
  )

  const onMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false })
  }, [])

  return { ref, tilt, onMouseMove, onMouseLeave }
}
