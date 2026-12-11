import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import Home from '@/pages/Home'
import ScrollToTop from '@/components/ScrollToTop'
import PaymentModal from '@/components/PaymentModal'
import { PaymentModalProvider } from '@/context/PaymentModalProvider'

// Placeholder for other pages, linking back to home for now
const Placeholder = ({ title }) => (
  <div className="min-h-[60vh] flex items-center justify-center pt-20">
    <h1 className="font-heading text-4xl text-brand-darkGreen">{title} - Coming Soon</h1>
  </div>
)

export default function App() {
  return (
    <PaymentModalProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<Placeholder title="About" />} />
              <Route path="/services" element={<Placeholder title="Services" />} />
              <Route path="/job-visa" element={<Placeholder title="Job Visa" />} />
              <Route path="/education-visa" element={<Placeholder title="Education Visa" />} />
              <Route path="/locations" element={<Placeholder title="Locations" />} />
              <Route path="/contact" element={<Placeholder title="Contact" />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </div>
          <WhatsAppButton />
          <PaymentModal />
          <Footer />
        </div>
      </Router>
    </PaymentModalProvider>
  )
}
