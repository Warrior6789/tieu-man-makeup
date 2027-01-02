import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandsStrip from './components/BrandsStrip'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import PortfolioSection from './components/PortfolioSection'
import VideoReelSection from './components/VideoReelSection'
import PricingSection from './components/PricingSection'
import ProcessAndTestimonials from './components/ProcessAndTestimonials'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { CursorAura } from './components/ArtisticMotion'
import { LuxuryPreloader, ScrollProgressBar } from './components/LuxuryPreloader'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#FCFBFA] text-[#1F1E1C]">
      <LuxuryPreloader />
      <ScrollProgressBar />
      <CursorAura />
      <Navbar />
      <main>
        <Hero />
        <BrandsStrip />
        <AboutSection />
        <VideoReelSection />
        <PortfolioSection />
        <ServicesSection />
        <PricingSection />
        <ProcessAndTestimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
