import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, CheckCircle2, ShieldCheck, Wrench, ChevronLeft, MessageCircle } from 'lucide-react';
import { productsList } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = productsList.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Product Not Found</h2>
        <p className="text-slate-600 mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/products" className="px-6 py-3 bg-brand-blue text-white rounded-full font-semibold">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleBookNow = () => {
    const message = `Hello, I'm interested in booking a demo/purchasing the ${product.name}. Could you please provide more details?`;
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-[1240px] w-[94%] mx-auto">
        
        {/* Breadcrumb */}
        <button 
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 text-slate-500 hover:text-brand-blue transition-colors mb-8 font-medium"
        >
          <ChevronLeft size={20} /> Back to Catalog
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="grid lg:grid-cols-2">
            
            {/* Image Gallery Area */}
            <div className="bg-slate-50 p-8 md:p-16 flex items-center justify-center relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-aqua/10 to-transparent pointer-events-none" />
              <motion.img 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                src={product.img} 
                alt={product.name} 
                className="w-full max-w-md object-contain drop-shadow-2xl z-10 transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Product Info */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold">
                  <Star size={16} className="fill-current" />
                  {product.rating}
                </div>
                <span className="text-slate-400 text-sm font-medium">({product.reviews} reviews)</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-poppins font-bold text-slate-800 mb-4">
                {product.name}
              </h1>
              
              <p className="text-3xl font-bold text-brand-blue mb-6">
                ₹{product.price.toLocaleString()}
              </p>
              
              <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                {product.fullDesc}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl flex gap-3 items-start border border-slate-100">
                  <ShieldCheck className="text-brand-green flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-800">Warranty</h4>
                    <p className="text-sm text-slate-500">{product.warranty}</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl flex gap-3 items-start border border-slate-100">
                  <Wrench className="text-brand-aqua flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-800">Installation</h4>
                    <p className="text-sm text-slate-500">{product.installation}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-1 py-4 px-6 bg-brand-aqua hover:bg-brand-blue text-white rounded-xl font-bold text-lg transition-colors flex justify-center items-center gap-2 shadow-lg hover:shadow-brand-blue/30"
                >
                  <ShoppingCart size={24} /> Add to Cart
                </button>
                <button 
                  onClick={handleBookNow}
                  className="flex-1 py-4 px-6 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold text-lg transition-colors flex justify-center items-center gap-2 shadow-lg hover:shadow-green-500/30"
                >
                  <MessageCircle size={24} /> Book via WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="mt-12 grid lg:grid-cols-3 gap-8">
          {/* Key Features */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 lg:col-span-1">
            <h3 className="text-2xl font-poppins font-bold text-slate-800 mb-6">Key Features</h3>
            <ul className="space-y-4">
              {product.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-green flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-700 font-medium">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Specs */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 lg:col-span-2">
            <h3 className="text-2xl font-poppins font-bold text-slate-800 mb-6">Technical Specifications</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {Object.entries(product.specs).map(([key, value], idx) => (
                <div key={idx} className="flex flex-col p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-sm text-slate-500 mb-1">{key}</span>
                  <span className="font-semibold text-slate-800">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
