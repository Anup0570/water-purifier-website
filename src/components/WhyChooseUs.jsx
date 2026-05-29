import { motion } from 'framer-motion'
import { Clock, Zap, MapPin, Search } from 'lucide-react'

const features = [
  {
    icon: <Clock size={32} />,
    title: "On-Time Service",
    desc: "We value your time. Guaranteed visit within the promised window."
  },
  {
    icon: <Zap size={32} />,
    title: "Quick Resolution",
    desc: "Most issues fixed on the first visit with genuine spare parts."
  },
  {
    icon: <MapPin size={32} />,
    title: "Locally Trusted",
    desc: "Deep roots in Coimbatore, providing reliable service for years."
  },
  {
    icon: <Search size={32} />,
    title: "Transparent Pricing",
    desc: "No hidden costs. Clear upfront diagnosis and pricing."
  }
]

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-poppins font-bold text-slate-800 mb-4"
          >
            Why Choose Us?
          </motion.h2>
          <div className="h-1 w-24 bg-brand-aqua mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-lg shadow-slate-200/50 flex flex-col items-center text-center group transition-all hover:bg-white hover:border-brand-aqua/30"
            >
              <div className="w-16 h-16 rounded-full bg-brand-aqua/10 text-brand-blue flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{feat.title}</h3>
              <p className="text-slate-600">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
