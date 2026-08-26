import React from 'react'

export default function TrustStrip() {
  const pillars = [
    "JOB VISA",
    "EDUCATION VISA",
    "CAREER OPPORTUNITIES",
    "GLOBAL EDUCATION"
  ]

  return (
    <div className="bg-brand-darkGreen border-y border-brand-primaryGold/30 py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-4">
          {pillars.map((pillar, index) => (
            <React.Fragment key={index}>
              <div className="flex items-center gap-3 group">
                <div className="w-2 h-2 rounded-full bg-brand-primaryGold group-hover:scale-150 transition-transform" />
                <span className="text-brand-offWhite font-heading font-medium tracking-wider text-sm md:text-base">
                  {pillar}
                </span>
              </div>
              {index < pillars.length - 1 && (
                <div className="hidden md:block w-px h-8 bg-brand-primaryGold/20" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
