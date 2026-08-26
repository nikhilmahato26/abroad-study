import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { businessData } from '@/data/business'

export default function Hero() {
  const handleWhatsAppClick = () => {
    if (businessData.whatsappNumber) {
      const url = `https://wa.me/${businessData.whatsappNumber}?text=${encodeURIComponent(businessData.whatsappMessageTemplate)}`
      window.open(url, '_blank')
    } else {
      alert('WhatsApp number will be available soon.')
    }
  }

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brand-cream">
      {/* Background Graphic elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-deepGreen rounded-bl-[120px] hidden lg:block opacity-10" />
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-brand-primaryGold rounded-full opacity-5 blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-brand-primaryGold/10 border border-brand-primaryGold/30">
              <span className="text-sm font-semibold tracking-wide text-brand-primaryGold uppercase">
                {businessData.type}
              </span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-brand-darkGreen leading-[1.1] mb-6">
              Build Your Future <br />
              <span className="text-brand-primaryGold">Beyond Borders</span>
            </h1>
            
            <p className="text-lg md:text-xl text-brand-darkText/80 mb-10 max-w-lg leading-relaxed">
              Professional guidance for Job & Education Visa Consulting. Start your international journey with trusted experts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => {
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-brand-deepGreen rounded-md hover:bg-brand-darkGreen transition-all duration-300 group"
              >
                START YOUR JOURNEY
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-brand-darkGreen bg-brand-primaryGold rounded-md hover:bg-[#d4ac2e] transition-all duration-300"
              >
                WHATSAPP US
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-auto lg:h-[600px]">
              <img 
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
                alt="International Students" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-deepGreen/40 to-transparent" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden md:block border border-brand-lightGold/20">
              <p className="font-heading font-bold text-3xl text-brand-primaryGold mb-1">Global</p>
              <p className="text-brand-darkText font-medium">Opportunities Await</p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
