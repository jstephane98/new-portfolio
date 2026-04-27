import { motion } from 'framer-motion'
import type { SkillGroup } from '../../data/skills'
import { useLanguage } from '../../i18n/context'
import { cn } from '../../lib/cn'

const accentClasses = {
  violet: { dot: 'bg-brand-violet', text: 'text-brand-violet-glow' },
  cyan: { dot: 'bg-brand-cyan', text: 'text-brand-cyan-glow' },
  amber: { dot: 'bg-brand-amber', text: 'text-brand-amber' },
} as const

export default function SkillCluster({ group, index }: { group: SkillGroup; index: number }) {
  const accent = accentClasses[group.accent]
  const { t } = useLanguage()
  const title = t.skills.groups[group.key]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="rounded-xl glass p-5"
    >
      <h4 className={cn('text-sm font-semibold mb-3 flex items-center gap-2', accent.text)}>
        <span className={cn('w-2 h-2 rounded-full', accent.dot)} />
        {title}
      </h4>
      <div className="flex flex-wrap gap-1.5">
        {group.skills.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
