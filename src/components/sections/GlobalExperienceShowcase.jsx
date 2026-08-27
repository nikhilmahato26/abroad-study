import React, { useState } from 'react'
import { 
  Briefcase, 
  GraduationCap, 
  Play, 
  Sparkles, 
  Building2, 
  MapPin, 
  ExternalLink,
  X,
  CheckCircle2,
  ArrowRight
} from 'lucide-react'

export default function GlobalExperienceShowcase() {
  const [activeTab, setActiveTab] = useState('all')
  const [activeVideoModal, setActiveVideoModal] = useState(null)

  const mediaItems = [
    {
      id: 1,
      type: 'image',
      category: 'jobs',
      title: 'European Logistics & Warehouse Hub',
      location: 'Rotterdam, Netherlands',
      description: 'Modern logistics fulfillment center featuring automated sorting, digital inventory management, and diverse international staff.',
      image: '/media/warehouse-logistics.jpg',
      badge: 'Warehouse & Logistics',
      stats: 'High Placement Demand'
    },
    {
      id: 2,
      type: 'image',
      category: 'education',
      title: 'Historic & Modern University Campus',
      location: 'United Kingdom / Europe',
      description: 'World-renowned campus blending historic collegiate heritage with modern high-tech research libraries.',
      image: '/media/university-campus.jpg',
      badge: 'Top Tier Universities',
      stats: 'Top Ranked Programs'
    },
    {
      id: 3,
      type: 'image',
      category: 'jobs',
      title: 'Multinational Corporate Offices',
      location: 'Frankfurt & London',
      description: 'Dynamic multinational corporate headquarters hosting global consulting, finance, IT, and management professionals.',
      image: '/media/corporate-company.jpg',
      badge: 'Corporate & Companies',
      stats: 'Career Growth'
    },
    {
      id: 4,
      type: 'image',
      category: 'education',
      title: 'International Student Study Hubs',
      location: 'Germany & Canada',
      description: 'Sunlit modern academic libraries and collaborative spaces designed for global student research and study groups.',
      image: '/media/university-students.jpg',
      badge: 'Student Experience',
      stats: '100% Student Support'
    },
    {
      id: 5,
      type: 'image',
      category: 'jobs',
      title: 'Modern Agrotech & Greenhouses',
      location: 'Denmark & Poland',
      description: 'Advanced agricultural and greenhouse facilities utilizing automated climate control and hydroponic production.',
      image: '/media/farm-agriculture.jpg',
      badge: 'Farms & Agriculture',
      stats: 'Continuous Hiring'
    }
  ]

  const videoTours = [
    {
      id: 'v1',
      title: 'A Day in the Life: Working in Europe & Job Settlement',
      category: 'jobs',
      duration: '3:45 min',
      thumbnail: '/media/warehouse-logistics.jpg',
      location: 'Germany & Poland',
      description: 'Follow our candidates through arrival, workplace orientation, and settlement in top warehouses and corporate centers.',
      videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ' // placeholder embed
    },
    {
      id: 'v2',
      title: 'Campus Tour: Top Universities & Student Life Abroad',
      category: 'education',
      duration: '4:20 min',
      thumbnail: '/media/university-campus.jpg',
      location: 'UK & Canada',
      description: 'Explore campus facilities, student accommodations, international libraries, and community events.',
      videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'
    }
  ]

  const filteredItems = activeTab === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.category === activeTab)

  return (
    <section id="global-showcase" className="py-24 bg-white relative overflow-hidden">
      {/* Background graphic elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primaryGold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-deepGreen/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primaryGold/10 border border-brand-primaryGold/30 mb-4">
            <Sparkles className="w-4 h-4 text-brand-primaryGold" />
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-xs sm:text-sm">
              Global Life & Workplace Gallery
            </span>
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-5 leading-tight">
            Experience Life, Jobs & Universities Abroad
          </h2>
          
          <p className="text-brand-darkText/80 text-lg leading-relaxed">
            Take a visual tour of the premier universities, modern corporate offices, high-tech warehouses, and agricultural facilities where our candidates study and work.
          </p>
          <div className="w-24 h-1 bg-brand-primaryGold mx-auto rounded-full mt-6" />
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === 'all'
                ? 'bg-brand-deepGreen text-white shadow-md'
                : 'bg-brand-cream text-brand-darkText hover:bg-brand-primaryGold/20 border border-brand-lightGold/30'
            }`}
          >
            All Experiences
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === 'jobs'
                ? 'bg-brand-deepGreen text-white shadow-md'
                : 'bg-brand-cream text-brand-darkText hover:bg-brand-primaryGold/20 border border-brand-lightGold/30'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Jobs, Warehouses & Companies
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === 'education'
                ? 'bg-brand-deepGreen text-white shadow-md'
                : 'bg-brand-cream text-brand-darkText hover:bg-brand-primaryGold/20 border border-brand-lightGold/30'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Universities & Campuses
          </button>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-brand-lightGold/30 shadow-md hover:shadow-2xl transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-darkGreen/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-brand-deepGreen/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20">
                    {item.badge}
                  </div>

                  {/* Location Pin */}
                  <div className="absolute bottom-4 left-4 text-white flex items-center gap-1.5 text-xs font-medium bg-black/40 backdrop-blur-sm px-3 py-1 rounded-md">
                    <MapPin className="w-3.5 h-3.5 text-brand-primaryGold shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-brand-darkGreen mb-2 group-hover:text-brand-deepGreen transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-brand-darkText/75 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 border-t border-brand-lightGold/10 flex items-center justify-between mt-auto">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primaryGold">
                  <CheckCircle2 className="w-4 h-4" />
                  {item.stats}
                </span>
                <button
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="text-xs font-bold text-brand-deepGreen hover:text-brand-primaryGold flex items-center gap-1 transition-colors"
                >
                  Inquire Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Video Tour Feature Cards */}
        <div className="bg-brand-cream rounded-3xl p-8 md:p-12 border border-brand-primaryGold/30 shadow-lg">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2 block">
              Virtual Guided Overview
            </span>
            <h3 className="font-heading text-3xl font-bold text-brand-darkGreen">
              Video Spotlights & Candidate Journeys
            </h3>
            <p className="text-brand-darkText/75 text-sm sm:text-base mt-2">
              Watch detailed overviews of study and work environments abroad.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {videoTours.map((video) => (
              <div 
                key={video.id}
                className="bg-white rounded-2xl overflow-hidden border border-brand-lightGold/20 shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col md:flex-row"
              >
                <div className="relative md:w-5/12 aspect-[16/10] md:aspect-auto overflow-hidden">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-brand-darkGreen/40 flex items-center justify-center">
                    <button 
                      onClick={() => setActiveVideoModal(video)}
                      className="w-12 h-12 rounded-full bg-brand-primaryGold text-brand-darkGreen flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
                      aria-label="Play video"
                    >
                      <Play className="w-5 h-5 ml-0.5 fill-current" />
                    </button>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded font-medium">
                    {video.duration}
                  </span>
                </div>

                <div className="p-6 md:w-7/12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primaryGold bg-brand-primaryGold/10 px-2 py-0.5 rounded">
                        {video.category === 'jobs' ? 'Job Settlement' : 'University Tour'}
                      </span>
                      <span className="text-xs text-brand-darkText/60 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-brand-primaryGold" />
                        {video.location}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-base text-brand-darkGreen mb-2 group-hover:text-brand-deepGreen transition-colors">
                      {video.title}
                    </h4>
                    <p className="text-brand-darkText/70 text-xs leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  <button 
                    onClick={() => setActiveVideoModal(video)}
                    className="mt-4 text-xs font-semibold text-brand-deepGreen hover:text-brand-primaryGold inline-flex items-center gap-1.5 pt-3 border-t border-brand-lightGold/10 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Watch Video Showcase
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Modal */}
        {activeVideoModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
              <div className="p-4 bg-brand-darkGreen text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-primaryGold" />
                  <h4 className="font-heading font-bold text-sm sm:text-base truncate">
                    {activeVideoModal.title}
                  </h4>
                </div>
                <button 
                  onClick={() => setActiveVideoModal(null)}
                  className="p-1 rounded-lg hover:bg-white/10 transition-colors text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black mb-4 shadow-inner">
                  <img 
                    src={activeVideoModal.thumbnail} 
                    alt={activeVideoModal.title} 
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-brand-darkGreen/50 flex flex-col items-center justify-center text-white text-center p-6">
                    <div className="w-16 h-16 rounded-full bg-brand-primaryGold text-brand-darkGreen flex items-center justify-center shadow-2xl mb-4 animate-pulse">
                      <Play className="w-7 h-7 ml-1 fill-current" />
                    </div>
                    <p className="font-heading font-bold text-lg md:text-xl text-white mb-2">
                      {activeVideoModal.title}
                    </p>
                    <p className="text-brand-offWhite/80 text-xs sm:text-sm max-w-md">
                      Contact Abroad Planners for personalized counseling and direct video tours of university campuses & partner workplaces.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-left">
                    <p className="text-xs text-brand-darkText/70">
                      Destination Region: <strong className="text-brand-darkGreen">{activeVideoModal.location}</strong>
                    </p>
                    <p className="text-xs text-brand-darkText/70">
                      Visa Guidance: <strong className="text-brand-deepGreen">Pay After Visa Mode Available</strong>
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveVideoModal(null)
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-brand-deepGreen text-white text-sm font-semibold hover:bg-brand-darkGreen transition-colors shadow"
                  >
                    Schedule Free Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}
