import { Analytics } from '@vercel/analytics/react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import GradientBg from './components/three/GradientBg'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Resume from './components/sections/Resume'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <>
      <GradientBg />
      <Navigation />
      <main className="relative">
        <Hero />
        <About />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
