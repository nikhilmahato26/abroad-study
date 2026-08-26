import React from 'react'
import { businessData } from '@/data/business'
import { Globe } from 'lucide-react'

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-brand-cream border-t border-brand-lightGold/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center bg-brand-primaryGold/10 p-4 rounded-full mb-8">
            <Globe className="w-10 h-10 text-brand-primaryGold" />
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-8">
            About {businessData.name}
          </h2>
          
          <div className="w-24 h-1 bg-brand-primaryGold mx-auto rounded-full mb-10" />
          
          <p className="text-xl md:text-2xl text-brand-darkText leading-relaxed font-heading">
            {businessData.name} is a {businessData.type} focused on helping individuals explore international education and career opportunities. We are dedicated to providing clear, professional, and personalized guidance for your global journey.
          </p>
        </div>
      </div>
    </section>
  )
}
