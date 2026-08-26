import React from 'react'
import { Briefcase, CheckCircle2 } from 'lucide-react'

export default function JobVisaSection() {
  const points = [
    "Job Visa Consultation",
    "Profile Guidance",
    "Documentation Guidance",
    "Application Support",
    "Career-Oriented Consultation"
  ]

  return (
    <section className="py-24 bg-brand-cream">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1768&auto=format&fit=crop" 
              alt="Professional Career Consulting" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-deepGreen/20 mix-blend-multiply" />
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur p-4 rounded-xl shadow-lg border border-brand-primaryGold flex items-center gap-4">
              <div className="bg-brand-primaryGold/20 p-3 rounded-full">
                <Briefcase className="w-6 h-6 text-brand-darkGreen" />
              </div>
              <div>
                <p className="font-heading font-bold text-lg text-brand-darkGreen leading-tight">Career Growth</p>
                <p className="text-brand-darkText/70 text-sm">International Opportunities</p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
              Work Abroad
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-6 leading-tight">
              Advance Your Career on a Global Scale
            </h2>
            <p className="text-brand-darkText/80 text-lg leading-relaxed mb-8">
              Explore international career opportunities with professional visa consulting and application guidance tailored to your professional profile.
            </p>
            
            <ul className="space-y-4 mb-10">
              {points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-primaryGold shrink-0" />
                  <span className="text-brand-darkText font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-brand-deepGreen rounded-md hover:bg-brand-darkGreen transition-all duration-300"
            >
              DISCUSS YOUR CAREER
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
