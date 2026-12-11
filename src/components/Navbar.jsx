import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { businessData } from '@/data/business'
import { usePaymentModal } from '@/hooks/usePaymentModal'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { openPaymentModal } = usePaymentModal()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      const sections = [
        'home',
        'about',
        'services',
        'job-visa',
        'education-visa',
        'global-showcase',
        'locations',
        'pay-fee',
        'contact',
      ]
      const scrollPosition = window.scrollY + 120

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', targetId: 'home' },
    { name: 'About', targetId: 'about' },
    { name: 'Services', targetId: 'services' },
    { name: 'Job Visa', targetId: 'job-visa' },
    { name: 'Education Visa', targetId: 'education-visa' },
    { name: 'Life Abroad', targetId: 'global-showcase' },
    { name: 'Locations', targetId: 'locations' },
    { name: 'Pay Fee', targetId: 'pay-fee' },
    { name: 'Contact', targetId: 'contact' },
  ]

  const scrollToSection = (targetId) => {
    setIsOpen(false)
    const element = document.getElementById(targetId)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    } else if (targetId === 'pay-fee') {
      openPaymentModal()
    }
  }

  const handleWhatsAppClick = () => {
    if (businessData.whatsappNumber) {
      const url = `https://wa.me/${businessData.whatsappNumber}?text=${encodeURIComponent(businessData.whatsappMessageTemplate)}`
      window.open(url, '_blank')
    } else {
      alert('WhatsApp number will be available soon.')
    }
  }

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-brand-cream/95 backdrop-blur-md shadow-md py-3' : 'bg-brand-cream py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => scrollToSection('home')} 
            className="flex items-center bg-brand-darkGreen p-2 sm:p-2.5 rounded-xl shadow-md border border-brand-primaryGold/20 cursor-pointer hover:opacity-95 transition-opacity"
          >
            <img src="/logo.png" alt="Abroad Planners Logo" className="h-11 sm:h-13 w-auto" />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
            <ul className="flex items-center gap-4 xl:gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.targetId)}
                    className={`text-sm font-medium whitespace-nowrap transition-colors cursor-pointer hover:text-brand-primaryGold ${
                      activeSection === link.targetId 
                        ? 'text-brand-primaryGold font-semibold border-b-2 border-brand-primaryGold pb-1' 
                        : 'text-brand-darkText'
                    }`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={handleWhatsAppClick}
              className="bg-brand-deepGreen text-white px-5 py-2.5 rounded-md font-medium text-sm whitespace-nowrap hover:bg-brand-darkGreen transition-colors cursor-pointer"
            >
              WHATSAPP US
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-brand-darkText cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-brand-cream border-t border-brand-lightGold/20 shadow-xl transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100 py-5' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <ul className="flex flex-col px-6 space-y-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <button
                onClick={() => scrollToSection(link.targetId)}
                className={`block text-left w-full text-lg font-medium cursor-pointer ${
                  activeSection === link.targetId ? 'text-brand-primaryGold font-bold' : 'text-brand-darkText'
                }`}
              >
                {link.name}
              </button>
            </li>
          ))}
          <li className="pt-2">
            <button
              onClick={handleWhatsAppClick}
              className="w-full bg-brand-deepGreen text-white px-5 py-3 rounded-md font-medium text-center hover:bg-brand-darkGreen transition-colors cursor-pointer"
            >
              WHATSAPP US
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
