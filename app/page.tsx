import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import VibeMarquee from '@/components/VibeMarquee'
import SelectedWorks from '@/components/SelectedWorks'
import Services from '@/components/Services'
import About from '@/components/About'
import Contact from '@/components/Contact'
import CustomCursor from '@/components/CustomCursor'

export default function Home() {
  return (
    <main className="relative">
      <CustomCursor />
      <Navigation />
      <Hero />
      <VibeMarquee />
      <SelectedWorks />
      <Services />
      <About />
      <Contact />
    </main>
  )
}
