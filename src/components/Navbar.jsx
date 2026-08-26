import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Globe, Menu, X } from 'lucide-react'
import { businessData } from '@/data/business'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Job Visa', path: '/job-visa' },
    { name: 'Education Visa', path: '/education-visa' },
    { name: 'Locations', path: '/locations' },
    { name: 'Contact', path: '/contact' },
  ]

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
        isScrolled ? 'bg-brand-cream/90 backdrop-blur-md shadow-sm py-3' : 'bg-brand-cream py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center bg-brand-darkGreen p-2.5 rounded-xl shadow-md border border-brand-primaryGold/20">
            <img src="/logo.png" alt="Abroad Planners Logo" className="h-12 sm:h-14 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-brand-primaryGold ${
                      location.pathname === link.path ? 'text-brand-primaryGold' : 'text-brand-darkText'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              onClick={handleWhatsAppClick}
              className="bg-brand-deepGreen text-white px-5 py-2.5 rounded-md font-medium text-sm hover:bg-brand-darkGreen transition-colors"
            >
              WHATSAPP US
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-brand-darkText"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-brand-cream border-t border-brand-lightGold/20 shadow-lg transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100 py-4' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <ul className="flex flex-col px-4 space-y-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`block text-lg font-medium ${
                  location.pathname === link.path ? 'text-brand-primaryGold' : 'text-brand-darkText'
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={handleWhatsAppClick}
              className="w-full mt-4 bg-brand-deepGreen text-white px-5 py-3 rounded-md font-medium text-center hover:bg-brand-darkGreen transition-colors"
            >
              WHATSAPP US
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
