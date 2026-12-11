import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowRight, CheckCircle2, CreditCard, Loader2 } from 'lucide-react'
import { usePaymentModal } from '@/hooks/usePaymentModal'

const SERVICE_TO_PAYMENT_PURPOSE = {
  'job-visa': 'job-visa-registration',
  'education-visa': 'education-visa-consultation',
  'study-abroad-counseling': 'education-visa-consultation',
  'visa-documentation-support': 'visa-documentation',
}

const formSchema = z.object({
  fullName: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  service: z.string().min(1, { message: 'Please select a service.' }),
  destination: z.string().optional(),
  message: z.string().optional(),
})

export default function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [lastSubmitted, setLastSubmitted] = useState(null)
  const { openPaymentModal } = usePaymentModal()

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      service: '',
      destination: '',
      message: '',
    },
  })

  const toPaymentPrefill = (values) => ({
    fullName: values.fullName || '',
    phone: values.phone || '',
    email: values.email || '',
    purpose: SERVICE_TO_PAYMENT_PURPOSE[values.service] || '',
    notes: values.destination || '',
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    // Placeholder for actual API submission
    setTimeout(() => {
      setIsSubmitting(false)
      setLastSubmitted(data)
      setIsSuccess(true)
      reset()
      setTimeout(() => setIsSuccess(false), 5000)
    }, 1500)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-brand-lightGold/20 relative overflow-hidden">
      {/* Success Overlay */}
      {isSuccess && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-300">
          <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
          <h3 className="font-heading text-2xl font-bold text-brand-darkGreen mb-2">Request Received!</h3>
          <p className="text-brand-darkText/70">
            Thank you for reaching out. Our consultation team will contact you shortly to discuss your international plans.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button 
              className="bg-brand-deepGreen hover:bg-brand-darkGreen"
              onClick={() => setIsSuccess(false)}
            >
              Submit Another Request
            </Button>
            {lastSubmitted && (
              <Button
                type="button"
                variant="outline"
                className="border-brand-primaryGold text-brand-darkGreen hover:bg-brand-primaryGold/10"
                onClick={() => {
                  setIsSuccess(false)
                  openPaymentModal(toPaymentPrefill(lastSubmitted))
                }}
              >
                <CreditCard className="w-4 h-4 mr-1.5" />
                Pay Registration Fee
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="mb-8">
        <h3 className="font-heading text-2xl font-bold text-brand-darkGreen mb-2">Request a Consultation</h3>
        <p className="text-brand-darkText/70 text-sm">
          Take the first step towards your international journey. Fill out the form and we'll get back to you.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-darkText">Full Name</label>
            <Input 
              placeholder="John Doe" 
              {...register('fullName')}
              className="border-brand-lightGold/30 focus-visible:ring-brand-primaryGold"
            />
            {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName.message}</p>}
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-darkText">Phone Number</label>
            <Input 
              placeholder="+91 98765 43210" 
              {...register('phone')}
              className="border-brand-lightGold/30 focus-visible:ring-brand-primaryGold"
            />
            {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-darkText">Email</label>
            <Input 
              placeholder="john@example.com" 
              {...register('email')}
              className="border-brand-lightGold/30 focus-visible:ring-brand-primaryGold"
            />
            {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-darkText">Service Required</label>
            <Select onValueChange={(value) => setValue('service', value)}>
              <SelectTrigger className="border-brand-lightGold/30 focus:ring-brand-primaryGold">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="job-visa">Job Visa Consulting</SelectItem>
                <SelectItem value="education-visa">Education Visa Consulting</SelectItem>
                <SelectItem value="career-consulting">Career Consulting</SelectItem>
                <SelectItem value="study-abroad-counseling">Study Abroad Counseling</SelectItem>
                <SelectItem value="visa-documentation-support">Visa & Documentation Support</SelectItem>
                <SelectItem value="admissions-assistance">International Admissions Assistance</SelectItem>
                <SelectItem value="education-events">Education Events & Workshops</SelectItem>
                <SelectItem value="pre-departure-settlement">Pre-Departure & Settlement Guidance</SelectItem>
                <SelectItem value="general">General Consultation</SelectItem>
              </SelectContent>
            </Select>
            {errors.service && <p className="text-red-500 text-xs">{errors.service.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-darkText">Preferred Destination (Optional)</label>
          <Input 
            placeholder="e.g. USA, UK, Canada, Australia" 
            {...register('destination')}
            className="border-brand-lightGold/30 focus-visible:ring-brand-primaryGold"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-darkText">Message (Optional)</label>
          <Textarea 
            placeholder="Tell us a brief about your goals..." 
            className="min-h-[100px] border-brand-lightGold/30 focus-visible:ring-brand-primaryGold"
            {...register('message')}
          />
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-brand-deepGreen hover:bg-brand-darkGreen text-white h-12 text-base font-medium mt-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Sending Request...
            </>
          ) : (
            'REQUEST CONSULTATION'
          )}
        </Button>

        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={() => openPaymentModal(toPaymentPrefill(getValues()))}
            className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-brand-deepGreen hover:text-brand-primaryGold transition-colors cursor-pointer"
          >
            <CreditCard className="w-4 h-4" />
            Ready to pay a fee? Pay securely via Razorpay
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  )
}
