import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, PhoneCall } from 'lucide-react'

const BookingForm = () => {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
      e.target.reset()
      setTimeout(() => setStatus('idle'), 5000)
    }, 2000)
  }

  return (
    <section id="book" className="py-24 bg-white relative">
      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 bg-slate-50 rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
          
          {/* Left panel */}
          <div className="lg:col-span-2 bg-gradient-to-br from-brand-blue to-brand-dark p-10 text-white relative flex flex-col justify-between">
            <div className="absolute inset-0 bg-[url('/assets/clean_water_splash_1775493726136.png')] bg-cover opacity-10 mix-blend-overlay" />
            
            <div className="relative z-10">
              <h2 className="text-3xl font-poppins font-bold mb-4">Ready for Pure Water?</h2>
              <p className="text-slate-300 mb-8">
                Fill out the form to request a free demonstration or book a service appointment. Our team responds within minutes.
              </p>
            </div>

            <div className="relative z-10 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <h3 className="font-bold text-xl mb-2 flex items-center gap-2">
                <PhoneCall size={20} className="text-brand-aqua" />
                Emergency Repair?
              </h3>
              <p className="text-slate-300 text-sm mb-4">Don't want to fill a form? Call us directly for immediate assistance.</p>
              <a href="tel:+919876543210" className="block w-full py-3 bg-brand-green text-center font-bold rounded-xl hover:bg-green-400 transition-colors">
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-3 p-10 relative">
            <h3 className="text-2xl font-bold text-slate-800 mb-8">Service Request Form</h3>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[300px]"
                >
                  <CheckCircle2 size={64} className="text-green-500 mb-4" />
                  <h4 className="text-2xl font-bold mb-2">Request Submitted!</h4>
                  <p>Thank you. Our support executive will call you shortly to confirm your slot.</p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                      <input required type="text" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-aqua focus:border-transparent transition-shadow" placeholder="e.g. Rajesh Kumar" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                      <input required type="tel" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-aqua focus:border-transparent transition-shadow" placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Address / Area</label>
                    <input required type="text" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-aqua focus:border-transparent transition-shadow" placeholder="Enter full address in Coimbatore" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Service Required</label>
                    <select required className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-aqua focus:border-transparent transition-shadow appearance-none">
                      <option value="">Select an option</option>
                      <option value="buy">Buy New Purifier (Free Demo)</option>
                      <option value="service">Regular Servicing</option>
                      <option value="repair">Repair / Fix Issue</option>
                      <option value="filter">Filter Replacement</option>
                      <option value="amc">AMC Enquiry</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all ${
                      status === 'loading' ? 'bg-slate-400 cursor-not-allowed' : 'bg-brand-blue hover:bg-brand-aqua shadow-lg hover:shadow-brand-aqua/40'
                    }`}
                  >
                    {status === 'loading' ? 'Submitting...' : 'Submit Request'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookingForm
