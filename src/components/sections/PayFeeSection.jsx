import React from 'react'
import {
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react'
import { businessData } from '@/data/business'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import PaymentGatewayCard from '@/components/PaymentGatewayCard'

export default function PayFeeSection() {
  const { copiedKey, copyText } = useCopyToClipboard()
  const { razorpayMeUrl, handle } = businessData.payment
  const copiedLink = copiedKey === 'link'

  const paymentMethods = [
    { icon: Smartphone, label: 'UPI (GPay, PhonePe, Paytm)' },
    { icon: CreditCard, label: 'Debit & Credit Cards' },
    { icon: Wallet, label: 'NetBanking & Wallets' },
  ]

  const steps = [
    'Fill in your applicant details and the agreed INR amount.',
    'Click proceed to open the official Razorpay link and enter the amount.',
    'Share your payment confirmation on WhatsApp for immediate receipt.',
  ]

  return (
    <section id="pay-fee" className="py-24 bg-brand-offWhite relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Merchant Trust Info & Direct Razorpay.me Link */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-brand-primaryGold font-semibold tracking-wider uppercase text-sm mb-3 block">
                Online Fee Payment
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-darkGreen mb-5 leading-tight">
                Pay Registration or Consultation Fee
              </h2>
              <p className="text-brand-darkText/80 text-base sm:text-lg leading-relaxed">
                Pay your nominal country registration fee, consultation fee, or post-visa settlement payment securely via Razorpay.
              </p>
            </div>

            {/* Official Razorpay Link Card */}
            <div className="bg-white rounded-2xl p-6 border border-brand-primaryGold/30 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-brand-deepGreen/10 text-brand-deepGreen">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-base text-brand-darkGreen">
                      Official Razorpay Handle
                    </p>
                    <p className="text-xs text-brand-darkText/65">
                      {razorpayMeUrl}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-brand-primaryGold/15 text-brand-darkGreen text-xs font-semibold">
                  {handle}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={razorpayMeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand-deepGreen hover:bg-brand-darkGreen text-white text-sm font-semibold transition-colors"
                >
                  Pay Direct on Razorpay
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => copyText(razorpayMeUrl, 'link')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-brand-lightGold/50 bg-brand-cream hover:bg-brand-primaryGold/15 text-brand-darkGreen text-sm font-medium transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-brand-deepGreen" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Link
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Accepted Payment Modes */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-darkText/60">
                Supported Payment Methods
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <div
                      key={method.label}
                      className="flex items-center gap-3 bg-white/80 px-4 py-3 rounded-xl border border-brand-lightGold/20 text-sm font-medium text-brand-darkText"
                    >
                      <Icon className="w-4 h-4 text-brand-primaryGold shrink-0" />
                      <span>{method.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Simple 3-step guide */}
            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-darkText/60">
                How It Works
              </p>
              <ol className="space-y-2 text-sm text-brand-darkText/80">
                {steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-brand-deepGreen text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Payment Form */}
          <div className="lg:col-span-7">
            <PaymentGatewayCard idPrefix="section-pay" />
          </div>
        </div>
      </div>
    </section>
  )
}
