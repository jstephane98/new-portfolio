import { motion } from 'framer-motion'
import type { Project } from '../../data/projects'
import { useLanguage } from '../../i18n/context'
import { cn } from '../../lib/cn'

type Props = {
  project: Project
  index: number
  featured?: boolean
}

export default function ProjectCard({ project, index, featured = false }: Props) {
  const { lang, t } = useLanguage()

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'panel panel-hover h-full p-6',
        featured ? 'md:col-span-6 md:p-8' : 'md:col-span-3',
      )}
    >
      <div className={cn(featured && 'md:grid md:grid-cols-5 md:gap-8')}>
        <div className={cn(featured && 'md:col-span-3')}>
          <div className="flex items-center gap-2 text-xs font-mono text-ink-dim">
            <span>{project.category[lang]}</span>
            <span className="text-ink-fade">/</span>
            <span>{project.year}</span>
            <span className="text-ink-fade">/</span>
            <span className="text-accent">{t.projects.status[project.status]}</span>
          </div>

          <h3
            className={cn(
              'mt-3 font-semibold tracking-tight text-ink leading-tight',
              featured ? 'text-2xl md:text-3xl' : 'text-xl',
            )}
          >
            {project.title[lang]}
          </h3>

          <p className="mt-3 text-sm text-ink-muted leading-relaxed">
            {project.description[lang]}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {featured && (
          <ul className="mt-6 md:mt-0 md:col-span-2 space-y-2.5 md:border-l md:border-white/[0.07] md:pl-8">
            {project.highlights[lang].slice(0, 4).map((h) => (
              <li key={h} className="text-sm text-ink-muted leading-relaxed">
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  )
}
