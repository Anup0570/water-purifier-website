import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    title: "Pure Water, Healthy Life",
    desc: "Experience pristine hydration with Coimbatore's most trusted water purification experts.",
    cta: "Book Service",
    href: "#book",
    bg: "bg-gradient-to-r from-brand-blue/90 to-brand-aqua/80",
    img: "/assets/clean_water_splash_1775493726136.png"
  },
  {
    id: 2,
    title: "Advanced Water Purification",
    desc: "RO + UV + UF technology with alkaline infusion for mineral-rich safe water.",
    cta: "Explore Products",
    href: "#products",
    bg: "bg-gradient-to-br from-brand-dark/90 to-brand-blue/90",
    img: "/assets/water_purifier_product_1775493653527.png"
  },
  {
    id: 3,
    title: "Fast & Reliable Service",
    desc: "24/7 support with 60-minute doorstep resolution anywhere in Coimbatore.",
    cta: "Call Now",
    href: "tel:+919876543210",
    bg: "bg-gradient-to-r from-[#0a192f]/90 to-brand-green/80",
    img: "/assets/clean_water_splash_1775493726136.png"
  },
  {
    id: 4,
    title: "Scan Your Kitchen",
    desc: "Use our AI tool to find the perfect placement for your new water purifier.",
    cta: "Try Feature",
    href: "#scan",
    bg: "bg-gradient-to-l from-brand-blue/90 to-brand-dark/90",
    img: "/assets/kitchen_interior_1775493780065.png"
  }
]

const Hero = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      <AnimatePresence mode='wait'>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].img})` }}
          />
          {/* Gradient Overlay based on logo colors */}
          <div className={`absolute inset-0 ${slides[current].bg} mix-blend-multiply`} />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <AnimatePresence mode='wait'>
            <motion.h1
              key={`title-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-poppins font-bold text-white mb-6 leading-tight"
            >
              {slides[current].title}
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode='wait'>
            <motion.p
              key={`desc-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-slate-200 mb-10 font-light"
            >
              {slides[current].desc}
            </motion.p>
          </AnimatePresence>

          <AnimatePresence mode='wait'>
            <motion.div
              key={`cta-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <a
                href={slides[current].href}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-brand-blue rounded-full font-semibold text-lg overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
              >
                <span className="relative z-10">{slides[current].cta}</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-brand-aqua transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 z-0 opacity-20" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
              current === idx ? 'w-10 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
