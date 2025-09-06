import React from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import PricingSection from './sections/PricingSection'
import ContactSection from './sections/ContactSection'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
