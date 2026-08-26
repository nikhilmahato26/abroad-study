import React from 'react'

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "CONSULTATION",
      desc: "Discuss your education or career goals."
    },
    {
      num: "02",
      title: "PROFILE ASSESSMENT",
      desc: "Understand your requirements and eligibility."
    },
    {
      num: "03",
      title: "APPLICATION GUIDANCE",
      desc: "Receive guidance through the relevant process."
    },
    {
      num: "04",
      title: "NEXT STEPS",
      desc: "Move forward with your international plans."
    }
  ]

  return (
    <section className="py-24 bg-brand-deepGreen text-white relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
            How It Works
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            A Clear Path Forward
          </h2>
          <div className="w-24 h-1 bg-brand-primaryGold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-brand-lightGold/20" />
              )}
              
              <div className="bg-brand-darkGreen/50 backdrop-blur-sm border border-brand-lightGold/10 p-8 rounded-2xl h-full hover:bg-brand-darkGreen transition-colors relative z-10">
                <span className="text-5xl font-heading font-bold text-brand-primaryGold/30 group-hover:text-brand-primaryGold transition-colors mb-6 block">
                  {step.num}
                </span>
                <h3 className="font-heading text-xl font-bold mb-3 tracking-wide">
                  {step.title}
                </h3>
                <p className="text-brand-offWhite/70 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
