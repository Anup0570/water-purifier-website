import React from 'react'
import { motion } from 'framer-motion'
import { Home, Building2, Factory, Droplets, Check } from 'lucide-react'

const categories = [
  {
    icon: <Home size={28} />,
    title: "Home RO Purifiers",
    desc: "Sleek, intelligent wall-mounted or counter-top purifiers designed for family kitchens.",
    specs: ["Mineral RO Technology", "7-stage filtration", "Smart LED Indicators"],
    color: "from-blue-500 to-brand-blue",
    cta: "Explore Home RO",
    link: "/products"
  },
  {
    icon: <Building2 size={28} />,
    title: "Commercial RO Plants",
    desc: "High-capacity purification systems perfect for offices, schools, and restaurants.",
    specs: ["25 LPH to 250 LPH", "Automated operation", "Cost-effective servicing"],
    color: "from-teal-400 to-brand-aqua",
    cta: "Request Demo",
    link: "#book"
  },
  {
    icon: <Factory size={28} />,
    title: "Industrial RO Plants",
    desc: "Heavy-duty custom water treatment plants for factories and manufacturing processes.",
    specs: ["500 LPH to 10,000 LPH", "Custom skid mounting", "Pre & Post treatment"],
    color: "from-indigo-500 to-purple-600",
    cta: "Get Custom Quote",
    link: "#book"
  },
  {
    icon: <Droplets size={28} />,
    title: "Water Softeners",
    desc: "Advanced hard-water softeners that protect your home, skin, and appliances.",
    specs: ["No electricity required", "Automatic regeneration", "Premium resin filter"],
    color: "from-brand-green to-emerald-600",
    cta: "View Softeners",
    link: "#book"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const Categories = () => {
  return (
    <section id="categories" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-slate-50/50 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-aqua/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-green/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-poppins font-bold text-slate-800 mb-4"
          >
            Purification <span className="text-gradient">Solutions</span>
          </motion.h2>
          <div className="h-1 w-24 bg-brand-aqua mx-auto rounded-full mb-6" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            We provide specialized water filtration solutions designed to meet residential, commercial, and industrial requirements.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col group transition-all duration-300 hover:shadow-2xl hover:border-brand-aqua/30 relative overflow-hidden"
            >
              <div className="relative z-10 flex flex-col h-full">
                {/* Icon wrapper */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${cat.color} mb-6 shadow-md transform group-hover:rotate-6 transition-transform duration-300`}>
                  {cat.icon}
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-blue transition-colors">
                  {cat.title}
                </h3>
                
                <p className="text-sm text-slate-500 mb-6 leading-relaxed flex-grow">
                  {cat.desc}
                </p>

                {/* Features/Specs */}
                <ul className="space-y-2 mb-8 border-t border-slate-100 pt-6">
                  {cat.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <Check size={14} className="text-brand-green flex-shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {/* Action button */}
                <a 
                  href={cat.link}
                  className="block w-full py-3 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold text-center transition-all group-hover:bg-gradient-to-r group-hover:from-brand-blue group-hover:to-brand-aqua group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-brand-aqua/30"
                >
                  {cat.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Categories
