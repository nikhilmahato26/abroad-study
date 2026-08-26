import React from 'react'
import { MapPin, Navigation } from 'lucide-react'
import { businessData } from '@/data/business'

export default function LocationsSection() {
  return (
    <section id="locations" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
            Where to Find Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-6">
            Our Locations
          </h2>
          <div className="w-24 h-1 bg-brand-primaryGold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {businessData.addresses.map((address, idx) => (
            <div key={idx} className="bg-brand-cream border border-brand-lightGold/20 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-brand-primaryGold/20 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-brand-darkGreen" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-brand-darkGreen">
                  {address.title}
                </h3>
              </div>
              
              <div className="space-y-2 mb-8 text-brand-darkText/80">
                {address.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(address.googleMapsQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-brand-deepGreen font-medium hover:text-brand-primaryGold transition-colors"
              >
                Get Directions
                <Navigation className="w-4 h-4 ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
