'use client'

import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  Star, Search, Award, BookOpen, User, CheckCircle2, 
  TrendingUp, ShieldCheck, Sparkles
} from 'lucide-react'
import { facultyFeedbackData } from '@/data/faculty-feedback'

export default function SubjectFeedbackPage() {
  const [selectedBatch, setSelectedBatch] = useState<'2023-2025' | '2024-2026' | '2025-2027'>('2023-2025')
  const [selectedSem, setSelectedSem] = useState<string>('Semester 1')
  const [selectedSec, setSelectedSec] = useState<string>('Section A')
  const [searchTerm, setSearchTerm] = useState('')

  // Current batch data
  const currentBatchData = useMemo(() => {
    return facultyFeedbackData.find(b => b.batch === selectedBatch)
  }, [selectedBatch])

  // Available semesters for current batch
  const availableSemesters = useMemo(() => {
    return currentBatchData?.semesters.map(s => s.semester) || []
  }, [currentBatchData])

  // Current semester data
  const currentSemData = useMemo(() => {
    return currentBatchData?.semesters.find(s => s.semester === selectedSem) || currentBatchData?.semesters[0]
  }, [currentBatchData, selectedSem])

  // Available sections for current semester
  const availableSections = useMemo(() => {
    return currentSemData?.sections.map(sec => sec.section) || ['Section A']
  }, [currentSemData])

  // Current section data
  const currentSecData = useMemo(() => {
    return currentSemData?.sections.find(sec => sec.section === selectedSec) || currentSemData?.sections[0]
  }, [currentSemData, selectedSec])

  // Filtered feedback entries
  const filteredEntries = useMemo(() => {
    if (!currentSecData) return []
    const q = searchTerm.toLowerCase().trim()
    if (!q) return currentSecData.entries

    return currentSecData.entries.filter(entry => 
      entry.subjectCode.toLowerCase().includes(q) ||
      (entry.subjectName && entry.subjectName.toLowerCase().includes(q)) ||
      entry.faculty.toLowerCase().includes(q)
    )
  }, [currentSecData, searchTerm])

  // Calculate statistics
  const stats = useMemo(() => {
    if (!currentSecData || currentSecData.entries.length === 0) {
      return { avgGpa: '0.00', excellenceRate: '0%', totalSubjects: 0 }
    }
    
    let sum = 0
    let highCount = 0

    currentSecData.entries.forEach(e => {
      sum += e.gpa
      if (e.gpa >= 9.0) highCount++
    })

    const avg = (sum / currentSecData.entries.length).toFixed(2)
    const rate = Math.round((highCount / currentSecData.entries.length) * 100)
    return {
      avgGpa: avg,
      excellenceRate: `${rate}%`,
      totalSubjects: currentSecData.entries.length
    }
  }, [currentSecData])

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">
      
      {/* Hero Header */}
      <section className="portal-masthead bg-[#4338a0] pt-24 pb-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
          >
            <Star className="h-4 w-4 text-orange-400 fill-orange-400" />
            <span className="text-xs font-black text-white uppercase tracking-widest">Quality Assurance & Evaluation</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-gray-900 mb-6 uppercase tracking-tighter"
          >
            Subject <span className="text-orange-400">Feedback</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-white/80 max-w-3xl mx-auto font-medium"
          >
            Official student feedback evaluation reports for MCA courses across all academic terms, semesters, and sections.
          </motion.p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 -mt-14 relative z-20">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 space-y-8">
          
          {/* 1. Batch Selector Pills */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <h3 className="text-xl font-extrabold text-gray-900">Select Academic Batch Cycle</h3>
              <p className="text-xs text-gray-500 font-medium">Viewing evaluated feedback scores for MCA batches</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['2023-2025', '2024-2026', '2025-2027'] as const).map(b => (
                <button
                  key={b}
                  onClick={() => {
                    setSelectedBatch(b)
                    setSelectedSem('Semester 1')
                    setSelectedSec('Section A')
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all border ${
                    selectedBatch === b
                      ? 'bg-[#4338a0] text-white border-primary shadow-md scale-105'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  MCA {b} Batch
                </button>
              ))}
            </div>
          </div>

          {/* 2. Semester & Section Selection */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/70 p-4 rounded-2xl border border-gray-200/80">
            {/* Semesters */}
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest self-center mr-2">Semester:</span>
              {availableSemesters.map(sem => (
                <button
                  key={sem}
                  onClick={() => {
                    setSelectedSem(sem)
                    setSelectedSec('Section A')
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold uppercase transition-all ${
                    selectedSem === sem
                      ? 'bg-[#4338a0] text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
                  }`}
                >
                  {sem}
                </button>
              ))}
            </div>

            {/* Sections */}
            {availableSections.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest mr-1">Section:</span>
                {availableSections.map(sec => (
                  <button
                    key={sec}
                    onClick={() => setSelectedSec(sec)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold uppercase transition-all ${
                      selectedSec === sec
                        ? 'bg-orange-500 text-white shadow-sm'
                        : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
                    }`}
                  >
                    {sec}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 3. Statistics Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-red-50 to-red-100/50 p-5 rounded-2xl border border-red-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest block mb-1">Average Grade Point</span>
                <p className="text-2xl font-black text-gray-900">{stats.avgGpa} <span className="text-xs text-gray-500 font-bold">/ 10.0</span></p>
              </div>
              <div className="p-3 bg-[#4338a0] text-white rounded-2xl shadow-sm">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>

            {/* Unique Metric: Evaluation Excellence Rate */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-100/50 p-5 rounded-2xl border border-orange-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black text-orange-800 uppercase tracking-widest block mb-1">Excellence Benchmark</span>
                <p className="text-2xl font-black text-gray-900">{stats.excellenceRate}</p>
                <span className="text-xs font-extrabold text-orange-700">Courses scoring ≥ 9.0 GPA</span>
              </div>
              <div className="p-3 bg-orange-500 text-white rounded-2xl shadow-sm">
                <ShieldCheck className="h-6 w-6" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 p-5 rounded-2xl border border-purple-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black text-purple-800 uppercase tracking-widest block mb-1">Evaluated Courses</span>
                <p className="text-2xl font-black text-gray-900">{stats.totalSubjects} <span className="text-xs text-gray-500 font-bold">Subjects</span></p>
              </div>
              <div className="p-3 bg-purple-600 text-white rounded-2xl shadow-sm">
                <BookOpen className="h-6 w-6" />
              </div>
            </div>
          </div>

          {/* 4. Search Filter Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Subject Code, Subject Name (e.g. Data Analytics, Operating System), or Faculty..."
              className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl pl-12 pr-4 py-3.5 text-gray-900 text-sm font-semibold focus:outline-none focus:border-primary focus:bg-white transition-all shadow-xs"
            />
          </div>

          {/* 5. Feedback Data Table */}
          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#4338a0] text-white text-xs font-black uppercase tracking-wider">
                  <th className="py-4 px-5">Sl No</th>
                  <th className="py-4 px-5">Subject Code</th>
                  <th className="py-4 px-5">Subject Name</th>
                  <th className="py-4 px-5">Faculty Member</th>
                  <th className="py-4 px-5 text-right">Grade Point Avg</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-800">
                {filteredEntries.length > 0 ? (
                  filteredEntries.map((item, idx) => (
                    <tr key={idx} className={`hover:bg-red-50/40 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
                      <td className="py-3.5 px-5 font-bold text-gray-400 text-xs">{item.slNo}</td>
                      <td className="py-3.5 px-5 font-mono font-extrabold text-primary">
                        {item.subjectCode}
                      </td>
                      <td className="py-3.5 px-5 font-extrabold text-gray-900">
                        {item.subjectName}
                      </td>
                      <td className="py-3.5 px-5 font-bold text-gray-800 flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400 shrink-0" />
                        <span>{item.faculty}</span>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <span className="inline-flex items-center gap-1 font-black text-sm px-3.5 py-1 rounded-full bg-[#4338a0]/10 text-primary border border-primary/20 shadow-xs">
                          <Star className="w-3.5 h-3.5 fill-current text-primary" />
                          {item.gpa.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-gray-400 font-bold text-sm">
                      No feedback entries found matching "{searchTerm}".
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  )
}
