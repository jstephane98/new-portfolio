import { motion } from 'framer-motion'
import type { SkillGroup } from '../../data/skills'
import { useLanguage } from '../../i18n/context'

export default function SkillCluster({ group, index }: { group: SkillGroup; index: number }) {
  const { t } = useLanguage()
  const title = t.skills.groups[group.key]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
      className="panel p-5"
    >
      <h4 className="text-sm font-medium text-ink mb-3">{title}</h4>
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
