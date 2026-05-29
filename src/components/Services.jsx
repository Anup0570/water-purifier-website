import { motion } from 'framer-motion'
import { Wrench, Settings, ClipboardCheck, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: <Settings size={32} />,
    title: "Smart Installation",
    desc: "Aesthetic, leak-proof fitting by certified professionals ensuring perfect interior harmony.",
    color: "from-blue-500 to-brand-blue"
  },
  {
    icon: <Wrench size={32} />,
    title: "Repair & Servicing",
    desc: "Fast, 60-minute doorstep diagnostics and seamless repair for uninterrupted pure water.",
    color: "from-teal-400 to-brand-aqua"
  },
  {
    icon: <DropletIcon />,
    title: "Filter Replacement",
    desc: "Genuine spare parts and authentic multi-stage filters replaced right on time.",
    color: "from-brand-green to-emerald-600"
  },
  {
    icon: <ClipboardCheck size={32} />,
    title: "AMC Plans",
    desc: "Worry-free comprehensive annual maintenance covering all parts, filters, and visits.",
    color: "from-indigo-500 to-purple-600"
  }
]

function DropletIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
    </svg>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-aqua/5 to-transparent skew-x-12" />

      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-poppins font-bold text-slate-800 mb-4"
          >
            Premium Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Complete lifecycle management to ensure your water purifier performs flawlessly day in and day out.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((srv, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-8 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent z-0" />
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${srv.color} mb-6 shadow-lg transform group-hover:rotate-6 transition-transform`}>
                  {srv.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{srv.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{srv.desc}</p>
                <a href="#book" className="inline-flex items-center text-brand-blue font-semibold group-hover:text-brand-aqua transition-colors">
                  Learn more <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
