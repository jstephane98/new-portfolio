import SectionTitle from '../ui/SectionTitle'
import ProjectCard from '../ui/ProjectCard'
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle
          eyebrow="Projets"
          title="Plateformes & systèmes que j'ai construits"
          description="Une sélection de projets fullstack — du SaaS de réservation aux marketplaces, en passant par les systèmes de paiements multi-aggrégateurs et les notifications temps réel."
        />

        <div className="grid md:grid-cols-2 gap-5 md:gap-6 mt-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
