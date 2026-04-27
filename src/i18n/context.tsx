import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { translations, type Lang, type Translations } from './translations'

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  toggleLang: () => void
  t: Translations
}

const LanguageContext = createContext<Ctx | null>(null)
const STORAGE_KEY = 'portfolio-lang'

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'fr') return stored
  } catch {
    /* localStorage might be blocked */
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.setAttribute('data-lang', lang)
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
    // Sync meta description with current language
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', translations[lang].seo.description)
    if (typeof document !== 'undefined') {
      document.title = translations[lang].seo.title
    }
  }, [lang])

  const value: Ctx = {
    lang,
    setLang: (l: Lang) => setLangState(l),
    toggleLang: () => setLangState((prev) => (prev === 'en' ? 'fr' : 'en')),
    t: translations[lang],
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within <LanguageProvider>')
  return ctx
}
