'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, X, ZoomIn, ChevronLeft, ChevronRight, Briefcase } from 'lucide-react'

// All 68 certificate images for 2023-25 batch
const certs2023_25 = Array.from({ length: 68 }, (_, i) => `/internship/cert-2023-25-${i + 1}.jpg`)

// All 74 certificate images for 2024-26 batch
const certs2024_26 = Array.from({ length: 74 }, (_, i) => `/internship/cert-2024-26-${i + 1}.jpg`)

const batchData: Record<string, string[]> = {
  '2023-2025': certs2023_25,
  '2024-2026': certs2024_26,
  '2025-2027': [],
}

const batches = ['2023-2025', '2024-2026', '2025-2027'] as const

export default function InternshipPage() {
  const [activeBatch, setActiveBatch] = useState<typeof batches[number]>('2023-2025')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const images = batchData[activeBatch]

  const openLightbox = (idx: number) => setLightboxIndex(idx)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex(i => (i! > 0 ? i! - 1 : images.length - 1))
  const nextImage = () => setLightboxIndex(i => (i! < images.length - 1 ? i! + 1 : 0))

  // Keyboard navigation
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex])

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && images.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-full z-10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Counter */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-4 py-1.5 rounded-full border border-white/10">
              {lightboxIndex + 1} / {images.length}
            </div>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage() }}
              className="absolute left-3 md:left-6 bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-full z-10 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              src={images[lightboxIndex]}
              alt={`Certificate ${lightboxIndex + 1}`}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl select-none"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage() }}
              className="absolute right-3 md:right-6 bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-full z-10 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header */}
      <section className="portal-masthead bg-[#4338a0] pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
          >
            <Briefcase className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Student Achievements</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
          >
            Internship <span className="text-orange-400">Certificates</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-sm md:text-base font-medium"
          >
            Internship completion certificates earned by MCA students across different academic batches.
          </motion.p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-5xl -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">

          {/* Batch Toggle */}
          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-2">
              Select Batch
            </span>
            <div className="flex bg-gray-100 p-1.5 rounded-2xl shadow-inner border border-gray-200/50 gap-1">
              {batches.map((batch) => (
                <button
                  key={batch}
                  onClick={() => setActiveBatch(batch)}
                  className={`flex-1 px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                    activeBatch === batch
                      ? 'bg-[#4338a0] text-white shadow-lg transform scale-[1.02]'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
                  }`}
                >
                  {batch}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-2 h-2 rounded-full bg-[#4338a0]" />
            <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Batch {activeBatch}
            </span>
            <span className="px-3 py-1 bg-[#4338a0]/10 text-primary text-sm font-extrabold rounded-full border border-primary/20">
              {images.length} Certificate{images.length !== 1 ? 's' : ''}
            </span>
          </div>

        </div>
      </section>

      {/* Gallery Grid */}
      <section className="container mx-auto px-4 max-w-7xl mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBatch}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {images.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((src, idx) => (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => openLightbox(idx)}
                    className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 aspect-[4/3]"
                  >
                    <img
                      src={src}
                      alt={`Internship Certificate ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                      <span className="text-white text-[10px] font-bold uppercase tracking-widest">
                        #{idx + 1}
                      </span>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-1.5 border border-white/30">
                        <ZoomIn className="w-3.5 h-3.5 text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-24 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-sm">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                  <Award className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-3">Coming Soon</h3>
                <p className="text-gray-500 font-medium max-w-sm px-6 leading-relaxed">
                  Internship certificates for the {activeBatch} batch are being collected and will be published here shortly.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

    </div>
  )
}
