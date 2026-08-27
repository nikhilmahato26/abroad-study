import React from 'react'
import { 
  Briefcase, 
  CheckCircle2, 
  ShieldCheck, 
  Building2, 
  Truck, 
  Factory, 
  Sprout, 
  Globe, 
  FileCheck2, 
  Home as HomeIcon, 
  HeartHandshake, 
  MapPin,
  Sparkles,
  ArrowRight,
  ClipboardCheck,
  FileText,
  Send,
  Activity,
  MessagesSquare,
  Users,
  Utensils,
  Scale,
  Wallet,
  PlaneTakeoff
} from 'lucide-react'

export default function JobVisaSection() {
  // 6 Basic Services from Screenshot
  const basicServices = [
    {
      icon: ClipboardCheck,
      title: "Eligibility Assessment",
      desc: "Reviewing your background, education, and work history to see if you qualify for a visa."
    },
    {
      icon: FileText,
      title: "Document Preparation",
      desc: "Gathering, organizing, and checking all required personal, financial, and legal papers."
    },
    {
      icon: Send,
      title: "Application Filing",
      desc: "Filling out and submitting forms correctly to government immigration agencies."
    },
    {
      icon: Activity,
      title: "Case Tracking",
      desc: "Monitoring the progress of your application and updating you on its status."
    },
    {
      icon: MessagesSquare,
      title: "Communication Management",
      desc: "Answering questions from immigration officers and handling requests for extra information on your behalf."
    },
    {
      icon: Users,
      title: "Interview Preparation",
      desc: "Coaching you on what to expect and how to answer questions if you need to attend an official interview."
    }
  ]

  // Industries & Sectors
  const industries = [
    { name: "Warehouses", icon: Building2, desc: "Inventory, packing, order fulfillment & storekeeping operations" },
    { name: "Companies & Corporate", icon: Briefcase, desc: "Administrative, management, IT & corporate job profiles" },
    { name: "Logistics & Supply Chain", icon: Truck, desc: "Transport, warehousing logistics, dispatch & supply management" },
    { name: "Manufacturing & Factories", icon: Factory, desc: "Assembly lines, technicians, production & industrial machinery" },
    { name: "Farms & Agriculture", icon: Sprout, desc: "Modern greenhouses, horticulture, dairy & farm management" },
    { name: "And Many More", icon: Globe, desc: "Diverse international sectors customized to your skill background" }
  ]

  // Countries
  const countries = [
    { name: "Poland", flag: "🇵🇱" },
    { name: "Lithuania", flag: "🇱🇹" },
    { name: "Germany", flag: "🇩🇪" },
    { name: "United Kingdom", flag: "🇬🇧" },
    { name: "Italy", flag: "🇮🇹" },
    { name: "Norway", flag: "🇳🇴" },
    { name: "Malta", flag: "🇲🇹" },
    { name: "Denmark", flag: "🇩🇰" },
    { name: "Netherlands", flag: "🇳🇱" },
    { name: "Singapore", flag: "🇸🇬" },
    { name: "Maldives", flag: "🇲🇻" },
    { name: "Canada", flag: "🇨🇦" },
    { name: "Russia", flag: "🇷🇺" },
    { name: "UAE", flag: "🇦🇪" },
  ]

  // Post-Landing & Settlement Care Points
  const settlementPerks = [
    {
      icon: PlaneTakeoff,
      title: "Registration to Post-Departure",
      desc: "End-to-end guidance from initial registration, through visa approval, right up to your safe international departure."
    },
    {
      icon: HomeIcon,
      title: "Staying & Accommodation",
      desc: "We look after your safe accommodation and living arrangements upon arrival in your destination country."
    },
    {
      icon: Utensils,
      title: "Fooding & Daily Essentials",
      desc: "Dedicated guidance and care for fooding, meals, and essential daily living arrangements during the transition."
    },
    {
      icon: Scale,
      title: "All Legal Issues & Formalities",
      desc: "Handling local registrations, compliance, work permits, and all legal formalities seamlessly on the ground."
    },
    {
      icon: Wallet,
      title: "Care Until First Salary",
      desc: "We stand with you and manage all responsibilities continuously until you receive your first monthly paycheck."
    },
    {
      icon: HeartHandshake,
      title: "Complete Peace of Mind",
      desc: "We take all responsibilities at every step so our candidates feel free, secure, and confident at their end."
    }
  ]

  return (
    <section id="job-visa" className="py-24 bg-brand-cream relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primaryGold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-deepGreen/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Top Hero Split Grid: Text + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left Column: Heading & Key Points */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primaryGold/10 border border-brand-primaryGold/30 mb-4">
              <Sparkles className="w-4 h-4 text-brand-primaryGold" />
              <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-xs sm:text-sm">
                Work Abroad & Global Placements
              </span>
            </div>
            
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brand-darkGreen mb-6 leading-tight">
              Advance Your Career on a Global Scale
            </h2>
            
            <p className="text-brand-darkText/80 text-lg leading-relaxed mb-6">
              We are actively settling down our clients in various <strong className="text-brand-darkGreen">Warehouses, Companies, Logistics, Manufacturers, Farms</strong>, and many more across leading countries worldwide.
            </p>

            <div className="bg-white/80 backdrop-blur-sm border border-brand-primaryGold/30 p-5 rounded-xl mb-8 shadow-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-brand-primaryGold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-brand-darkGreen text-base sm:text-lg mb-1">
                    Pay After Visa Mode Available
                  </h4>
                  <p className="text-brand-darkText/75 text-sm leading-relaxed">
                    We offer all our services in <strong>Pay after Visa mode</strong> by paying only a very nominal Registration Fee as per destination country. Main fees are payable only after your Visa approval!
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center gap-2.5 text-brand-darkText text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-primaryGold shrink-0" />
                <span>Complete Document Preparation</span>
              </div>
              <div className="flex items-center gap-2.5 text-brand-darkText text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-primaryGold shrink-0" />
                <span>Pay After Visa Mode</span>
              </div>
              <div className="flex items-center gap-2.5 text-brand-darkText text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-primaryGold shrink-0" />
                <span>Post-Arrival Staying & Fooding</span>
              </div>
              <div className="flex items-center gap-2.5 text-brand-darkText text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-primaryGold shrink-0" />
                <span>Support Until First Salary</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-brand-deepGreen rounded-lg hover:bg-brand-darkGreen transition-all duration-300 shadow-md hover:shadow-lg group"
              >
                DISCUSS YOUR CAREER
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Visual Image with Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-[4/5]">
              <img 
                src="/job-visa.jpg" 
                alt="Professional International Job Visa Consulting" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-darkGreen/60 via-transparent to-transparent" />
              
              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-brand-primaryGold/40 flex items-center gap-3">
                <div className="bg-brand-primaryGold/20 p-2 rounded-lg">
                  <ShieldCheck className="w-5 h-5 text-brand-darkGreen" />
                </div>
                <div>
                  <p className="font-heading font-bold text-xs sm:text-sm text-brand-darkGreen leading-tight">Pay After Visa</p>
                  <p className="text-brand-darkText/70 text-[11px]">Nominal Registration Fee</p>
                </div>
              </div>

              {/* Bottom Floating Badge */}
              <div className="absolute bottom-4 right-4 left-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-brand-primaryGold/40 flex items-center gap-3.5">
                <div className="bg-brand-deepGreen/10 p-3 rounded-full shrink-0">
                  <Briefcase className="w-6 h-6 text-brand-deepGreen" />
                </div>
                <div>
                  <p className="font-heading font-bold text-sm sm:text-base text-brand-darkGreen leading-tight">
                    End-to-End Settlement
                  </p>
                  <p className="text-brand-darkText/70 text-xs mt-0.5">
                    Staying, Fooding & Legal Care Until Salary
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Hero Feature Box: Pay After Visa Mode & Total Responsibility */}
        <div className="bg-gradient-to-r from-brand-darkGreen via-brand-deepGreen to-brand-darkGreen text-white rounded-2xl p-6 sm:p-8 md:p-10 mb-20 shadow-2xl border border-brand-primaryGold/30 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-brand-primaryGold/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 bg-brand-primaryGold text-brand-darkGreen px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-sm">
                <ShieldCheck className="w-4 h-4" />
                Exclusive Transparent Model
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-snug">
                We Offer <span className="text-brand-primaryGold">"Pay After Visa"</span> Mode
              </h3>
              <p className="text-brand-offWhite/90 text-base sm:text-lg leading-relaxed mb-6">
                We offer all our services <strong>Pay after Visa mode</strong> by paying only a very nominal Registration Fee as per the destination countries. We prepare all required essential documents of the candidates from the beginning to Visa approval. After getting visa, we also guide and take care to settle in the country. We take all responsibilities so that our candidate feels completely free at their end!
              </p>
              
              <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-brand-offWhite font-medium">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3.5 py-2 rounded-lg border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-brand-primaryGold shrink-0" />
                  <span>Nominal Registration Fee as per country</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3.5 py-2 rounded-lg border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-brand-primaryGold shrink-0" />
                  <span>Main Payment Only After Visa Approval</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3.5 py-2 rounded-lg border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-brand-primaryGold shrink-0" />
                  <span>We Take Care of All Responsibilities</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-brand-primaryGold/30">
              <div className="w-16 h-16 rounded-full bg-brand-primaryGold/20 flex items-center justify-center mb-4 text-brand-primaryGold border border-brand-primaryGold/40">
                <HeartHandshake className="w-9 h-9 text-brand-primaryGold" />
              </div>
              <h4 className="font-heading text-xl font-bold text-white mb-2">100% Candidate Freedom</h4>
              <p className="text-brand-offWhite/80 text-sm mb-5">
                From Registration to Post-Departure, Staying, Fooding & Legalities.
              </p>
              <button
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-brand-darkGreen bg-brand-primaryGold hover:bg-[#d4ac2e] rounded-lg transition-all duration-300 shadow-md group"
              >
                APPLY FOR JOB VISA
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Basic Services Provided (from screenshot) */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-deepGreen/10 text-brand-deepGreen font-semibold text-xs uppercase tracking-wider mb-3">
              <ClipboardCheck className="w-3.5 h-3.5 text-brand-primaryGold" />
              Structured Process
            </div>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen mb-3">
              Basic Services Provided
            </h3>
            <p className="text-brand-darkText/75 text-base max-w-2xl mx-auto">
              Our systematic approach ensures smooth processing from your very first evaluation to your visa grant.
            </p>
            <div className="w-20 h-1 bg-brand-primaryGold mx-auto rounded-full mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {basicServices.map((srv, idx) => {
              const Icon = srv.icon
              return (
                <div 
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-brand-lightGold/20 hover:border-brand-primaryGold hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-brand-cream group-hover:bg-brand-primaryGold/20 flex items-center justify-center mb-5 transition-colors border border-brand-lightGold/20">
                      <Icon className="w-6 h-6 text-brand-deepGreen group-hover:text-brand-primaryGold transition-colors" />
                    </div>
                    <h4 className="font-heading font-bold text-lg text-brand-darkGreen mb-2 group-hover:text-brand-deepGreen transition-colors">
                      • {srv.title}
                    </h4>
                    <p className="text-brand-darkText/75 text-sm leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-brand-lightGold/10 flex items-center text-xs font-semibold text-brand-primaryGold uppercase tracking-wider">
                    Step {idx + 1} Included
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Sectors & Workplaces We Settle Clients In */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2 block">
              Where We Place You
            </span>
            <h3 className="font-heading text-3xl font-bold text-brand-darkGreen">
              Industries & Work Sectors
            </h3>
            <p className="text-brand-darkText/75 text-sm sm:text-base mt-2">
              We settle our clients in various Warehouses, Companies, Logistics, Manufacturers, Farms, and many more.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => {
              const IconComponent = ind.icon
              return (
                <div 
                  key={idx}
                  className="bg-white p-6 rounded-xl border border-brand-lightGold/20 hover:border-brand-primaryGold hover:shadow-lg transition-all duration-300 group flex items-start gap-4"
                >
                  <div className="p-3.5 rounded-xl bg-brand-cream group-hover:bg-brand-primaryGold/15 border border-brand-lightGold/20 transition-colors shrink-0">
                    <IconComponent className="w-6 h-6 text-brand-deepGreen group-hover:text-brand-primaryGold transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-brand-darkGreen group-hover:text-brand-deepGreen transition-colors mb-1">
                      {ind.name}
                    </h4>
                    <p className="text-brand-darkText/70 text-sm leading-relaxed">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Countries Grid */}
        <div className="mb-20 bg-white p-8 md:p-12 rounded-2xl border border-brand-lightGold/20 shadow-lg">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-deepGreen/10 text-brand-deepGreen font-semibold text-xs uppercase tracking-wider mb-2">
              <MapPin className="w-3.5 h-3.5 text-brand-primaryGold" />
              Global Destinations
            </div>
            <h3 className="font-heading text-3xl font-bold text-brand-darkGreen">
              Countries We Process & Settle In
            </h3>
            <p className="text-brand-darkText/75 text-sm sm:text-base mt-2">
              Countries like Poland, Lithuania, Germany, UK, Italy, Norway, Malta, Denmark, Netherlands, Singapore, Maldives, Canada, Russia, UAE & more.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-5xl mx-auto">
            {countries.map((c, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-2.5 bg-brand-cream hover:bg-brand-primaryGold/10 px-4 py-2.5 rounded-full border border-brand-lightGold/30 hover:border-brand-primaryGold transition-all duration-200 group shadow-sm hover:scale-105"
              >
                <span className="text-xl" role="img" aria-label={c.name}>{c.flag}</span>
                <span className="font-medium text-sm text-brand-darkText group-hover:text-brand-darkGreen">
                  {c.name}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-2 bg-brand-deepGreen text-white px-5 py-2.5 rounded-full font-medium text-sm shadow-sm">
              <Globe className="w-4 h-4 text-brand-primaryGold" />
              <span>& Many More Countries</span>
            </div>
          </div>
        </div>

        {/* Post-Landing Care & Settlement (Staying, Fooding, Legal issues until Salary) */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2 block">
              Complete On-Ground Care & Protection
            </span>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold text-brand-darkGreen mb-3">
              Registration, Visa Approval & Post-Landing Care
            </h3>
            <p className="text-brand-darkText/75 text-base max-w-2xl mx-auto">
              We take care of all responsibilities from Registration to Visa Approval and after Visa Post-Departure. After landing, we look after your staying, fooding, and all legal issues until you get your salary.
            </p>
            <div className="w-20 h-1 bg-brand-primaryGold mx-auto rounded-full mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {settlementPerks.map((item, idx) => {
              const ItemIcon = item.icon
              return (
                <div 
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-brand-lightGold/20 hover:border-brand-primaryGold hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-brand-cream group-hover:bg-brand-primaryGold/20 flex items-center justify-center mb-5 transition-colors border border-brand-lightGold/20">
                      <ItemIcon className="w-6 h-6 text-brand-deepGreen group-hover:text-brand-primaryGold transition-colors" />
                    </div>
                    <h4 className="font-heading font-bold text-lg text-brand-darkGreen mb-3 group-hover:text-brand-deepGreen transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-brand-darkText/75 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-brand-lightGold/10 flex items-center text-xs font-semibold text-brand-primaryGold uppercase tracking-wider">
                    Full Support Promised
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bottom Call to Action banner */}
          <div className="text-center bg-brand-deepGreen/10 rounded-2xl p-8 border border-brand-primaryGold/20 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <h4 className="font-heading text-xl md:text-2xl font-bold text-brand-darkGreen mb-1">
                Ready to start your international career?
              </h4>
              <p className="text-brand-darkText/75 text-sm">
                Speak with our consultants today to check your country eligibility and registration fees.
              </p>
            </div>
            <button 
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="whitespace-nowrap inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-brand-deepGreen hover:bg-brand-darkGreen rounded-lg transition-all duration-300 shadow-md hover:shadow-lg shrink-0"
            >
              DISCUSS YOUR CAREER
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}


