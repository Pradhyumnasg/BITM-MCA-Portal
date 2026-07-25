'use client'

import { motion } from 'framer-motion'
import { Clock, Wrench } from 'lucide-react'

interface ComingSoonProps {
  title: string
  subtitle: string
  description?: string
}

export default function ComingSoon({ title, subtitle, description }: ComingSoonProps) {
  return (
    <div className="min-h-screen bg-[#FFE5B4] font-sans">
      {/* Hero */}
      <section className="bg-[#7c0014] pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
          >
            <Wrench className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">{subtitle}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
          >
            {title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-orange-400">{title.split(' ').slice(-1)}</span>
          </motion.h1>
        </div>
      </section>

      {/* Coming Soon Card */}
      <section className="container mx-auto px-4 max-w-2xl -mt-14 relative z-20 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-10 md:p-14 flex flex-col items-center text-center"
        >
          {/* Animated icon */}
          <div className="relative mb-8">
            <div className="w-24 h-24 rounded-full bg-[#7c0014]/5 border-2 border-dashed border-[#7c0014]/20 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-t-2 border-orange-400 opacity-60"
              />
              <Clock className="w-10 h-10 text-[#7c0014]" />
            </div>
          </div>

          <h2 className="text-3xl font-black text-gray-900 mb-3">Coming Soon</h2>
          <p className="text-gray-500 font-medium max-w-sm leading-relaxed mb-8">
            {description ?? 'This section is currently under development. We\'re working hard to bring you this feature — check back soon!'}
          </p>

          {/* Decorative pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {['Under Development', 'Stay Tuned', 'BITM MCA'].map((tag) => (
              <span key={tag} className="px-3 py-1 bg-[#7c0014]/5 text-[#7c0014] text-xs font-bold rounded-full border border-[#7c0014]/10 uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
