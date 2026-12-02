import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { SalonTour } from './components/sections/SalonTour'
import { Lookbook } from './components/sections/Lookbook'
import { Contact } from './components/sections/Contact'
import { LanguageProvider } from './context/LanguageContext'
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider'
import { useScrollTriggerRefresh } from './hooks/useScrollTriggerRefresh'
import { ScrollProgress } from './components/ui/ScrollProgress'

function AppContent() {
  useScrollTriggerRefresh()

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="bg-base">
        <Hero />
        <About />
        <SalonTour />
        <Lookbook />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <AppContent />
      </SmoothScrollProvider>
    </LanguageProvider>
  )
}
