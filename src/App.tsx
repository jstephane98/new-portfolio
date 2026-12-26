import { useCallback, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { Contact, Header, Logbook, Register, Services } from './components/Sections'
import { Shop } from './components/Shop'
import { Street } from './street/Street'

export default function App() {
  const [shop, setShop] = useState<number | null>(null)
  const close = useCallback(() => setShop(null), [])
  return (
    <>
      <Header />
      <main>
        <Street onOpen={setShop} paused={shop !== null} />
        <Register onOpen={setShop} />
        <Services />
        <Logbook />
        <Contact />
      </main>
      <Shop index={shop} onClose={close} onNext={setShop} />
      <Analytics />
    </>
  )
}
