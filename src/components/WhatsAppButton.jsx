import React from 'react'
import { MessageCircle } from 'lucide-react'
import { businessData } from '@/data/business'
import { motion } from 'framer-motion'

export default function WhatsAppButton() {
  const handleClick = () => {
    if (businessData.whatsappNumber) {
      const url = `https://wa.me/${businessData.whatsappNumber}?text=${encodeURIComponent(businessData.whatsappMessageTemplate)}`
      window.open(url, '_blank')
    } else {
      alert('WhatsApp number will be available soon.')
    }
  }

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.3 }}
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center p-4 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#1ebd5a] transition-colors focus:outline-none focus:ring-4 focus:ring-[#25D366]/50"
      aria-label="WhatsApp Us"
    >
      <MessageCircle className="w-8 h-8" />
    </motion.button>
  )
}
