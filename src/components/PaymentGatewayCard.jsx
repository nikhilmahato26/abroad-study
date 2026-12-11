import React, { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  IndianRupee,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import { businessData } from '@/data/business'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'

const paymentSchema = z.object({
  fullName: z.string().trim().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,18}$/, { message: 'Please enter a valid phone number.' }),
  email: z.string().trim().email({ message: 'Please enter a valid email address.' }),
  purpose: z.string().min(1, { message: 'Please select a payment purpose.' }),
  amount: z
    .string()
    .trim()
    .refine(
      (val) => {
        const num = Number(val)
        return !Number.isNaN(num) && Number.isFinite(num) && num >= 1 && num <= 10000000
      },
      { message: 'Enter a valid INR amount (minimum ₹1).' }
    ),
  notes: z.string().trim().max(200, { message: 'Reference note must be under 200 characters.' }).optional(),
})

export default function PaymentGatewayCard({ initialValues = null, isModal = false, idPrefix = 'pay' }) {
  const [paymentSummary, setPaymentSummary] = useState(null)
  const { copiedKey, copyText } = useCopyToClipboard()

  const { purposes, razorpayMeUrl, handle } = businessData.payment

  const purposeLabels = useMemo(
    () => Object.fromEntries(purposes.map((item) => [item.value, item.label])),
    [purposes]
  )

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      fullName: initialValues?.fullName || '',
      phone: initialValues?.phone || '',
      email: initialValues?.email || '',
      purpose: initialValues?.purpose || '',
      amount: initialValues?.amount ? String(initialValues.amount) : '',
      notes: initialValues?.notes || '',
    },
  })

  const selectedPurpose = useWatch({ control, name: 'purpose' })
  const enteredAmount = useWatch({ control, name: 'amount' })

  const formattedPreviewAmount = useMemo(() => {
    const parsed = Number(enteredAmount)
    if (!enteredAmount || Number.isNaN(parsed) || parsed < 1) return ''
    return parsed.toLocaleString('en-IN', { maximumFractionDigits: 2 })
  }, [enteredAmount])

  const onSubmit = (data) => {
    const numericAmount = Number(data.amount)
    const formattedAmount = numericAmount.toLocaleString('en-IN', {
      maximumFractionDigits: 2,
    })
    const purposeLabel = purposeLabels[data.purpose] || data.purpose

    setPaymentSummary({
      ...data,
      numericAmount,
      formattedAmount,
      purposeLabel,
    })

    window.open(razorpayMeUrl, '_blank', 'noopener,noreferrer')
  }

  const buildWhatsAppConfirmationUrl = (summary) => {
    const lines = [
      `Hello Abroad Planners! I am making a Razorpay payment via ${razorpayMeUrl}.`,
      `Name: ${summary.fullName}`,
      `Phone: ${summary.phone}`,
      `Email: ${summary.email}`,
      `Purpose: ${summary.purposeLabel}`,
      `Amount: ₹${summary.formattedAmount} INR`,
    ]
    if (summary.notes) {
      lines.push(`Reference / Destination: ${summary.notes}`)
    }
    lines.push('Sharing my payment confirmation for receipt.')
    return `https://wa.me/${businessData.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <div
      className={`bg-white rounded-2xl border border-brand-lightGold/30 relative overflow-hidden ${
        isModal ? 'p-6 sm:p-8' : 'p-6 sm:p-8 shadow-xl'
      }`}
    >
      {/* Payment Handoff View */}
      {paymentSummary ? (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-start gap-4 bg-brand-offWhite border border-brand-primaryGold/30 rounded-xl p-5">
            <CheckCircle2 className="w-8 h-8 text-brand-deepGreen shrink-0 mt-0.5" />
            <div>
              <h4 className="font-heading text-xl font-bold text-brand-darkGreen">
                Complete Payment on Razorpay
              </h4>
              <p className="text-sm text-brand-darkText/75 mt-1">
                Enter <strong className="text-brand-darkGreen">₹{paymentSummary.formattedAmount}</strong> on the official Razorpay page ({handle}) opened in a new tab.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-brand-lightGold/30 bg-brand-cream/60 p-5 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-brand-lightGold/20">
              <span className="text-brand-darkText/70">Amount to Enter</span>
              <div className="flex items-center gap-2">
                <span className="font-heading text-xl font-bold text-brand-darkGreen">
                  ₹{paymentSummary.formattedAmount}
                </span>
                <button
                  type="button"
                  onClick={() => copyText(String(paymentSummary.numericAmount), 'amount')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-white border border-brand-lightGold/40 text-brand-darkGreen hover:bg-brand-primaryGold/10 transition-colors cursor-pointer"
                >
                  {copiedKey === 'amount' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand-deepGreen" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Amount
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-brand-darkText/70">Applicant</span>
              <span className="font-medium text-brand-darkText text-right">{paymentSummary.fullName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-brand-darkText/70">Purpose</span>
              <span className="font-medium text-brand-darkText text-right">{paymentSummary.purposeLabel}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-brand-darkText/70">Contact</span>
              <span className="font-medium text-brand-darkText text-right">{paymentSummary.phone}</span>
            </div>
            {paymentSummary.notes && (
              <div className="flex justify-between gap-4">
                <span className="text-brand-darkText/70">Reference</span>
                <span className="font-medium text-brand-darkText text-right">{paymentSummary.notes}</span>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <a
              href={razorpayMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-deepGreen hover:bg-brand-darkGreen text-white h-12 px-5 text-sm sm:text-base font-semibold transition-colors shadow-md"
            >
              OPEN RAZORPAY ({handle})
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={buildWhatsAppConfirmationUrl(paymentSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primaryGold hover:bg-[#d4ac2e] text-brand-darkGreen h-11 px-5 text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              SHARE PAYMENT DETAILS ON WHATSAPP
            </a>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-brand-darkText/70">
            <button
              type="button"
              onClick={() => setPaymentSummary(null)}
              className="font-medium text-brand-deepGreen hover:text-brand-primaryGold underline underline-offset-4 cursor-pointer"
            >
              Edit payment details
            </button>
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-brand-primaryGold" />
              Processed securely on Razorpay
            </span>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primaryGold/10 border border-brand-primaryGold/30 text-brand-darkGreen text-xs font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-primaryGold" />
              Razorpay Verified Merchant ({handle})
            </div>
            <h3 className="font-heading text-2xl font-bold text-brand-darkGreen mb-1.5">
              Pay Fee Securely
            </h3>
            <p className="text-brand-darkText/70 text-sm">
              Enter your details and custom INR amount, then complete payment securely via Razorpay.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor={`${idPrefix}-fullName`} className="text-sm font-medium text-brand-darkText">
                  Full Name
                </label>
                <Input
                  id={`${idPrefix}-fullName`}
                  placeholder="Enter your full name"
                  aria-invalid={!!errors.fullName}
                  {...register('fullName')}
                  className="h-10 border-brand-lightGold/40 focus-visible:ring-brand-primaryGold"
                />
                {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`${idPrefix}-phone`} className="text-sm font-medium text-brand-darkText">
                  Phone Number
                </label>
                <Input
                  id={`${idPrefix}-phone`}
                  type="tel"
                  placeholder="+91 98765 43210"
                  aria-invalid={!!errors.phone}
                  {...register('phone')}
                  className="h-10 border-brand-lightGold/40 focus-visible:ring-brand-primaryGold"
                />
                {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor={`${idPrefix}-email`} className="text-sm font-medium text-brand-darkText">
                  Email Address
                </label>
                <Input
                  id={`${idPrefix}-email`}
                  type="email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  {...register('email')}
                  className="h-10 border-brand-lightGold/40 focus-visible:ring-brand-primaryGold"
                />
                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`${idPrefix}-purpose`} className="text-sm font-medium text-brand-darkText">
                  Payment Purpose
                </label>
                <Select
                  value={selectedPurpose ?? ''}
                  onValueChange={(value) => setValue('purpose', value, { shouldValidate: true })}
                >
                  <SelectTrigger
                    id={`${idPrefix}-purpose`}
                    aria-invalid={!!errors.purpose}
                    className="w-full !h-10 border-brand-lightGold/40 focus-visible:ring-brand-primaryGold"
                  >
                    <SelectValue>
                      {(val) => purposeLabels[val] || 'Select payment purpose'}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {purposes.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.purpose && <p className="text-red-500 text-xs">{errors.purpose.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor={`${idPrefix}-amount`} className="text-sm font-medium text-brand-darkText">
                  Amount (INR)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-brand-darkGreen pointer-events-none flex items-center">
                    <IndianRupee className="w-4 h-4" />
                  </span>
                  <Input
                    id={`${idPrefix}-amount`}
                    type="number"
                    min="1"
                    step="any"
                    inputMode="decimal"
                    placeholder="Enter INR amount"
                    aria-invalid={!!errors.amount}
                    {...register('amount')}
                    className="h-10 pl-8 pr-12 border-brand-lightGold/40 focus-visible:ring-brand-primaryGold font-medium"
                  />
                  <span className="absolute right-3 text-xs font-semibold text-brand-darkText/50 pointer-events-none">
                    INR
                  </span>
                </div>
                {errors.amount && <p className="text-red-500 text-xs">{errors.amount.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`${idPrefix}-notes`} className="text-sm font-medium text-brand-darkText">
                  Destination / Ref (Optional)
                </label>
                <Input
                  id={`${idPrefix}-notes`}
                  placeholder="e.g. Poland Job Visa"
                  aria-invalid={!!errors.notes}
                  {...register('notes')}
                  className="h-10 border-brand-lightGold/40 focus-visible:ring-brand-primaryGold"
                />
                {errors.notes && <p className="text-red-500 text-xs">{errors.notes.message}</p>}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-brand-deepGreen hover:bg-brand-darkGreen text-white h-12 text-sm sm:text-base font-semibold mt-2 cursor-pointer"
            >
              <Lock className="w-4 h-4 mr-2" />
              {formattedPreviewAmount
                ? `PROCEED TO PAY ₹${formattedPreviewAmount} VIA RAZORPAY`
                : 'PROCEED TO RAZORPAY PAYMENT'}
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-brand-darkText/65">
              <span>UPI • Cards • NetBanking • Wallets</span>
              <a
                href={razorpayMeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-deepGreen hover:text-brand-primaryGold underline underline-offset-4"
              >
                Direct link: razorpay.me/{handle}
              </a>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
