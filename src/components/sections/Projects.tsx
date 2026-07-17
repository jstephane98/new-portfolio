import SectionTitle from '../ui/SectionTitle'
import ProjectCard from '../ui/ProjectCard'
import { projects } from '../../data/projects'
import { useLanguage } from '../../i18n/context'

// Grid rhythm rule: the two lead projects run full-width and expose their highlights,
// the remaining six run compact at half-width. 8 items, 8 cells, no filler.
const FEATURED_COUNT = 2

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.projects.title} description={t.projects.description} />

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} featured={i < FEATURED_COUNT} />
          ))}
        </div>
      </div>
    </section>
  )
}
