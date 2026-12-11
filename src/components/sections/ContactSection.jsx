import React from 'react'
import ConsultationForm from '../ConsultationForm'
import { businessData } from '@/data/business'
import { CreditCard, ExternalLink, Mail, MapPin, MessageCircle } from 'lucide-react'
import { usePaymentModal } from '@/hooks/usePaymentModal'

export default function ContactSection() {
  const { openPaymentModal } = usePaymentModal()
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

              <div className="flex items-start gap-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-brand-primaryGold/30 shadow-sm">
                  <CreditCard className="w-6 h-6 text-brand-deepGreen" />
                </div>
                <div className="space-y-2.5">
                  <div>
                    <p className="font-heading font-bold text-xl text-brand-darkGreen mb-1">
                      Online Fee Payment
                    </p>
                    <p className="text-brand-darkText/70 text-sm">
                      Pay your registration or consultation fee securely via Razorpay.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openPaymentModal()}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-brand-deepGreen hover:bg-brand-darkGreen text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Pay Fee via Razorpay
                    </button>
                    <a
                      href={businessData.payment.razorpayMeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-deepGreen hover:text-brand-primaryGold underline underline-offset-4 transition-colors"
                    >
                      {businessData.payment.handle}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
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
