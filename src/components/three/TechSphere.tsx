import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { techOrbit } from '../../data/skills'

const ACCENT = '#e05d30'

function fibonacciSphere(samples: number, radius: number) {
  const points: THREE.Vector3[] = []
  const phi = Math.PI * (Math.sqrt(5) - 1)
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = phi * i
    points.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius))
  }
  return points
}

function CoreWireframe() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime()
    ref.current.rotation.y = t * 0.2
    ref.current.rotation.x = t * 0.1
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.4, 1]} />
      <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.28} />
    </mesh>
  )
}

function TechBadges() {
  const groupRef = useRef<THREE.Group>(null)
  const positions = useMemo(() => fibonacciSphere(techOrbit.length, 2.5), [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.12
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.1
  })

  return (
    <group ref={groupRef}>
      {techOrbit.map((tech, i) => {
        const pos = positions[i]
        return (
          <group key={tech.label} position={[pos.x, pos.y, pos.z]}>
            <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
              {/* No distanceFactor: labels stay one legible size instead of scaling
                  2.4x between the near and far side of the sphere. */}
              <Html center style={{ pointerEvents: 'none', userSelect: 'none' }}>
                <div
                  className="px-2 py-0.5 rounded text-[11px] font-mono whitespace-nowrap
                    bg-bg-surface border border-white/[0.07] text-ink-muted"
                >
                  {tech.label}
                </div>
              </Html>
            </Float>
          </group>
        )
      })}
    </group>
  )
}

export default function TechSphere() {
  return (
    <div className="relative w-full aspect-square max-w-[420px] mx-auto overflow-hidden">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <CoreWireframe />
          <TechBadges />
        </Suspense>
      </Canvas>
    </div>
  )
}
