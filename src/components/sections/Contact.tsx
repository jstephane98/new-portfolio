import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Send,
  Clock,
} from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import XIcon from '../ui/icons/XIcon'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/context'

export default function Contact() {
  const { lang, t } = useLanguage()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `${t.contact.mailSubjectPrefix} — ${name || '—'}`,
    )
    const body = encodeURIComponent(
      `${t.contact.mailBodyName}: ${name}\n${t.contact.mailBodyEmail}: ${email}\n\n${t.contact.mailBodyMessage}:\n${message}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid lg:grid-cols-5 gap-6 mt-12 max-w-5xl mx-auto">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 rounded-2xl glass p-6 md:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label={t.contact.name}
                id="name"
                value={name}
                onChange={setName}
                placeholder={t.contact.namePlaceholder}
                required
              />
              <Field
                label={t.contact.email}
                id="email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder={t.contact.emailPlaceholder}
                required
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
              >
                {t.contact.message}
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                required
                placeholder={t.contact.messagePlaceholder}
                className="w-full px-4 py-3 rounded-xl bg-bg-base/60 border border-white/10
                  text-ink placeholder:text-ink-fade
                  focus:outline-none focus:border-brand-violet/60 focus:ring-2 focus:ring-brand-violet/20
                  transition-colors resize-none font-sans"
              />
            </div>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              <Send className="w-4 h-4" />
              {t.contact.send}
            </button>
            <div className="flex items-center gap-2 pt-3 border-t border-white/5 text-xs text-ink-dim">
              <Clock className="w-3.5 h-3.5" />
              <span>{t.contact.responsePromise}</span>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-3"
          >
            <ContactItem
              icon={Mail}
              label={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactItem
              icon={Phone}
              label={profile.phone}
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
            />
            <ContactItem icon={MapPin} label={profile.location[lang]} />

            <div className="rounded-2xl glass p-5 mt-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
                {t.contact.onlinePresence}
              </h4>
              <div className="space-y-2">
                <SocialRow icon={Github} label="github.com/jstephane98" href={profile.social.github} />
                <SocialRow icon={Linkedin} label="linkedin.com/in/joel-kamo" href={profile.social.linkedin} />
                <SocialRow icon={XIcon} label="x.com/StphaneJoel2" href={profile.social.x} />
              </div>
            </div>

            <div className="rounded-2xl glass p-5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan" />
                  <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-brand-cyan animate-ping" />
                </div>
                <span className="text-sm text-ink">{t.contact.available}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  label: string
  id: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-xl bg-bg-base/60 border border-white/10
          text-ink placeholder:text-ink-fade
          focus:outline-none focus:border-brand-violet/60 focus:ring-2 focus:ring-brand-violet/20
          transition-colors font-sans"
      />
    </div>
  )
}

function ContactItem({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof Mail
  label: string
  href?: string
}) {
  const inner = (
    <div className="flex items-center gap-3 rounded-2xl glass p-4 group">
      <div className="grid place-items-center w-9 h-9 rounded-lg bg-brand-violet/10
        border border-brand-violet/20 text-brand-violet-glow group-hover:bg-brand-violet/20 transition-colors">
        <Icon className="w-4 h-4" />
      </div>
      <span className="text-ink group-hover:text-white transition-colors text-sm md:text-base">
        {label}
      </span>
    </div>
  )
  return href ? <a href={href}>{inner}</a> : inner
}

function SocialRow({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof Github
  label: string
  href: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
    >
      <Icon className="w-4 h-4 text-ink-muted group-hover:text-brand-violet-glow transition-colors" />
      <span className="text-sm text-ink-muted group-hover:text-ink transition-colors">{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 text-ink-fade group-hover:text-brand-violet-glow ml-auto transition-colors" />
    </a>
  )
}
