import React from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { businessData } from '@/data/business'

export default function CTASection() {
  const handleWhatsAppClick = () => {
    if (businessData.whatsappNumber) {
      const url = `https://wa.me/${businessData.whatsappNumber}?text=${encodeURIComponent(businessData.whatsappMessageTemplate)}`
      window.open(url, '_blank')
    } else {
      alert('WhatsApp number will be available soon.')
    }
  }

  return (
    <section className="py-24 bg-brand-deepGreen relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-darkGreen/50" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primaryGold/20 rounded-full blur-[120px] mix-blend-screen" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Start Your Application?
        </h2>
        <p className="text-brand-offWhite/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Get in touch with our experts today and take the first step towards your international education or career.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={handleWhatsAppClick}
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-brand-darkGreen bg-brand-primaryGold rounded-md hover:bg-[#d4ac2e] transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            CHAT ON WHATSAPP
          </button>
          
          <button 
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-transparent border-2 border-brand-primaryGold rounded-md hover:bg-brand-primaryGold/10 transition-all duration-300"
          >
            REQUEST CONSULTATION
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </section>
  )
}
