import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bungee/latin-400.css'
import '@fontsource/bowlby-one/latin-400.css'
import '@fontsource/shrikhand/latin-400.css'
import '@fontsource/chango/latin-400.css'
import '@fontsource/rammetto-one/latin-400.css'
import '@fontsource/ranchers/latin-400.css'
import '@fontsource/knewave/latin-400.css'
import '@fontsource-variable/familjen-grotesk/wght.css'
import './index.css'
import { LangProvider } from './lang'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode><LangProvider><App /></LangProvider></StrictMode>,
)
