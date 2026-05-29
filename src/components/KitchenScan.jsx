import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, ScanLine, Maximize, AlertCircle } from 'lucide-react'

const KitchenScan = () => {
  const [scanState, setScanState] = useState('idle') // idle, scanning, result

  const handleUpload = () => {
    setScanState('scanning')
    
    // Simulate multi-stage AI scan
    setTimeout(() => setScanState('result'), 4000)
  }

  return (
    <section id="scan" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-aqua/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1240px] w-[94%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-aqua/10 text-brand-blue font-semibold mb-6">
              <ScanLine size={18} />
              <span>Unique Smart Feature</span>
            </div>
            
            <h2 className="text-4xl font-poppins font-bold text-slate-800 mb-6">
              Find the perfect <br/>
              <span className="text-gradient">Purifier Placement</span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Not sure where the purifier will look best? Upload a photo of your kitchen, and our AI tool will instantly simulate the best placement, taking aesthetics and hydration flow into account.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl glass bg-slate-50 border-none shadow-sm">
                <div className="text-brand-green bg-brand-green/10 p-2 rounded-lg"><Upload size={24} /></div>
                <div>
                  <h4 className="font-semibold text-slate-800">1. Upload Photo</h4>
                  <p className="text-sm text-slate-500">Take a wide angle shot of your kitchen sink area.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl glass bg-slate-50 border-none shadow-sm">
                <div className="text-brand-aqua bg-brand-aqua/10 p-2 rounded-lg"><ScanLine size={24} /></div>
                <div>
                  <h4 className="font-semibold text-slate-800">2. AI Analysis</h4>
                  <p className="text-sm text-slate-500">System analyzes plumbing and spatial layout.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl glass bg-slate-50 border-none shadow-sm">
                <div className="text-brand-blue bg-brand-blue/10 p-2 rounded-lg"><Maximize size={24} /></div>
                <div>
                  <h4 className="font-semibold text-slate-800">3. Visualize</h4>
                  <p className="text-sm text-slate-500">See your new purifier seamlessly integrated.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive UI Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-100 rounded-[2rem] p-4 lg:p-6 shadow-2xl border border-slate-200 relative min-h-[450px] flex flex-col"
          >
            <div className="bg-white rounded-2xl flex-1 relative overflow-hidden flex flex-col items-center justify-center border-2 border-dashed border-slate-300">
              
              <AnimatePresence mode='wait'>
                {scanState === 'idle' && (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-center p-8 cursor-pointer group"
                    onClick={handleUpload}
                  >
                    <div className="w-20 h-20 mx-auto rounded-full bg-brand-aqua/10 text-brand-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Upload size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Click to Upload Image</h3>
                    <p className="text-slate-500 text-sm">Tap here to simulate the scan demo</p>
                  </motion.div>
                )}

                {scanState === 'scanning' && (
                  <motion.div 
                    key="scanning"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img src="/assets/kitchen_interior_1775493780065.png" alt="Kitchen" className="w-full h-full object-cover filter brightness-50" />
                    
                    {/* Scanner line animation */}
                    <motion.div
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                      className="absolute left-0 w-full h-1 shadow-[0_0_20px_#00f5d4] bg-brand-green z-20"
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center z-30">
                      <ScanLine size={48} className="text-brand-green animate-pulse mb-4" />
                      <p className="text-white font-semibold text-lg drop-shadow-md tracking-wider">ANALYZING GEOMETRY...</p>
                    </div>
                  </motion.div>
                )}

                {scanState === 'result' && (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute inset-0 w-full h-full"
                  >
                     <img src="/assets/kitchen_interior_1775493780065.png" alt="Kitchen Analyzed" className="w-full h-full object-cover" />
                     
                     <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                      className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 glass px-4 py-3 rounded-xl flex items-center gap-3 shadow-[0_0_40px_rgba(40,167,69,0.5)] border-brand-green/50"
                     >
                       <div className="w-4 h-4 bg-brand-green rounded-full animate-ping absolute -top-1 -right-1" />
                       <div className="w-4 h-4 bg-brand-green rounded-full absolute -top-1 -right-1" />
                       <AlertCircle className="text-brand-green" />
                       <span className="font-bold text-slate-800 text-sm">Perfect Placement!</span>
                     </motion.div>
                     
                     <button onClick={() => setScanState('idle')} className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-white text-brand-blue rounded-full font-bold shadow-lg text-sm hover:scale-105 transition-transform">
                       Reset Demo
                     </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default KitchenScan
