import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const ACCENT = '#e05d30'

// A node lattice: points on a sphere, edges drawn between near neighbours. Abstract on
// purpose. It claims to be neither a face nor a product, which is why it can carry the
// hero honestly. Geometry is built once and drawn as two buffers (points + lineSegments),
// so the whole thing costs 2 draw calls rather than one mesh per node.
function Lattice() {
  const group = useRef<THREE.Group>(null)

  const { pointPositions, linePositions } = useMemo(() => {
    const COUNT = 88
    const RADIUS = 2.3
    const LINK_DISTANCE = 0.92

    const pts: THREE.Vector3[] = []
    const golden = Math.PI * (Math.sqrt(5) - 1)
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2
      const ring = Math.sqrt(1 - y * y)
      const theta = golden * i
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * ring * RADIUS,
          y * RADIUS,
          Math.sin(theta) * ring * RADIUS,
        ),
      )
    }

    const edges: number[] = []
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        if (pts[i].distanceTo(pts[j]) < LINK_DISTANCE) {
          edges.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
        }
      }
    }

    return {
      pointPositions: new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])),
      linePositions: new Float32Array(edges),
    }
  }, [])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    group.current.rotation.y = t * 0.08
    group.current.rotation.x = Math.sin(t * 0.16) * 0.14
  })

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={ACCENT} transparent opacity={0.3} />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pointPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={ACCENT} size={0.05} sizeAttenuation transparent opacity={0.85} />
      </points>
    </group>
  )
}

export default function HeroVisual() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
    >
      <Lattice />
    </Canvas>
  )
}
