import React from 'react'
import { CheckCircle2, ShieldCheck, Award } from 'lucide-react'
import { businessData } from '@/data/business'

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {businessData.features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="bg-brand-cream p-6 rounded-xl border border-brand-lightGold/20 hover:border-brand-primaryGold/50 transition-colors group shadow-sm"
                >
                  <CheckCircle2 className="w-8 h-8 text-brand-primaryGold mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-heading font-semibold text-lg text-brand-darkGreen">
                    {feature}
                  </h3>
                </div>
              ))}
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
              Why Choose Abroad Planners
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-6 leading-tight">
              Your Trusted Partner in Global Opportunities
            </h2>

            {/* Highlighted Credentials & Mission Callout */}
            <div className="mb-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-brand-cream via-white to-brand-cream border-2 border-brand-primaryGold/60 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primaryGold/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-darkGreen text-brand-primaryGold rounded-xl shrink-0 shadow-sm mt-0.5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-darkGreen text-brand-primaryGold">
                    <Award className="w-3.5 h-3.5" /> Registered & Certified
                  </div>
                  <p className="text-brand-darkGreen font-medium text-base sm:text-lg leading-relaxed">
                    It's a <strong className="font-bold text-brand-darkGreen">Govt of India Registered</strong>, <strong className="font-bold text-brand-darkGreen">ISO Certified</strong> and to be registered under <strong className="font-bold text-brand-darkGreen">Ministry Of External Affairs of India</strong> organisation which established in a moto to find good and Suitable jobs placements and Qualitative Education in abroad for Our candidates.
                  </p>
                </div>
              </div>
            </div>
            
            <p className="text-brand-darkText/80 text-lg leading-relaxed mb-8">
              We provide professional consulting services tailored to your international aspirations. Whether you're seeking education or career opportunities abroad, our guided approach ensures you have the support you need at every step.
            </p>
            
            <button 
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-brand-darkGreen bg-brand-primaryGold rounded-md hover:bg-[#d4ac2e] shadow-md hover:shadow-lg transition-all duration-300"
            >
              DISCUSS YOUR GOALS
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
