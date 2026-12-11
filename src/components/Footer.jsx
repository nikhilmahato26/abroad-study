import React from 'react'
import { Mail, MapPin } from 'lucide-react'
import { businessData } from '@/data/business'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (targetId) => {
    const element = document.getElementById(targetId)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const quickLinks = [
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

  const serviceTargetMap = {
    'job-visa': 'job-visa',
    'education-visa': 'education-visa',
    'career-consulting': 'job-visa',
    'study-abroad': 'education-visa',
  }

  return (
    <footer className="bg-brand-darkGreen text-brand-offWhite pt-16 pb-8 border-t-[4px] border-brand-primaryGold">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <button onClick={() => scrollToSection('home')} className="flex items-center cursor-pointer">
              <img src="/logo.png" alt="Abroad Planners Logo" className="h-20 w-auto" />
            </button>
            <p className="text-brand-offWhite/80 text-sm leading-relaxed max-w-xs">
              {businessData.type} focused on helping individuals explore international education and career opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.targetId)}
                    className="text-brand-offWhite/80 hover:text-brand-primaryGold transition-colors text-sm cursor-pointer text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {businessData.services.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => scrollToSection(serviceTargetMap[service.id] || 'services')}
                    className="text-brand-offWhite/80 hover:text-brand-primaryGold transition-colors text-sm cursor-pointer text-left"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-primaryGold shrink-0 mt-0.5" />
                <a href={`mailto:${businessData.email}`} className="text-brand-offWhite/80 hover:text-white transition-colors text-sm">
                  {businessData.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primaryGold shrink-0 mt-0.5" />
                <div className="space-y-4">
                  {businessData.addresses.map((address, idx) => (
                    <div key={idx} className="text-sm">
                      <p className="font-semibold text-white mb-1">{address.title}</p>
                      <p className="text-brand-offWhite/80">{address.city}</p>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-offWhite/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-offWhite/60 text-sm">
            © {currentYear} {businessData.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-brand-offWhite/60">
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => scrollToSection('about')}>Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => scrollToSection('about')}>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
