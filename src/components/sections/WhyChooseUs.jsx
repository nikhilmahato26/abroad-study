import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { businessData } from '@/data/business'

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {businessData.features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="bg-brand-cream p-6 rounded-xl border border-brand-lightGold/20 hover:border-brand-primaryGold/50 transition-colors group"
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
            <p className="text-brand-darkText/80 text-lg leading-relaxed mb-8">
              We provide professional consulting services tailored to your international aspirations. Whether you're seeking education or career opportunities abroad, our guided approach ensures you have the support you need at every step.
            </p>
            
            <button 
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-brand-darkGreen bg-brand-primaryGold rounded-md hover:bg-[#d4ac2e] transition-all duration-300"
            >
              DISCUSS YOUR GOALS
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
