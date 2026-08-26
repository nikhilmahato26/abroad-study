import React from 'react'
import { businessData } from '@/data/business'
import ServiceCard from '../ServiceCard'

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-brand-offWhite">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
            What We Do
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-6">
            Our Consulting Services
          </h2>
          <div className="w-24 h-1 bg-brand-primaryGold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {businessData.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
