import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import TwoWorlds from '@/components/TwoWorlds'
import Menu from '@/components/Menu'
import Reservation from '@/components/Reservation'
import DuskTransition from '@/components/DuskTransition'
import GreekImperial from '@/components/GreekImperial'
import Events from '@/components/Events'
import VIP from '@/components/VIP'
import Gallery from '@/components/Gallery'
import Contact from '@/components/Contact'

export default function Page() {
  return (
    <main style={{ overflow: 'hidden', background: '#f4ede1' }}>
      <Nav />
      <Hero />
      <TwoWorlds />
      <Menu />
      <Reservation />
      <DuskTransition />
      <GreekImperial />
      <Events />
      <VIP />
      <Gallery />
      <Contact />
    </main>
  )
}
