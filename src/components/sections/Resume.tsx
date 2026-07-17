import { motion } from 'framer-motion'
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Briefcase,
  GraduationCap,
  Wrench,
  Award,
  Printer,
} from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import SkillCluster from '../ui/SkillCluster'
import { profile } from '../../data/profile'
import { career } from '../../data/career'
import { education } from '../../data/education'
import { skillGroups } from '../../data/skills'
import { credentials } from '../../data/credentials'
import { useLanguage } from '../../i18n/context'

export default function Resume() {
  const { lang, t } = useLanguage()
  const handlePrint = () => window.print()

  return (
    <section id="cv" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.resume.title} description={t.resume.description} />

        <div className="flex flex-wrap items-center gap-3 mb-12 no-print">
          <a
            href={profile.resumeDownloadUrl[lang]}
            download={profile.resumeFileName[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Download className="w-4 h-4" />
            {t.resume.ctaDownload}
          </a>
          <a
            href={profile.resumeUrl[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <ExternalLink className="w-4 h-4" />
            {t.resume.ctaView}
          </a>
          <button onClick={handlePrint} className="btn-ghost">
            <Printer className="w-4 h-4" />
            {t.resume.ctaPrint}
          </button>
        </div>

        <div className="space-y-12">
          <ProfileCard />

          <Block icon={Briefcase} title={t.resume.blocks.experience}>
            <div className="relative space-y-6 pl-6 md:pl-8">
              <div className="absolute left-[3px] md:left-[7px] top-2 bottom-2 w-px bg-white/[0.09]" />
              {career.map((entry, i) => (
                <motion.article
                  key={entry.company + i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div
                    className={`absolute -left-6 md:-left-8 top-2.5 w-[7px] h-[7px] rounded-full ring-4 ring-bg-base ${
                      entry.current ? 'bg-accent' : 'bg-ink-fade'
                    }`}
                  />
                  <div className="panel p-5 md:p-6">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="text-lg font-semibold text-ink">{entry.role[lang]}</h4>
                      {entry.current && (
                        <span className="text-[11px] font-mono text-accent">
                          {t.resume.currentBadge}
                        </span>
                      )}
                      <span className="ml-auto font-mono text-xs text-ink-dim">
                        {entry.period[lang]}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm text-ink-muted">
                      {entry.company}
                      {entry.location ? `, ${entry.location}` : ''} ({t.types[entry.type]})
                    </div>
                    <ul className="mt-4 space-y-1.5 text-sm text-ink-muted">
                      {entry.bullets[lang].map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="font-mono text-xs text-ink-fade shrink-0 mt-0.5">{'//'}</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {entry.tech.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </Block>

          {/* 3 entries, 3 cells. */}
          <Block icon={GraduationCap} title={t.resume.blocks.education}>
            <div className="grid md:grid-cols-3 gap-4">
              {education.map((e, i) => (
                <motion.article
                  key={e.school + i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="panel p-5"
                >
                  <h4 className="font-semibold text-ink leading-tight">{e.degree[lang]}</h4>
                  {e.field && <div className="mt-1 text-xs font-mono text-accent">{e.field[lang]}</div>}
                  <div className="mt-3 text-sm text-ink-muted">{e.school}</div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs font-mono text-ink-dim">
                    <span>{e.location}</span>
                    <span>{e.period[lang]}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </Block>

          <Block icon={Wrench} title={t.resume.blocks.skills}>
            <div className="grid sm:grid-cols-2 gap-4">
              {skillGroups.map((g, i) => (
                <SkillCluster key={g.key} group={g} index={i} />
              ))}
            </div>
          </Block>

          {/* Plain rows, no card per item: spacing groups them well enough. */}
          <Block icon={Award} title={t.resume.blocks.credentials}>
            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-1">
              {credentials.map((c, i) => (
                <motion.li
                  key={c.en}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.25) }}
                  className="flex gap-3 py-2 text-sm text-ink-muted"
                >
                  <span className="font-mono text-xs text-accent shrink-0 mt-0.5">{'//'}</span>
                  <span>{c[lang]}</span>
                </motion.li>
              ))}
            </ul>
          </Block>
        </div>
      </div>
    </section>
  )
}

function ProfileCard() {
  const { lang, t } = useLanguage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="panel p-6 md:p-8"
    >
      <div className="grid md:grid-cols-3 gap-6 md:gap-10">
        <div className="md:col-span-2">
          <h3 className="text-2xl font-semibold tracking-tight text-ink">{profile.fullName}</h3>
          <div className="mt-1 text-accent text-sm">{t.role}</div>
          <p className="mt-4 text-sm text-ink-muted leading-relaxed">{profile.cvSummary[lang]}</p>
        </div>

        <div className="space-y-2.5">
          <ContactRow icon={Mail} label={profile.email} href={`mailto:${profile.email}`} />
          <ContactRow
            icon={Phone}
            label={profile.phone}
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
          />
          <ContactRow icon={MapPin} label={profile.location[lang]} />
        </div>
      </div>
    </motion.div>
  )
}

function ContactRow({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof Mail
  label: string
  href?: string
}) {
  const inner = (
    <div className="flex items-start gap-2.5 group">
      <Icon className="w-4 h-4 mt-0.5 text-ink-dim shrink-0" />
      <span className="text-xs md:text-sm text-ink-muted group-hover:text-ink transition-colors break-all">
        {label}
      </span>
    </div>
  )
  return href ? <a href={href}>{inner}</a> : inner
}

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Briefcase
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <Icon className="w-4 h-4 text-accent shrink-0" />
        <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
      </div>
      {children}
    </section>
  )
}
