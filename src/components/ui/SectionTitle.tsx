import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

type Props = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
}: Props) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div ref={ref} className={`max-w-2xl ${alignment} mb-12`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full
          bg-brand-violet/10 border border-brand-violet/30 mb-4"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-brand-violet animate-pulse" />
        <span className="text-xs font-mono uppercase tracking-widest text-brand-violet-glow">
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold tracking-tight"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-ink-muted text-base md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
