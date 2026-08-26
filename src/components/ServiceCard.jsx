import React from 'react'
import { ArrowRight, Briefcase, GraduationCap, Globe2, Compass } from 'lucide-react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

const iconMap = {
  'job-visa': Briefcase,
  'education-visa': GraduationCap,
  'career-consulting': Compass,
  'study-abroad': Globe2,
}

const serviceTargetMap = {
  'job-visa': 'job-visa',
  'education-visa': 'education-visa',
  'career-consulting': 'job-visa',
  'study-abroad': 'education-visa',
}

export default function ServiceCard({ service }) {
  const Icon = iconMap[service.id] || Globe2

  const scrollToSection = (targetId) => {
    const element = document.getElementById(targetId)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <Card className="group h-full bg-white hover:shadow-xl transition-all duration-300 border-t-4 border-t-transparent hover:border-t-brand-primaryGold overflow-hidden rounded-xl">
      <CardHeader className="space-y-4 pb-4">
        <div className="w-12 h-12 rounded-lg bg-brand-cream flex items-center justify-center group-hover:bg-brand-primaryGold/10 transition-colors">
          <Icon className="w-6 h-6 text-brand-deepGreen group-hover:text-brand-primaryGold transition-colors" />
        </div>
        <CardTitle className="font-heading text-xl text-brand-darkGreen group-hover:text-brand-deepGreen transition-colors">
          {service.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-brand-darkText/70 text-base leading-relaxed">
          {service.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="pt-2 pb-6">
        <button
          onClick={() => scrollToSection(serviceTargetMap[service.id] || 'contact')}
          className="inline-flex items-center text-brand-deepGreen font-medium hover:text-brand-primaryGold transition-colors text-sm group/link cursor-pointer"
        >
          Explore Service
          <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
        </button>
      </CardFooter>
    </Card>
  )
}
