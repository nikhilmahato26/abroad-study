import React, { useState, useCallback } from 'react'
import { PaymentModalContext } from '@/context/paymentModalContext'

export function PaymentModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [initialValues, setInitialValues] = useState(null)

  const openPaymentModal = useCallback((prefill = null) => {
    setInitialValues(prefill)
    setIsOpen(true)
  }, [])

  const closePaymentModal = useCallback(() => {
    setIsOpen(false)
  }, [])

  return (
    <PaymentModalContext.Provider
      value={{ isOpen, initialValues, openPaymentModal, closePaymentModal }}
    >
      {children}
    </PaymentModalContext.Provider>
  )
}
