import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
  const { isCartOpen, closeCart, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  const handleWhatsAppOrder = () => {
    if (cartItems.length === 0) return;
    const itemsText = cartItems.map(item => `${item.quantity}x ${item.name}`).join('%0A');
    const totalText = `Total: ₹${cartTotal.toLocaleString()}`;
    const message = `Hello, I would like to place an order for:%0A${itemsText}%0A%0A${totalText}`;
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50">
              <h2 className="text-2xl font-poppins font-bold text-slate-800">Your Cart</h2>
              <button
                onClick={closeCart}
                className="p-2 bg-white rounded-full text-slate-500 hover:text-brand-blue hover:bg-slate-100 transition-colors shadow-sm"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                  <div className="w-24 h-24 mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                    <Trash2 size={40} className="text-slate-300" />
                  </div>
                  <p className="text-lg font-medium text-slate-500">Your cart is empty</p>
                  <button onClick={closeCart} className="mt-4 text-brand-blue font-semibold hover:underline">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 border border-slate-100 rounded-2xl p-3 shadow-sm relative group">
                    <div className="w-24 h-24 bg-slate-50 rounded-xl flex items-center justify-center overflow-hidden p-2">
                      <img src={item.img} alt={item.name} className="max-h-full object-contain drop-shadow-sm" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-semibold text-slate-800 leading-tight">{item.name}</h3>
                        <p className="text-brand-blue font-bold mt-1">₹{item.price.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center bg-slate-100 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-white rounded-md transition-colors text-slate-600"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-medium text-slate-800 text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-white rounded-md transition-colors text-slate-600"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {cartItems.length > 0 && (
              <div className="border-t border-slate-100 p-6 bg-slate-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-500 font-medium">Total Amount</span>
                  <span className="text-2xl font-bold text-slate-800">₹{cartTotal.toLocaleString()}</span>
                </div>
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-aqua text-white font-bold text-lg hover:shadow-lg hover:shadow-brand-aqua/40 transition-all flex justify-center items-center gap-2"
                >
                  Order via WhatsApp
                </button>
                <p className="text-xs text-center text-slate-400 mt-4">
                  No payment required now. Our team will contact you.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
