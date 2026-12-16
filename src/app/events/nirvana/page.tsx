'use client'

import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Calendar,
  Clock,
  Bell,
  ArrowLeft,
  Moon,
  Wind
} from 'lucide-react'
import Link from 'next/link'

export default function NirvanaPage() {
  return (
    <div className="min-h-screen bg-background pb-32">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_#4338a0_0%,_transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_#f97316_0%,_transparent_40%)]" />
      </div>

      {/* Navigation & Header Section */}
      <section className="portal-masthead relative pt-32 pb-24 border-b border-gray-200 overflow-hidden bg-background shadow-sm">
        <div className="container mx-auto px-4 relative z-10 text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#4338a0]/5 backdrop-blur-md rounded-full border border-primary/10 mb-8"
          >
            <Moon className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest italic tracking-tighter">Nirvana (Peace & Wellness Club)</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-6 uppercase tracking-tighter"
          >
            NIR<span className="text-orange-500">VANA</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-3xl mx-auto text-base md:text-xl font-medium px-4"
          >
            Find your inner peace. Our upcoming sessions are designed to foster 
            mental well-being, mindfulness, and spiritual growth in our campus community.
          </motion.p>
        </div>
      </section>

      {/* Status Section */}
      <section className="container mx-auto px-4 mt-20 relative z-20">
        <div className="max-w-4xl mx-auto text-center py-20 bg-background rounded-[50px] border border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.05)] overflow-hidden relative group">
           
           {/* Visual Decor for Empty State */}
           <div className="absolute -top-24 -right-24 h-64 w-64 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-colors duration-700" />
           <div className="absolute -bottom-24 -left-24 h-64 w-64 bg-[#4338a0]/5 rounded-full blur-3xl group-hover:bg-[#4338a0]/10 transition-colors duration-700" />

           <div className="relative z-10 space-y-12 px-8">
              
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 12 }}
                className="flex justify-center"
              >
                  <div className="p-10 bg-background rounded-full shadow-inner border border-gray-100 flex items-center justify-center group/icon relative">
                     <Wind className="h-20 w-20 text-gray-200 group-hover/icon:scale-110 transition-transform duration-500" />
                     <Sparkles className="h-8 w-8 text-orange-500 absolute top-8 right-8 animate-pulse" />
                  </div>
              </motion.div>

              <div className="space-y-6">
                 <motion.h2 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.3 }}
                   className="text-3xl md:text-5xl font-black text-gray-900 uppercase italic tracking-tighter"
                 >
                   Event Not Yet <span className="text-primary">Occurred</span>
                 </motion.h2>

                 <motion.p
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.4 }}
                   className="text-gray-400 text-sm md:text-lg font-medium max-w-xl mx-auto italic"
                 >
                   The Nirvana club is currently preparing a peaceful journey for you. 
                   Check back soon for our inaugural well-being session and activities!
                 </motion.p>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-6 pt-4"
              >
                 <div className="flex items-center gap-3 px-6 py-3 bg-background rounded-2xl border border-gray-100">
                    <Calendar className="h-4 w-4 text-orange-500" />
                    <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Enroute 2026</span>
                 </div>
                 <div className="flex items-center gap-3 px-6 py-3 bg-background rounded-2xl border border-gray-100">
                    <Clock className="h-4 w-4 text-orange-500" />
                    <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Coming Soon</span>
                 </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                 <button className="px-10 py-5 bg-[#4338a0] text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-orange-500 transition-all shadow-xl flex items-center justify-center gap-3 mx-auto group/btn">
                    <Bell className="h-4 w-4 group-hover/btn:rotate-12 transition-transform" /> Notify me about Nirvana events
                 </button>
              </motion.div>
           </div>
        </div>
      </section>

      {/* Social/Footer Placeholder */}
      <section className="container mx-auto px-4 mt-32 text-center">
         <Link 
           href="/events" 
           className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-xs font-black uppercase tracking-[0.3em]"
         >
           <ArrowLeft className="h-4 w-4" /> Return to Forums
         </Link>
      </section>

    </div>
  )
}
