import { useEffect, useRef, type CSSProperties } from 'react'
import { projects } from '../data/projects'
import { ui } from '../data/content'
import { useLang } from '../lang'

export function Shop({ index, onClose, onNext }: { index: number | null; onClose: () => void; onNext: (i: number) => void }) {
  const { t } = useLang()
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.classList.toggle('locked', open)
  }, [open])
  useEffect(() => { ref.current?.scrollTo(0, 0) }, [index])

  const p = projects[index ?? 0]
  const next = ((index ?? 0) + 1) % projects.length
  const tall = p.shots?.every((s) => s.h > s.w)
  return (
    <dialog ref={ref} className="shop" aria-labelledby="shop-name" onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      style={{ '--bg': p.paint[0], '--ink': p.paint[1], '--hot': p.paint[2] } as CSSProperties}>
      {open && (
        <div className="shop-in" key={p.id}>
          <header>
            <p className="kind">{t(p.kind)}<span>{p.year}</span></p>
            <button type="button" className="btn ghost" onClick={onClose}>{t(ui.close)}</button>
            <h2 id="shop-name" style={{ fontFamily: `'${p.font}'` }}>{p.name}</h2>
          </header>
          <div className="shop-body">
            <div>
              <p className="what">{t(p.what)}</p>
              {p.state && <p className="state">{t(p.state)}</p>}
              {p.link && <a className="btn" href={p.link.href} target="_blank" rel="noreferrer">{t(p.link.label)}</a>}
            </div>
            <div>
              <h3>{t(ui.didTitle)}</h3>
              <ul className="did">{t(p.did).map((d) => <li key={d}>{d}</li>)}</ul>
              <h3>{t(ui.stackTitle)}</h3>
              <p className="stack">{p.stack.join(', ')}</p>
            </div>
          </div>
          {p.shots && (
            <div className={`shots${tall ? ' tall' : ''}`}>
              {p.shots.map((s) => <img key={s.src} src={s.src} width={s.w} height={s.h} alt={t(s.alt)} loading="lazy" />)}
            </div>
          )}
          <footer><button type="button" className="btn" onClick={() => onNext(next)}>{t(ui.nextShop)} : {projects[next].name}</button></footer>
        </div>
      )}
    </dialog>
  )
}
