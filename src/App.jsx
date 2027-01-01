import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandsStrip from './components/BrandsStrip'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import PortfolioSection from './components/PortfolioSection'
import StyleQuizSection from './components/StyleQuizSection'
import PricingSection from './components/PricingSection'
import ProcessAndTestimonials from './components/ProcessAndTestimonials'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { CursorAura } from './components/ArtisticMotion'
import { LuxuryPreloader, ScrollProgressBar } from './components/LuxuryPreloader'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#FDF9FA] text-[#231C1E]">
      <LuxuryPreloader />
      <ScrollProgressBar />
      <CursorAura />
      <Navbar />
      <main>
        <Hero />
        <BrandsStrip />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <StyleQuizSection />
        <PricingSection />
        <ProcessAndTestimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
