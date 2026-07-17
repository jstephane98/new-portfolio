import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from 'lucide-react'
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
    const subject = encodeURIComponent(`${t.contact.mailSubjectPrefix}: ${name}`)
    const body = encodeURIComponent(
      `${t.contact.mailBodyName}: ${name}\n${t.contact.mailBodyEmail}: ${email}\n\n${t.contact.mailBodyMessage}:\n${message}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.contact.title} description={t.contact.description} />

        <div className="grid lg:grid-cols-5 gap-6">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 panel p-6 md:p-8 space-y-4"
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
              <label htmlFor="message" className="field-label">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                required
                placeholder={t.contact.messagePlaceholder}
                className="field resize-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button type="submit" className="btn-primary">
                {t.contact.send}
              </button>
              <span className="text-xs text-ink-dim">{t.contact.responsePromise}</span>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 space-y-3"
          >
            <ContactItem icon={Mail} label={profile.email} href={`mailto:${profile.email}`} />
            <ContactItem
              icon={Phone}
              label={profile.phone}
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
            />
            <ContactItem icon={MapPin} label={profile.location[lang]} />

            <div className="panel p-5">
              <h3 className="text-sm font-medium text-ink mb-3">{t.contact.onlinePresence}</h3>
              <div className="space-y-1">
                <SocialRow icon={Github} label="github.com/jstephane98" href={profile.social.github} />
                <SocialRow
                  icon={Linkedin}
                  label="linkedin.com/in/joel-kamo"
                  href={profile.social.linkedin}
                />
                <SocialRow icon={XIcon} label="x.com/StphaneJoel2" href={profile.social.x} />
              </div>
            </div>

            {/* The one dot on the page: real availability state, not decoration. */}
            <div className="panel p-5 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
              <span className="text-sm text-ink">{t.contact.available}</span>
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
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="field"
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
  const content = (
    <>
      <Icon className="w-4 h-4 text-accent shrink-0" />
      <span className="text-sm text-ink-muted group-hover:text-ink transition-colors break-all">
        {label}
      </span>
    </>
  )
  return href ? (
    <a href={href} className="flex items-center gap-3 panel panel-hover p-4 group">
      {content}
    </a>
  ) : (
    <div className="flex items-center gap-3 panel p-4 group">{content}</div>
  )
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
      className="group flex items-center gap-3 px-2 py-2 -mx-2 rounded-lg hover:bg-white/[0.04] transition-colors"
    >
      <Icon className="w-4 h-4 text-ink-dim group-hover:text-accent transition-colors shrink-0" />
      <span className="text-sm text-ink-muted group-hover:text-ink transition-colors">{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 text-ink-fade group-hover:text-accent ml-auto transition-colors shrink-0" />
    </a>
  )
}
