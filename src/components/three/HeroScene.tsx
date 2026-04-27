import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

type Panel = {
  file: string
  lang: string
  accent: string
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
  code: string
}

const panels: Panel[] = [
  {
    file: 'PaymentController.php',
    lang: 'php',
    accent: '#a855f7',
    position: [-3.4, 1.5, -0.5],
    rotation: [0.06, 0.38, -0.05],
    scale: 1,
    code: `<span class="t-c">// Multi-gateway payment hub</span>
<span class="t-k">public function</span> <span class="t-f">pay</span>(<span class="t-p">Request $r</span>)
{
  <span class="t-k">return</span> <span class="t-cl">Stripe</span>::<span class="t-f">charge</span>([
    <span class="t-s">'amount'</span> =&gt; <span class="t-v">$r-&gt;amount</span>,
    <span class="t-s">'currency'</span> =&gt; <span class="t-st">'eur'</span>,
  ]);
}`,
  },
  {
    file: 'orders.vue',
    lang: 'vue',
    accent: '#22d3ee',
    position: [3.2, 1.7, -1.4],
    rotation: [0, -0.34, 0.04],
    scale: 0.95,
    code: `<span class="t-tag">&lt;template&gt;</span>
  <span class="t-tag">&lt;div</span> <span class="t-attr">v-for</span>=<span class="t-st">"o in orders"</span><span class="t-tag">&gt;</span>
    {{ o.name }} — {{ o.status }}
  <span class="t-tag">&lt;/div&gt;</span>
<span class="t-tag">&lt;/template&gt;</span>`,
  },
  {
    file: 'realtime.ts',
    lang: 'ts',
    accent: '#fbbf24',
    position: [-2.9, -1.6, 0.4],
    rotation: [-0.05, 0.28, 0.06],
    scale: 0.9,
    code: `<span class="t-c">// Live via Laravel Reverb</span>
<span class="t-cl">Echo</span>.<span class="t-f">private</span>(<span class="t-st">\`orders.\${user.id}\`</span>)
  .<span class="t-f">listen</span>(<span class="t-st">'OrderPaid'</span>, (<span class="t-p">e</span>) =&gt; {
    <span class="t-f">notify</span>(<span class="t-v">e</span>.message)<span class="t-cur">▍</span>
  })`,
  },
  {
    file: 'transactions.sql',
    lang: 'sql',
    accent: '#22d3ee',
    position: [3.4, -1.3, -0.2],
    rotation: [0.04, -0.28, -0.04],
    scale: 0.95,
    code: `<span class="t-k">SELECT</span> u.id, <span class="t-f">COUNT</span>(t.id) <span class="t-k">AS</span> tx
<span class="t-k">FROM</span> users u
<span class="t-k">JOIN</span> transactions t <span class="t-k">ON</span> t.user_id = u.id
<span class="t-k">WHERE</span> t.status = <span class="t-st">'paid'</span>
<span class="t-k">GROUP BY</span> u.id;`,
  },
]

function FloatingPanel({ panel, index }: { panel: Panel; index: number }) {
  const ref = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime()
    const phase = index * 1.7
    ref.current.position.x = panel.position[0] + Math.cos(t * 0.3 + phase) * 0.08
    ref.current.position.y = panel.position[1] + Math.sin(t * 0.4 + phase) * 0.18
    ref.current.position.z = panel.position[2] + Math.sin(t * 0.25 + phase) * 0.12
    ref.current.rotation.y = panel.rotation[1] + Math.sin(t * 0.2 + phase) * 0.06
    ref.current.rotation.z = panel.rotation[2] + Math.sin(t * 0.27 + phase) * 0.025
  })

  return (
    <group ref={ref} position={panel.position} rotation={panel.rotation} scale={panel.scale}>
      <Html
        transform
        distanceFactor={4.5}
        sprite={false}
        zIndexRange={[0, 0]}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        <div
          className="holo-panel"
          style={{
            ['--accent' as never]: panel.accent,
            ['--accent-soft' as never]: `${panel.accent}33`,
            ['--accent-glow' as never]: `${panel.accent}66`,
          }}
        >
          <div className="holo-header">
            <span className="holo-dots">
              <span style={{ background: '#fb7185' }} />
              <span style={{ background: '#fbbf24' }} />
              <span style={{ background: '#34d399' }} />
            </span>
            <span className="holo-file">{panel.file}</span>
            <span className="holo-lang">{panel.lang}</span>
          </div>
          <pre dangerouslySetInnerHTML={{ __html: panel.code }} />
        </div>
      </Html>
    </group>
  )
}

function FloatingTokens() {
  // Small free-floating glyph particles
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.04
  })
  const tokens = ['{}', '<>', '()', '=>', '[]', ';', '$', '/*', '#', '++']
  return (
    <group ref={ref}>
      {tokens.map((t, i) => {
        const angle = (i / tokens.length) * Math.PI * 2
        const radius = 4.8 + (i % 3) * 0.4
        const y = ((i % 5) - 2) * 0.7
        return (
          <Html
            key={i}
            position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}
            center
            distanceFactor={10}
            zIndexRange={[0, 0]}
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            <span className="holo-token">{t}</span>
          </Html>
        )
      })}
    </group>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} intensity={0.8} color="#c084fc" />
          <pointLight position={[-5, -3, 3]} intensity={0.6} color="#22d3ee" />

          {panels.map((p, i) => (
            <FloatingPanel key={p.file} panel={p} index={i} />
          ))}

          <FloatingTokens />

          {/* Data packets drifting in space */}
          <Sparkles count={45} scale={[12, 6, 4]} size={2.5} speed={0.4} color="#c084fc" opacity={0.7} />
          <Sparkles count={30} scale={[10, 5, 3]} size={1.8} speed={0.3} color="#67e8f9" opacity={0.6} />
          <Sparkles count={15} scale={[8, 4, 3]} size={1.5} speed={0.25} color="#fbbf24" opacity={0.5} />

          <Stars
            radius={60}
            depth={30}
            count={800}
            factor={2}
            saturation={0}
            fade
            speed={0.4}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
