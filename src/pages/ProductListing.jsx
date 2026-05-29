import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, CheckCircle2 } from 'lucide-react';
import { productsList } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductListing = () => {
  const { addToCart } = useCart();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-[1240px] w-[94%] mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-poppins font-bold text-slate-800 mb-4"
          >
            Our Premium <span className="text-brand-blue">Products</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Discover our range of advanced water purifiers designed to bring safety, health, and elegance to your home.
          </motion.p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {productsList.map((prod, idx) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group overflow-hidden"
            >
              <Link to={`/products/${prod.id}`} className="relative h-64 bg-slate-50 flex items-center justify-center p-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-aqua/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.img 
                  src={prod.img} 
                  alt={prod.name} 
                  className="max-h-full object-contain filter drop-shadow-md transition-transform duration-500 group-hover:scale-110 relative z-10"
                />
              </Link>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <Link to={`/products/${prod.id}`}>
                    <h3 className="text-xl font-bold text-slate-800 hover:text-brand-blue transition-colors">{prod.name}</h3>
                  </Link>
                  <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg text-xs font-bold">
                    <Star size={14} className="fill-current" />
                    {prod.rating}
                  </div>
                </div>
                
                <p className="text-sm text-slate-500 mb-4 line-clamp-2 h-10">{prod.shortDesc}</p>
                
                <ul className="space-y-2 mb-6 flex-1">
                  {prod.features.slice(0, 2).map((feat, i) => (
                    <li key={i} className="flex items-center text-xs text-slate-600 gap-2">
                      <CheckCircle2 size={14} className="text-brand-green flex-shrink-0" />
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-2xl font-bold text-brand-blue">₹{prod.price.toLocaleString()}</span>
                  
                  <div className="flex gap-2">
                    <Link 
                      to={`/products/${prod.id}`}
                      className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors text-sm"
                    >
                      Details
                    </Link>
                    <button 
                      onClick={() => addToCart(prod)}
                      className="p-2 bg-brand-aqua text-white rounded-xl hover:bg-brand-blue transition-colors shadow-md"
                      aria-label="Add to cart"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ProductListing;
