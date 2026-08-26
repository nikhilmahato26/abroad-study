import React from 'react'
import { GraduationCap, CheckCircle2 } from 'lucide-react'

export default function EducationVisaSection() {
  const points = [
    "Study Abroad Counseling & University Shortlisting",
    "International Admissions & Document Coordination",
    "Visa Preparation & Financial Document Review",
    "Education Seminars, Webinars & Workshops",
    "Pre-Departure, Travel & Settlement Guidance"
  ]

  return (
    <section id="education-visa" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
              Study Abroad
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-6 leading-tight">
              Unlock Your Potential with International Education
            </h2>
            <p className="text-brand-darkText/80 text-lg leading-relaxed mb-8">
              Plan your international education journey with personalized education visa consulting. We guide you through the complexities of applying to global institutions.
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
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-brand-darkGreen bg-brand-primaryGold rounded-md hover:bg-[#d4ac2e] transition-all duration-300"
            >
              PLAN YOUR STUDIES
            </button>
          </div>
          
          <div className="order-1 lg:order-2 relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-square">
            <img 
              src="/education-visa.jpg" 
              alt="International Education Consulting" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-primaryGold/10 mix-blend-multiply" />
            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur p-4 rounded-xl shadow-lg border border-brand-primaryGold flex items-center gap-4">
              <div className="bg-brand-deepGreen/10 p-3 rounded-full">
                <GraduationCap className="w-6 h-6 text-brand-deepGreen" />
              </div>
              <div>
                <p className="font-heading font-bold text-lg text-brand-darkGreen leading-tight">Global Education</p>
                <p className="text-brand-darkText/70 text-sm">Expand Your Horizons</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
