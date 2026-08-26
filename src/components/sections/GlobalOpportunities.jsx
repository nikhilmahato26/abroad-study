import React from 'react'

export default function GlobalOpportunities() {
  const categories = [
    "GLOBAL EDUCATION",
    "INTERNATIONAL CAREERS",
    "STUDY ABROAD",
    "WORK ABROAD"
  ]

  return (
    <section className="py-24 bg-brand-darkGreen relative overflow-hidden flex items-center justify-center min-h-[60vh]">
      {/* Abstract Globe / Map Visual */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-white rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[1px] border-white rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[1px] border-white rounded-full" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white/30" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-white/30" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="font-heading text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
          Your Future Has <br className="hidden md:block" />
          <span className="text-brand-primaryGold">No Borders</span>
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-4xl mx-auto mt-12">
          {categories.map((cat, idx) => (
            <div 
              key={idx}
              className="bg-white/10 backdrop-blur-md border border-brand-primaryGold/30 px-6 py-3 rounded-full"
            >
              <span className="text-brand-offWhite font-medium tracking-wider text-sm md:text-base">
                {cat}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
