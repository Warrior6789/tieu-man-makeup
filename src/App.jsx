import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandsStrip from './components/BrandsStrip'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import PortfolioSection from './components/PortfolioSection'
import PricingSection from './components/PricingSection'
import ProcessAndTestimonials from './components/ProcessAndTestimonials'
import BookingSection from './components/BookingSection'
import Footer from './components/Footer'
import { CursorAura } from './components/ArtisticMotion'

export default function App() {
  const [selectedService, setSelectedService] = useState('')

  const handleBookClick = (serviceName = '') => {
    if (serviceName) {
      setSelectedService(serviceName)
    }
    const bookingEl = document.getElementById('booking')
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#1C1917]">
      <CursorAura />
      <Navbar onBookClick={handleBookClick} />
      <main>
        <Hero onBookClick={handleBookClick} />
        <BrandsStrip />
        <AboutSection />
        <ServicesSection onSelectService={handleBookClick} />
        <PortfolioSection />
        <PricingSection onSelectPackage={handleBookClick} />
        <ProcessAndTestimonials />
        <BookingSection preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  )
}
