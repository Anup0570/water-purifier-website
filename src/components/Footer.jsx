import { MapPin, Phone, Mail } from 'lucide-react'
import logo from '../assets/uploads/logo.jpg'

const Footer = () => {
  return (
    <footer className="bg-[#050f24] text-slate-300 pt-20 pb-10 border-t-4 border-brand-aqua">
      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Sri Aqua Kavery Logo" className="w-14 h-14 object-contain bg-white rounded-full p-1 shadow-sm" />
              <span className="font-poppins font-bold text-2xl text-white">
                Sri Aqua <span className="text-brand-green">Kavery</span>
              </span>
            </div>
            <p className="max-w-md text-slate-400 leading-relaxed mb-8">
              Delivering pristine, healthy drinking water through advanced RO technology 
              and unparalleled doorstep customer service to families across Coimbatore.
            </p>
            <div className="flex gap-4 mt-auto">
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                 <i className="fab fa-facebook-f font-semibold font-sans">f</i>
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-aqua hover:text-white transition-colors">
                  <i className="fab fa-twitter font-semibold font-sans">in</i>
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#E1306C] hover:text-white transition-colors">
                  <i className="fab fa-instagram font-semibold font-sans">ig</i>
               </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-brand-aqua"></span>
            </h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-brand-aqua transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-aqua transition-colors">Premium Services</a></li>
              <li><a href="#products" className="hover:text-brand-aqua transition-colors">Purifier Models</a></li>
              <li><a href="#scan" className="hover:text-brand-aqua transition-colors">AI Kitchen Scan</a></li>
              <li><a href="#book" className="hover:text-brand-aqua transition-colors">Book Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              Contact Details
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-brand-green"></span>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-aqua flex-shrink-0 mt-1" size={20} />
                <span>
                  SF NO 421, Ravindranath Tagore Road,<br/>
                  Maniyakkarmpalayam, Ganapathy,<br/>
                  Coimbatore, Tamil Nadu – 641006
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-aqua flex-shrink-0" size={20} />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-aqua flex-shrink-0" size={20} />
                <a href="mailto:info@sriaquakavery.co.in" className="hover:text-white transition-colors">info@sriaquakavery.co.in</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Sri Aqua Kavery Water Purifier Sales & Service. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
