import { useState, type CSSProperties } from 'react'
import { projects } from '../data/projects'
import { career, profile, services, studies, trips, ui } from '../data/content'
import { useLang } from '../lang'
import { honk } from '../street/horn'
import { brushes } from '../street/paint'
import { Saloon } from '../street/vehicles'

export function Header() {
  const { t, lang, toggle } = useLang()
  return (
    <header className="top">
      <a className="skip" href="#registre">{t(ui.skip)}</a>
      <a className="name" href="#rue">Joël Kamo</a>
      <nav>
        <a href="#registre">{t(ui.navProjects)}</a>
        <a href="#savoir" className="wide">{t(ui.navSkills)}</a>
        <a href="#parcours" className="wide">{t(ui.navPath)}</a>
        <a href="#contact">{t(ui.navContact)}</a>
      </nav>
      <button type="button" onClick={toggle} aria-label={t(ui.langLabel)} lang={lang === 'fr' ? 'en' : 'fr'}>{lang === 'fr' ? 'EN' : 'FR'}</button>
    </header>
  )
}

export function Register({ onOpen }: { onOpen: (i: number) => void }) {
  const { t } = useLang()
  return (
    <section id="registre" className="register">
      <div className="wrap">
        <h2>{t(ui.registerTitle)}</h2>
        <p className="sub">{t(ui.registerText)}</p>
        <ol>
          {projects.map((p, i) => (
            <li key={p.id}>
              <button type="button" onClick={() => onOpen(i)} style={{ '--bg': p.paint[0], '--ink': p.paint[1] } as CSSProperties}>
                <strong style={{ fontFamily: `'${p.font}'` }}>{p.name}</strong>
                <span className="r-what">{t(p.what)}</span>
                <span className="r-stack">{p.stack.slice(0, 4).join(', ')}</span>
                <span className="r-year">{p.year}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** The sign painter, still at work on the wall. */
function Painter() {
  const b = brushes(0.35, 4)
  return (
    <svg className="painter" viewBox="0 440 300 280" aria-hidden="true">
      {b.L('M176 704L204 470M250 704L222 470M184 640H242M192 580H234M198 526H228', '#8a5a34', 9)}
      {b.Person(120, { shirt: '#f7b500', legs: '#34495e', pose: 'wave', hat: '#b8492b', k: 1.55, y: 706, flip: true })}
      {b.L('M68 512L52 484', '#8a5a34', 7)}{b.L('M52 484L45 470', '#fff3d6', 13)}
      {b.L('M8 462Q36 450 58 466', '#fff3d6', 15)}
      {b.R(196, 676, 40, 30, '#c9ccc8')}{b.R(192, 670, 48, 9, '#b8492b')}
      {b.R(16, 680, 36, 26, '#c9ccc8')}{b.R(12, 674, 44, 9, '#fff3d6')}
    </svg>
  )
}

export function Services() {
  const { t } = useLang()
  return (
    <section id="savoir" className="services">
      <div className="wrap">
        <h2>{t(ui.skillsTitle)}</h2>
        <div className="signs">
          {services.map((s) => (
            <div key={s.font} style={{ color: s.color }}>
              <h3 style={{ fontFamily: `'${s.font}'` }}>{t(s.title)}</h3>
              <p>{s.items.map((x, i) => <span key={x}>{x}{i < s.items.length - 1 && ' · '}</span>)}</p>
            </div>
          ))}
        </div>
        <Painter />
      </div>
    </section>
  )
}

export function Logbook() {
  const { t } = useLang()
  return (
    <section id="parcours" className="logbook">
      <div className="page">
        <h2>{t(ui.pathTitle)}</h2>
        <ol>
          {career.map((c) => (
            <li key={c.place}>
              <p className="when">{c.from}<span>{t(c.to)}</span></p>
              <div><h3>{c.place}</h3><p className="role">{t(c.role)}</p><p>{t(c.text)}</p></div>
            </li>
          ))}
        </ol>
        <dl>
          <div><dt>{t(ui.study)}</dt>{studies.map((s) => <dd key={s.fr}>{t(s)}</dd>)}</div>
          <div><dt>{t(ui.langs)}</dt><dd>{t(ui.langsText)}</dd></div>
        </dl>
        <a className="btn dark" href={profile.cv} download>{t(ui.cv)}</a>
      </div>
    </section>
  )
}

export function Contact() {
  const { t } = useLang()
  const [trip, setTrip] = useState(0)
  const [text, setText] = useState('')
  const message = `${t(ui.msg)} ${t(trips[trip]).toLowerCase()}.${text.trim() ? `\n\n${text.trim()}` : ''}`
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(t(trips[trip]))}&body=${encodeURIComponent(message)}`
  const whatsapp = `https://wa.me/${profile.phoneRaw}?text=${encodeURIComponent(message)}`
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div>
          <h2>{t(ui.contactTitle)}</h2>
          <p className="sub">{t(ui.contactText)}</p>
          <dl className="direct">
            <dt>{t(ui.direct)}</dt>
            <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
            <dd><a href={`tel:+${profile.phoneRaw}`}>{profile.phone}</a></dd>
            <dd className="social"><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href={profile.x}>X</a></dd>
          </dl>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>{t(ui.where)}</legend>
            {trips.map((d, i) => (
              <label key={d.fr}><input type="radio" name="trip" checked={trip === i} onChange={() => setTrip(i)} /><span>{t(d)}</span></label>
            ))}
          </fieldset>
          <label className="field" htmlFor="details">{t(ui.details)}</label>
          <textarea id="details" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder={t(ui.detailsHint)} />
          <p className="send">
            <a className="btn" href={whatsapp} target="_blank" rel="noreferrer" onClick={honk}>{t(ui.byWhatsapp)}</a>
            <a className="btn ghost" href={mail} onClick={honk}>{t(ui.byMail)}</a>
          </p>
        </form>
      </div>
      <footer className="wrap"><p>© 2026 Joël Kamo. {t(ui.foot)}</p><a className="again" href="#rue"><svg viewBox="0 -150 340 156" aria-hidden="true"><Saloon c={(h) => h} color="#f7b500" taxi /></svg>{t(ui.backUp)}</a></footer>
    </section>
  )
}
