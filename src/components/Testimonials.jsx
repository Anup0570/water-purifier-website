import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: "Arun Kumar",
    location: "Ganapathy, Coimbatore",
    text: "The service is outstanding! I booked an installation and they showed up within 2 hours. The technician was polite and left the kitchen spotless.",
  },
  {
    name: "Priya Darshini",
    location: "Saibaba Colony",
    text: "I used the AI scan tool, and it was so helpful in deciding where to put the purifier. The water tastes incredible now, totally recommend Sri Aqua Kavery.",
  },
  {
    name: "Suresh Menon",
    location: "RS Puram",
    text: "Their AMC plan is a lifesaver. I never have to remember when to change filters; they call me proactively and get it done.",
  }
]

const Testimonials = () => {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-24 bg-brand-blue/5 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <Quote size={120} className="absolute top-0 left-1/2 -translate-x-1/2 text-brand-aqua/10 -z-10" />
        
        <h2 className="text-4xl font-poppins font-bold text-slate-800 mb-16">
          Loved by Coimbatore
        </h2>

        <div className="relative min-h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="text-2xl md:text-3xl font-medium text-slate-700 italic mb-8 leading-relaxed">
                "{testimonials[current].text}"
              </p>
              <div>
                <h4 className="text-xl font-bold text-brand-blue">{testimonials[current].name}</h4>
                <p className="text-slate-500">{testimonials[current].location}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-slate-600 hover:text-brand-blue hover:scale-110 transition-all border border-slate-100"
          >
            <ChevronLeft />
          </button>
          
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all ${i === current ? 'w-8 bg-brand-aqua' : 'w-2 bg-slate-300'}`} />
            ))}
          </div>

          <button 
            onClick={next}
            className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-slate-600 hover:text-brand-blue hover:scale-110 transition-all border border-slate-100"
          >
            <ChevronRight />
          </button>
        </div>

      </div>
    </section>
  )
}

export default Testimonials
