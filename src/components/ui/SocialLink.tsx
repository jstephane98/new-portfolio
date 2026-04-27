import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

type Props = {
  icon: LucideIcon
  href: string
  label: string
  external?: boolean
}

export default function SocialLink({ icon: Icon, href, label, external = true }: Props) {
  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      whileHover={{ y: -3 }}
      aria-label={label}
      className="group relative w-11 h-11 rounded-full grid place-items-center
        bg-white/5 border border-white/10
        hover:bg-brand-violet/15 hover:border-brand-violet/50
        text-ink-muted hover:text-white transition-colors"
    >
      <Icon className="w-5 h-5" />
      <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100
        transition-opacity duration-500 shadow-glow-violet pointer-events-none" />
    </motion.a>
  )
}
