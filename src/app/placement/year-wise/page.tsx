'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Search, X, Building2, BadgeDollarSign, ChevronRight, Briefcase } from 'lucide-react'

import { placementData } from '@/data/placement'

const batches = Object.keys(placementData)

export default function YearWisePlacement() {
  const [selectedBatch, setSelectedBatch] = useState("2023-2025")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<{ name: string; usn: string; company: string; package: string } | null>(null)

  const currentData = useMemo(() => placementData[selectedBatch] || [], [selectedBatch])

  const filteredData = useMemo(() => {
    if (!searchQuery) return currentData
    const q = searchQuery.toLowerCase()
    return currentData.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.usn.toLowerCase().includes(q) ||
      s.company.toLowerCase().includes(q)
    )
  }, [currentData, searchQuery])

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">

      {/* Student Detail Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedStudent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 bg-[#4338a0] flex justify-between items-start gap-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative z-10 text-white">
                  <div className="w-14 h-14 bg-white/20 border border-white/30 rounded-2xl flex items-center justify-center font-black text-2xl mb-4">
                    {selectedStudent.name.charAt(0).toUpperCase()}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black leading-tight mb-2 uppercase tracking-wide">
                    {selectedStudent.name}
                  </h2>
                  <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
                    USN: {selectedStudent.usn}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition relative z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-4 bg-gray-50/50">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-emerald-50 rounded-xl">
                        <Building2 className="h-4 w-4 text-emerald-600" />
                      </div>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Company</span>
                    </div>
                    <p className="text-lg font-black text-emerald-700">{selectedStudent.company}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-green-50 rounded-xl">
                        <BadgeDollarSign className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Package</span>
                    </div>
                    <p className="text-base font-extrabold text-green-700">{selectedStudent.package}</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex items-center gap-4">
                  <div className="p-2 bg-[#4338a0]/5 rounded-xl">
                    <GraduationCap className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Academic Batch</p>
                    <p className="text-sm font-extrabold text-gray-900">MCA {selectedBatch} — Dept. of Computer Applications</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex items-center gap-4">
                  <div className="p-2 bg-blue-50 rounded-xl">
                    <Briefcase className="h-4 w-4 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Institution</p>
                    <p className="text-sm font-extrabold text-gray-900">Ballari Institute of Technology and Management</p>
                  </div>
                </div>
              </div>
            </motion.div>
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
            <span className="text-xs font-bold text-white uppercase tracking-widest">Placement Records</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
          >
            Year-wise <span className="text-orange-400">Placements</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-sm md:text-base font-medium"
          >
            Placement records of our students across different academic batches at BITM.
          </motion.p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-5 md:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">

          {/* Batch Toggle */}
          <div className="flex flex-col gap-2 w-full lg:w-auto">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-2">
              Select Batch Cycle
            </span>
            <div className="flex flex-wrap lg:flex-nowrap bg-gray-100 p-1.5 rounded-2xl shadow-inner border border-gray-200/50 w-full lg:w-fit gap-1">
              {batches.map((batch) => (
                <button
                  key={batch}
                  onClick={() => { setSelectedBatch(batch); setSearchQuery("") }}
                  className={`flex-1 lg:flex-none px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                    selectedBatch === batch
                      ? "bg-[#4338a0] text-white shadow-lg transform scale-[1.02]"
                      : "text-gray-500 hover:text-gray-800 hover:bg-gray-200/50"
                  }`}
                >
                  {batch}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="flex flex-col gap-2 w-full lg:w-[400px]">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-2">
              Locate Student
            </span>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search by Name, USN or Company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-2 border-gray-200 text-gray-900 text-base rounded-2xl block pl-12 p-3 transition-all outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 shadow-sm"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Stats Banner */}
      <section className="container mx-auto px-4 max-w-6xl mt-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#4338a0]" />
            <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Batch {selectedBatch}
            </span>
            <span className="px-3 py-1 bg-[#4338a0]/10 text-primary text-sm font-extrabold rounded-full border border-primary/20">
              {filteredData.length} Student{filteredData.length !== 1 ? 's' : ''} Placed
            </span>
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-primary transition-colors"
            >
              <X className="w-4 h-4" /> Clear Search
            </button>
          )}
        </div>
      </section>

      {/* Main Grid */}
      <section className="container mx-auto px-4 max-w-6xl mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBatch}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {filteredData.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map((student) => (
                  <motion.div
                    key={student.usn}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedStudent(student)}
                    className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group hover:-translate-y-1 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#4338a0]/5 to-transparent rounded-bl-full pointer-events-none" />

                    <div className="flex flex-col h-full gap-4">
                      {/* Avatar + USN */}
                      <div className="flex items-start justify-between">
                        <div className="w-12 h-12 bg-red-50 text-primary rounded-2xl flex items-center justify-center font-black text-xl shadow-sm border border-red-100/50 group-hover:bg-[#4338a0] group-hover:text-white transition-colors">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-[10px] font-black text-orange-500 bg-orange-50 px-2.5 py-1 rounded-full uppercase border border-orange-100">
                          {student.usn}
                        </span>
                      </div>

                      {/* Name + Batch */}
                      <div className="flex-1 mt-1">
                        <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-primary transition-colors leading-tight mb-1">
                          {student.name}
                        </h3>
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                          MCA {selectedBatch}
                        </p>
                      </div>

                      {/* Company Badge (Highlighted in Green) */}
                      <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50/80 rounded-xl border border-emerald-200/80">
                        <Building2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span className="text-xs font-black text-emerald-700 truncate">{student.company}</span>
                        <span className="ml-auto text-xs font-black text-emerald-800 shrink-0">{student.package}</span>
                      </div>

                      {/* Footer */}
                      <div className="pt-3 border-t border-gray-100 flex items-center justify-end">
                        <div className="flex items-center text-primary font-bold text-sm gap-1 group-hover:translate-x-1 transition-transform">
                          View Profile <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-24 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-sm mx-auto">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                  <div className="text-4xl">🎓</div>
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-3">
                  {searchQuery ? "No Students Found" : "Coming Soon"}
                </h3>
                <p className="text-gray-500 font-medium max-w-sm px-6 leading-relaxed">
                  {searchQuery
                    ? `No placement record found for "${searchQuery}". Try searching by name, USN, or company.`
                    : `Placement records for the ${selectedBatch} batch are being updated. Check back soon!`}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

    </div>
  )
}
