import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

type Props = {
  title: string
  description?: string
}

// No eyebrow by design. Five sections share a budget of two eyebrows and the hero
// role line already spends one, so headlines carry their own sections. Headline and
// body stack vertically rather than splitting left/right.
export default function SectionTitle({ title, description }: Props) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <div ref={ref} className="max-w-[65ch] mb-12">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="text-3xl md:text-4xl font-semibold tracking-tight text-ink"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-ink-muted leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
