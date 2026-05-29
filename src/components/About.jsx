import { motion } from 'framer-motion'
import { ShieldCheck, Award, ThumbsUp } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-full bg-gradient-to-tr from-brand-blue/20 to-brand-green/20 absolute -z-10 -inset-4 blur-3xl" />
            <img 
              src="/assets/water_purifier_product_1775493653527.png" 
              alt="Water Purifier Quality" 
              className="w-full object-contain filter drop-shadow-2xl float-anim"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-poppins font-bold text-slate-800 mb-6">
              Excellence in <span className="text-gradient">Water Purification</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Sri Aqua Kavery is Coimbatore's premier water purifier sales and service provider. 
              We bring cutting-edge RO + UV + UF technology into your kitchen, ensuring that your 
              family receives 100% safe, mineral-rich drinking water every single day.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-aqua/10 rounded-xl text-brand-blue">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-slate-800">100% Safe</h4>
                  <p className="text-slate-600 mt-1">Multi-stage purification</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-green/10 rounded-xl text-brand-green">
                  <Award size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-slate-800">10+ Years</h4>
                  <p className="text-slate-600 mt-1">Trusted local experts</p>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:col-span-2">
                <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-aqua">
                  <ThumbsUp size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-slate-800">5000+ Customers</h4>
                  <p className="text-slate-600 mt-1">Happy families enjoying pure water daily</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
