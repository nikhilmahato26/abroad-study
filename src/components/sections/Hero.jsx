import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, CheckCircle2, Globe, Sparkles } from 'lucide-react'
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
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden bg-brand-cream">
      {/* Background Graphic elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-deepGreen rounded-bl-[120px] hidden lg:block opacity-10" />
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-brand-primaryGold rounded-full opacity-5 blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-brand-primaryGold/10 border border-brand-primaryGold/30 shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-primaryGold" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-brand-primaryGold uppercase">
                Global Job & Education Visa Consultancy
              </span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-bold text-brand-darkGreen leading-[1.12] mb-6">
              Work & Study Abroad with <br />
              <span className="text-brand-primaryGold">"Pay After Visa"</span> Confidence
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-brand-darkText/85 mb-8 leading-relaxed">
              Guaranteed settlement across <strong className="text-brand-darkGreen font-semibold">Warehouses, Companies, Logistics, Farms & Top Universities</strong> in Europe, UK, Canada, UAE, Singapore and beyond — with full document handling and post-landing staying & fooding care.
            </p>

            {/* Quick value trust badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm text-brand-darkText font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-primaryGold shrink-0" />
                <span>Pay After Visa Mode (Nominal Reg. Fee)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-primaryGold shrink-0" />
                <span>Global Placements in 14+ Countries</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-primaryGold shrink-0" />
                <span>100% Document & Visa Filing Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-primaryGold shrink-0" />
                <span>Staying, Fooding & Legal Care Until Salary</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => {
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-brand-deepGreen rounded-lg hover:bg-brand-darkGreen transition-all duration-300 shadow-md hover:shadow-lg group"
              >
                EXPLORE PLACEMENTS & VISAS
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-brand-darkGreen bg-brand-primaryGold rounded-lg hover:bg-[#d4ac2e] transition-all duration-300 shadow-md"
              >
                WHATSAPP US
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-auto lg:h-[560px]">
              <img 
                src="/hero.jpg" 
                alt="International Applicants and Visa Consultation" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-deepGreen/50 via-transparent to-transparent" />
            </div>

            {/* Top Floating Trust Badge */}
            <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-brand-primaryGold/40 flex items-center gap-3 hidden sm:flex">
              <div className="p-2.5 rounded-lg bg-brand-primaryGold/20 text-brand-darkGreen">
                <ShieldCheck className="w-5 h-5 text-brand-darkGreen" />
              </div>
              <div>
                <p className="font-heading font-bold text-sm text-brand-darkGreen leading-tight">Pay After Visa</p>
                <p className="text-brand-darkText/70 text-xs">Nominal Country Reg Fee</p>
              </div>
            </div>

            {/* Bottom Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-5 rounded-xl shadow-xl border border-brand-lightGold/30 hidden md:block">
              <div className="flex items-center gap-3 mb-1">
                <Globe className="w-5 h-5 text-brand-primaryGold" />
                <p className="font-heading font-bold text-xl text-brand-darkGreen">Global Settlement</p>
              </div>
              <p className="text-brand-darkText/70 text-xs">Staying, Fooding & Legal Care Until Salary</p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
