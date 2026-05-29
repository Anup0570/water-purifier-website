import { motion } from 'framer-motion'
import { CheckCircle2, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { productsList } from '../data/products'

const Products = () => {
  return (
    <section id="products" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-brand-blue/30 blur-[100px] rounded-full z-0 pointer-events-none" />

      <div className="max-w-[1240px] w-[94%] mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-poppins font-bold text-white mb-4"
          >
            Featured Collection
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto"
          >
            Explore our state-of-the-art purifiers showcasing advanced technology and premium design features.
          </motion.p>
        </div>

        {/* Responsive Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar">
          {productsList.map((prod, idx) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="glass-dark rounded-3xl p-6 flex flex-col group snap-center min-w-[300px] md:min-w-0 h-full border border-white/10"
            >
              <Link to={`/products/${prod.id}`} className="block relative h-56 mb-6 flex items-center justify-center overflow-hidden rounded-xl bg-white/5 p-4">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-aqua/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <motion.img 
                  src={prod.img} 
                  alt={prod.name} 
                  className="max-h-full object-contain filter drop-shadow-md transition-transform duration-500 group-hover:scale-110 z-0 relative"
                />
              </Link>
              
              <div className="flex justify-between items-start mb-2 gap-2">
                <Link to={`/products/${prod.id}`}>
                  <h3 className="text-xl font-bold text-white hover:text-brand-aqua transition-colors line-clamp-1">{prod.name}</h3>
                </Link>
                <div className="flex items-center gap-1 text-yellow-400 bg-white/5 border border-white/10 px-2 py-1 rounded-lg text-xs font-bold shrink-0">
                  <Star size={12} className="fill-current text-yellow-400" />
                  <span>{prod.rating}</span>
                </div>
              </div>
              
              <p className="text-sm text-slate-400 mb-4 line-clamp-2 h-10">{prod.shortDesc}</p>
              
              <ul className="space-y-2 mb-6 flex-1 text-sm">
                {prod.features.slice(0, 3).map((feat, i) => (
                  <li key={i} className="flex items-center text-slate-300 gap-2">
                    <CheckCircle2 size={16} className="text-brand-green flex-shrink-0" />
                    <span className="truncate">{feat}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Price</span>
                  <span className="text-lg font-bold text-brand-aqua font-poppins">₹{prod.price.toLocaleString()}</span>
                </div>
                <Link 
                  to={`/products/${prod.id}`}
                  className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-aqua text-white text-xs font-bold text-center transition-all shadow-lg border border-white/10 hover:shadow-brand-aqua/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <Link 
            to="/products"
            className="inline-block px-8 py-3 rounded-full border-2 border-brand-aqua text-brand-aqua font-bold hover:bg-brand-aqua hover:text-white transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Products
