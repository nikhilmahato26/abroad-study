import React, { useEffect } from 'react'
import { X, ShieldCheck } from 'lucide-react'
import { usePaymentModal } from '@/hooks/usePaymentModal'
import PaymentGatewayCard from '@/components/PaymentGatewayCard'

export default function PaymentModal() {
  const { isOpen, initialValues, closePaymentModal } = usePaymentModal()

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closePaymentModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closePaymentModal])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-darkGreen/75 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      onClick={closePaymentModal}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-brand-cream shadow-2xl border border-brand-primaryGold/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-brand-darkGreen text-white border-b border-brand-primaryGold/30 rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-brand-primaryGold shrink-0" />
            <div>
              <h2 id="payment-modal-title" className="font-heading text-lg font-bold leading-tight">
                Abroad Planners Payment Gateway
              </h2>
              <p className="text-xs text-brand-offWhite/75">
                Secured by Razorpay
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closePaymentModal}
            aria-label="Close payment modal"
            className="p-1.5 rounded-lg text-brand-offWhite/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <PaymentGatewayCard
            isModal
            initialValues={initialValues}
            idPrefix="modal-pay"
          />
        </div>
      </div>
    </div>
  )
}
