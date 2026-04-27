import { Github, Linkedin, Mail } from 'lucide-react'
import XIcon from './ui/icons/XIcon'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/context'

export default function Footer() {
  const year = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="relative border-t border-white/5 bg-bg-base/60 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="font-mono text-sm text-ink">
            <span className="text-brand-violet-glow">©</span> {year} {profile.name}
          </div>
          <div className="text-xs text-ink-dim mt-1">{t.footer.built}</div>
        </div>

        <div className="flex items-center gap-3">
          <FooterLink href={profile.social.github} label="GitHub" Icon={Github} />
          <FooterLink href={profile.social.linkedin} label="LinkedIn" Icon={Linkedin} />
          <FooterLink href={profile.social.x} label="X" Icon={XIcon} />
          <FooterLink
            href={`mailto:${profile.email}`}
            label="Email"
            Icon={Mail}
            external={false}
          />
        </div>
      </div>
    </footer>
  )
}

function FooterLink({
  href,
  label,
  Icon,
  external = true,
}: {
  href: string
  label: string
  Icon: typeof Github
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={label}
      className="grid place-items-center w-9 h-9 rounded-lg
        bg-white/5 border border-white/10 text-ink-muted
        hover:bg-brand-violet/10 hover:border-brand-violet/40 hover:text-brand-violet-glow
        transition-colors"
    >
      <Icon className="w-4 h-4" />
    </a>
  )
}
