import { useContext } from 'react'
import { PaymentModalContext } from '@/context/paymentModalContext'

export function usePaymentModal() {
  const ctx = useContext(PaymentModalContext)
  if (!ctx) {
    throw new Error('usePaymentModal must be used within a PaymentModalProvider')
  }
  return ctx
}
