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
  Check,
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
import { cn } from '../../lib/cn'

const accentMap = {
  violet: { dot: 'bg-brand-violet shadow-glow-violet', text: 'text-brand-violet-glow', border: 'border-brand-violet/30' },
  cyan: { dot: 'bg-brand-cyan shadow-glow-cyan', text: 'text-brand-cyan-glow', border: 'border-brand-cyan/30' },
  amber: { dot: 'bg-brand-amber', text: 'text-brand-amber', border: 'border-brand-amber/30' },
} as const

export default function Resume() {
  const { lang, t } = useLanguage()
  const handlePrint = () => window.print()

  return (
    <section id="cv" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle
          eyebrow={t.resume.eyebrow}
          title={t.resume.title}
          description={t.resume.description}
        />

        {/* Action bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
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
          <button onClick={handlePrint} className="btn-ghost no-print">
            <Printer className="w-4 h-4" />
            {t.resume.ctaPrint}
          </button>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-10 print-area">
          <ProfileCard />

          {/* Experience */}
          <Block icon={Briefcase} title={t.resume.blocks.experience} eyebrow="01">
            <div className="relative space-y-8 pl-6 md:pl-8">
              <div className="absolute left-2 md:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-brand-violet/40 via-brand-cyan/30 to-brand-amber/30" />
              {career.map((entry, i) => {
                const accent = accentMap[entry.accent]
                return (
                  <motion.article
                    key={entry.company + i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="relative"
                  >
                    <div className="absolute -left-[18px] md:-left-[22px] top-2 z-10">
                      <div className={cn('w-3.5 h-3.5 rounded-full ring-4 ring-bg-base', accent.dot)} />
                      {entry.current && (
                        <div className={cn('absolute inset-0 w-3.5 h-3.5 rounded-full animate-ping', accent.dot)} />
                      )}
                    </div>
                    <div className="rounded-2xl glass p-5 md:p-6">
                      <div className="flex flex-wrap items-baseline gap-3 mb-2">
                        <h4 className="text-lg md:text-xl font-bold text-ink">{entry.role[lang]}</h4>
                        {entry.current && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand-violet/20 border border-brand-violet/40 text-brand-violet-glow">
                            {t.resume.currentBadge}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
                        <span className={cn('font-semibold', accent.text)}>{entry.company}</span>
                        {entry.location && (
                          <>
                            <span className="text-ink-fade">·</span>
                            <span className="text-ink-muted">{entry.location}</span>
                          </>
                        )}
                        <span className="text-ink-fade">·</span>
                        <span className="text-ink-muted">{t.types[entry.type]}</span>
                        <span className="ml-auto font-mono text-xs text-ink-dim">
                          {entry.period[lang]}
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-ink-muted">
                        {entry.bullets[lang].map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className={cn('mt-1.5 w-1 h-1 rounded-full shrink-0', accent.dot)} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5">
                        {entry.tech.map((tech) => (
                          <span key={tech} className="chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </Block>

          {/* Education */}
          <Block icon={GraduationCap} title={t.resume.blocks.education} eyebrow="02">
            <div className="grid md:grid-cols-2 gap-4">
              {education.map((e, i) => {
                const accent = accentMap[e.accent]
                return (
                  <motion.article
                    key={e.school + i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className={cn('rounded-2xl glass p-5 md:p-6', accent.border)}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className={cn(
                          'grid place-items-center w-9 h-9 rounded-lg shrink-0',
                          accent.dot,
                          'bg-opacity-20',
                        )}
                      >
                        <GraduationCap className="w-4 h-4 text-bg-base" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-ink leading-tight">{e.degree[lang]}</h4>
                        {e.field && (
                          <span className={cn('text-xs font-mono', accent.text)}>{e.field[lang]}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-sm text-ink-muted">{e.school}</div>
                    <div className="flex items-center justify-between mt-2 text-xs text-ink-dim font-mono">
                      <span>{e.location}</span>
                      <span>{e.period[lang]}</span>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </Block>

          {/* Skills */}
          <Block icon={Wrench} title={t.resume.blocks.skills} eyebrow="03">
            <div className="grid sm:grid-cols-2 gap-4">
              {skillGroups.map((g, i) => (
                <SkillCluster key={g.key} group={g} index={i} />
              ))}
            </div>
          </Block>

          {/* Credentials */}
          <Block icon={Award} title={t.resume.blocks.credentials} eyebrow="04">
            <ul className="grid md:grid-cols-2 gap-3">
              {credentials.map((c, i) => (
                <motion.li
                  key={c.en}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-start gap-3 p-4 rounded-xl glass"
                >
                  <span className="mt-0.5 grid place-items-center w-5 h-5 rounded-full bg-brand-violet/20 border border-brand-violet/40 shrink-0">
                    <Check className="w-3 h-3 text-brand-violet-glow" />
                  </span>
                  <span className="text-sm text-ink-muted">{c[lang]}</span>
                </motion.li>
              ))}
            </ul>
          </Block>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl glass p-6 md:p-8 text-center no-print"
          >
            <p className="text-ink-muted mb-4">{t.resume.bottomTitle}</p>
            <a
              href={profile.resumeDownloadUrl[lang]}
              download={profile.resumeFileName[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Download className="w-4 h-4" />
              {t.resume.bottomDownload} {profile.resumeFileName[lang]}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ProfileCard() {
  const { lang, t } = useLanguage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl glass p-6 md:p-8 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-violet/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-cyan/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-brand-violet-glow mb-1">
              {t.resume.profile}
            </div>
            <h3 className="text-2xl md:text-3xl font-bold leading-tight">{profile.fullName}</h3>
            <div className="text-ink-muted">{t.hero.role}</div>
          </div>
          <p className="text-sm md:text-base text-ink-muted leading-relaxed">
            {profile.cvSummary[lang]}
          </p>
        </div>

        <div className="space-y-2 text-sm">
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
      <Icon className="w-4 h-4 mt-0.5 text-brand-violet-glow shrink-0" />
      <span className="text-ink-muted group-hover:text-ink transition-colors text-xs md:text-sm">
        {label}
      </span>
    </div>
  )
  return href ? <a href={href}>{inner}</a> : inner
}

function Block({
  icon: Icon,
  title,
  eyebrow,
  children,
}: {
  icon: typeof Briefcase
  title: string
  eyebrow: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-violet/20 to-brand-cyan/20 border border-brand-violet/30">
          <Icon className="w-5 h-5 text-brand-violet-glow" />
        </div>
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-fade">
            {eyebrow}
          </div>
          <h3 className="text-xl md:text-2xl font-bold">{title}</h3>
        </div>
      </div>
      {children}
    </section>
  )
}
