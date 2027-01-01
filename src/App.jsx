import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandsStrip from './components/BrandsStrip'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import PortfolioSection from './components/PortfolioSection'
import PricingSection from './components/PricingSection'
import FaqSection from './components/FaqSection'
import ProcessAndTestimonials from './components/ProcessAndTestimonials'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import FloatingDock from './components/FloatingDock'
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
        <PricingSection />
        <FaqSection />
        <ProcessAndTestimonials />
        <ContactSection />
      </main>
      <Footer />
      <FloatingDock />
    </div>
  )
}
