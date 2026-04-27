import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import { useTilt } from '../../hooks/useTilt'
import { useIsMobile } from '../../hooks/useIsMobile'
import { cn } from '../../lib/cn'

const accentMap = {
  violet: {
    glow: 'rgba(168, 85, 247, 0.5)',
    text: 'text-brand-violet-glow',
    border: 'border-brand-violet/30',
    chip: 'bg-brand-violet/10 border-brand-violet/30 text-brand-violet-glow',
  },
  cyan: {
    glow: 'rgba(34, 211, 238, 0.5)',
    text: 'text-brand-cyan-glow',
    border: 'border-brand-cyan/30',
    chip: 'bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan-glow',
  },
  amber: {
    glow: 'rgba(251, 191, 36, 0.5)',
    text: 'text-brand-amber',
    border: 'border-brand-amber/30',
    chip: 'bg-brand-amber/10 border-brand-amber/30 text-brand-amber',
  },
} as const

const statusLabels = {
  shipped: 'Livré',
  'in-progress': 'En cours',
  maintained: 'Maintenu',
} as const

type Props = {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: Props) {
  const isMobile = useIsMobile()
  const { ref, tilt, onMouseMove, onMouseLeave } = useTilt(isMobile ? 0 : 10)
  const accent = accentMap[project.accent]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.4) }}
      className="perspective"
    >
      <div
        ref={ref}
        onMouseMove={isMobile ? undefined : onMouseMove}
        onMouseLeave={isMobile ? undefined : onMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.02 : 1})`,
          transition: tilt.active ? 'transform 0.05s ease-out' : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={cn(
          'preserve-3d relative group h-full',
          'rounded-2xl p-6 md:p-7',
          'glass glass-hover',
          accent.border,
        )}
      >
        {/* Glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at ${tilt.mx}% ${tilt.my}%, ${accent.glow}, transparent 40%)`,
            mixBlendMode: 'screen',
          }}
        />

        {/* Header */}
        <div className="relative flex items-start justify-between mb-4 gap-3">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-ink-fade">{project.id}</span>
              <span className={cn('text-xs font-mono uppercase tracking-wider', accent.text)}>
                {project.category}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold leading-tight group-hover:text-white transition-colors">
              {project.title}
            </h3>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="font-mono text-xs text-ink-dim">{project.year}</span>
            <span className={cn('chip', accent.chip)}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {statusLabels[project.status]}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="relative text-ink-muted text-sm md:text-base mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="relative space-y-2 mb-5">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-ink-muted">
              <ArrowUpRight className={cn('w-4 h-4 shrink-0 mt-0.5', accent.text)} />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech */}
        <div className="relative flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
