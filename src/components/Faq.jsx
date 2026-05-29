import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "What is the difference between RO, UV, and UF technologies?",
    answer: "RO (Reverse Osmosis) uses a membrane to remove dissolved solids (TDS) and heavy metals. UV (Ultraviolet) uses UV rays to deactivate bacteria and viruses, neutralizing them. UF (Ultrafiltration) uses hollow fiber membranes to filter out suspended particles. Our purifiers combine these technologies to ensure complete water safety."
  },
  {
    question: "How often should I replace the filters in my water purifier?",
    answer: "Generally, sediment and pre-carbon filters should be replaced every 6 to 12 months, and the RO membrane every 1.5 to 2 years, depending on your daily usage and the hardness (TDS) of the input water. Our systems feature intelligent indicators, or you can sign up for our AMC to get automated alerts."
  },
  {
    question: "Do you provide free installation for new purchases?",
    answer: "Yes, we provide free standard installation within 24 to 48 hours for all new water purifier purchases. Our certified technicians will handle the fitting, connect the pipes, perform plumbing diagnostic checks, and test the output water TDS levels."
  },
  {
    question: "What is covered under the Annual Maintenance Contract (AMC)?",
    answer: "Our AMC plans are comprehensive. They cover periodic maintenance visits, free replacements of sediment and carbon filters, unlimited repair calls, and coverage for major electrical parts such as the booster pump, SMPS power supply, and SV valve."
  },
  {
    question: "How do I know which water purifier is right for my home?",
    answer: "The ideal system depends on your input water source. Municipal corporation water generally has low TDS and might only need UV/UF filtration. Borewell or tanker water has high TDS, requiring an RO purifier. We offer a free, no-obligation doorstep water TDS test to help you choose."
  }
]

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null)

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-aqua/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[800px] w-[94%] mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-poppins font-bold text-slate-800 mb-4"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
          <div className="h-1 w-24 bg-brand-aqua mx-auto rounded-full" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                  isOpen ? 'border-brand-aqua bg-slate-50/55' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-lg text-slate-800 pr-4">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                      isOpen ? 'border-brand-aqua text-brand-blue bg-brand-aqua/10' : 'border-slate-200 text-slate-500'
                    }`}
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100/50 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Faq
