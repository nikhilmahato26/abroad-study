import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Hero from '@/components/sections/Hero'
import TrustStrip from '@/components/sections/TrustStrip'
import ServicesSection from '@/components/sections/ServicesSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Process from '@/components/sections/Process'
import JobVisaSection from '@/components/sections/JobVisaSection'
import EducationVisaSection from '@/components/sections/EducationVisaSection'
import GlobalExperienceShowcase from '@/components/sections/GlobalExperienceShowcase'
import GlobalOpportunities from '@/components/sections/GlobalOpportunities'
import LocationsSection from '@/components/sections/LocationsSection'
import PayFeeSection from '@/components/sections/PayFeeSection'
import AboutSection from '@/components/sections/AboutSection'
import CTASection from '@/components/sections/CTASection'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <main className="min-h-screen">
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <WhyChooseUs />
      <Process />
      <JobVisaSection />
      <EducationVisaSection />
      <GlobalExperienceShowcase />
      <GlobalOpportunities />
      <AboutSection />
      <LocationsSection />
      <PayFeeSection />
      <CTASection />
      <ContactSection />
    </main>
  )
}
