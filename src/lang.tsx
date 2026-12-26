import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, T } from './data/projects'
import { ui } from './data/content'

type Ctx = { lang: Lang; toggle: () => void; t: <V>(v: T<V>) => V }
const LangContext = createContext<Ctx | null>(null)
const KEY = 'rue-langue'

const initial = (): Lang => {
  try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'fr' } catch { return 'fr' }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initial)
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui.title[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.description[lang])
    try { localStorage.setItem(KEY, lang) } catch { /* storage blocked: the choice lasts for this visit */ }
  }, [lang])
  const value = useMemo<Ctx>(() => ({
    lang, toggle: () => setLang((l) => (l === 'fr' ? 'en' : 'fr')), t: (v) => v[lang],
  }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang needs LangProvider')
  return ctx
}
