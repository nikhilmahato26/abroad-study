import React from 'react'
import ConsultationForm from '../ConsultationForm'
import { businessData } from '@/data/business'
import { Mail, MessageCircle, MapPin } from 'lucide-react'

export default function ContactSection() {
  const handleWhatsAppClick = () => {
    if (businessData.whatsappNumber) {
      const url = `https://wa.me/${businessData.whatsappNumber}?text=${encodeURIComponent(businessData.whatsappMessageTemplate)}`
      window.open(url, '_blank')
    } else {
      alert('WhatsApp number will be available soon.')
    }
  }

  return (
    <section id="contact" className="py-24 bg-brand-cream relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
              Get In Touch
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-6 leading-tight">
              Let's Discuss Your Future
            </h2>
            <p className="text-brand-darkText/80 text-lg leading-relaxed mb-12">
              Our consulting team is ready to guide you. Reach out to us via WhatsApp, email, or fill out the form to request a formal consultation.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-xl border border-brand-lightGold/20 shadow-sm">
                  <MessageCircle className="w-6 h-6 text-brand-primaryGold" />
                </div>
                <div>
                  <p className="font-heading font-bold text-xl text-brand-darkGreen mb-1">WhatsApp</p>
                  <button onClick={handleWhatsAppClick} className="text-brand-darkText/70 hover:text-brand-primaryGold transition-colors text-left">
                    {businessData.phone}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-xl border border-brand-lightGold/20 shadow-sm">
                  <Mail className="w-6 h-6 text-brand-primaryGold" />
                </div>
                <div>
                  <p className="font-heading font-bold text-xl text-brand-darkGreen mb-1">Email</p>
                  <a href={`mailto:${businessData.email}`} className="text-brand-darkText/70 hover:text-brand-primaryGold transition-colors">
                    {businessData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-xl border border-brand-lightGold/20 shadow-sm">
                  <MapPin className="w-6 h-6 text-brand-primaryGold" />
                </div>
                <div>
                  <p className="font-heading font-bold text-xl text-brand-darkGreen mb-1">Offices</p>
                  <p className="text-brand-darkText/70">Hyderabad • Bhubaneswar</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative z-10 lg:-mt-12">
            <ConsultationForm />
          </div>
        </div>
      </div>
    </section>
  )
}
