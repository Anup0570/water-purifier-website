import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import logo from '../assets/uploads/logo.jpg'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { cartCount, openCart } = useCart()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
  ]

  const isHome = location.pathname === '/'

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled || !isHome ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.img
            src={logo}
            alt="Sri Aqua Kavery Logo"
            className="w-12 h-12 object-contain bg-white rounded-full p-1 shadow-sm"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <span className={`font-poppins font-bold text-2xl tracking-tight hidden sm:block ${scrolled || !isHome ? 'text-brand-blue' : 'text-white drop-shadow-md'}`}>
            Sri Aqua <span className="text-brand-green">Kavery</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`font-medium ${
                scrolled || !isHome ? 'text-slate-700 hover:text-brand-blue' : 'text-white hover:text-brand-aqua drop-shadow-md'
              } transition-colors relative group`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-aqua transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          
          <button
            onClick={openCart}
            className={`relative p-2 rounded-full transition-colors ${
              scrolled || !isHome ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/20'
            }`}
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-aqua text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className={`px-6 py-2 rounded-full font-semibold transition-shadow shadow-lg ${
              scrolled || !isHome
                ? 'bg-gradient-to-r from-brand-blue to-brand-aqua text-white hover:shadow-brand-aqua/50' 
                : 'bg-white text-brand-blue hover:shadow-white/30'
            }`}
          >
            Contact Support
          </a>
        </nav>

        {/* Mobile menu button & Cart */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={openCart}
            className={`relative p-2 rounded-full ${scrolled || !isHome ? 'text-slate-700' : 'text-white'}`}
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-aqua text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`${scrolled || !isHome ? 'text-brand-blue' : 'text-white'}`}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/20 mt-3"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-800 font-medium text-lg hover:text-brand-blue"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/919876543210"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-6 py-3 text-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green text-white font-semibold"
              >
                Contact Support
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
