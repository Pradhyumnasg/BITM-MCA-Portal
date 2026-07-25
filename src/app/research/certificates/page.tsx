'use client'

import { useState } from 'react'
import { Award, GraduationCap, Calendar, Search, ShieldCheck, CheckCircle2, Filter } from 'lucide-react'

const certDataByYear: Record<string, { globalCerts: any[], nptelCerts: any[], proctoredExams: any[] }> = {
  "2025-26": {
    globalCerts: [
      { faculty: "Dr. Girish Kumar D", title: "AWS Cloud Practitioner", date: "11th July 2025" },
      { faculty: "Dr. SDN Hayath Ali", title: "Oracle Certified Foundations Associate", date: "31st Oct 2025" },
      { 
        faculty: "Mr. Pradhyumn SG", 
        title: "Introduction to Model Context Protocol", 
        date: "10th April 2026",
        certNo: "8gbfe2uxtpqy",
        link: "https://verify.skilljar.com/c/8gbfe2uxtpqy"
      }
    ],
    proctoredExams: [
      { faculty: "Mrs. Sharvani V", title: "Machine Learning Foundation Certification", date: "25th Sep 2025" },
      { faculty: "Mrs. Jennifer Mary S", title: "Machine Learning Foundation Certification", date: "25th Sep 2025" },
      { faculty: "Ms. M M Harshitha", title: "Machine Learning Foundation Certification", date: "25th Sep 2025" }
    ],
    nptelCerts: [
      { faculty: "Dr. SDN Hayath Ali", title: "Wireless Ad Hoc and Sensor Networks", duration: "Jan - Mar 2026 (8 Weeks)" },
      { faculty: "Mrs. Sharvani V", title: "Introduction to Quantum computing: Quantum Algorithms and Qiskit", duration: "Jan - Feb 2026 (4 Weeks)" },
      { faculty: "Mrs. Subhashree D C", title: "Edge Computing", duration: "Jan - Mar 2026 (8 Weeks)" },
      { faculty: "Ms. M M Harshitha", title: "Python for Data Science", duration: "Jan - Feb 2026 (4 Weeks)" },
      { faculty: "Ms. Sree Lakshmi Joshi", title: "Software Testing", duration: "Feb - Mar 2026 (4 Weeks)" }
    ]
  },
  "2024-25": {
    globalCerts: [],
    proctoredExams: [],
    nptelCerts: [
      { faculty: "Dr. SDN Hayath Ali", title: "Programming in Java", duration: "Jul - Oct 2024 (12 Weeks)" },
      { faculty: "Mrs. Sharvani V", title: "Python for Data Science", duration: "Jul - Aug 2024 (4 Weeks)" },
      { faculty: "Mrs. Subhashree D C", title: "Big Data Computing", duration: "Aug - Oct 2024 (8 Weeks)" },
      { faculty: "Mrs. Jennifer Mary S", title: "Python for Data Science", duration: "Jan - Feb 2025 (4 Weeks)" }
    ]
  },
  "2023-24": {
    globalCerts: [],
    proctoredExams: [],
    nptelCerts: []
  }
}

export default function CertificatesPage() {
  const [selectedYear, setSelectedYear] = useState("2025-26")
  const [categoryTab, setCategoryTab] = useState<'ALL' | 'GLOBAL' | 'NPTEL' | 'PROCTORED'>('ALL')
  const [searchTerm, setSearchTerm] = useState("")

  const activeData = certDataByYear[selectedYear] || { globalCerts: [], nptelCerts: [], proctoredExams: [] }

  const filterItem = (item: any) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.faculty.toLowerCase().includes(searchTerm.toLowerCase())

  const globalFiltered = activeData.globalCerts.filter(filterItem)
  const proctoredFiltered = activeData.proctoredExams.filter(filterItem)
  const nptelFiltered = activeData.nptelCerts.filter(filterItem)

  const showGlobal = (categoryTab === 'ALL' || categoryTab === 'GLOBAL') && globalFiltered.length > 0
  const showProctored = (categoryTab === 'ALL' || categoryTab === 'PROCTORED') && proctoredFiltered.length > 0
  const showNptel = (categoryTab === 'ALL' || categoryTab === 'NPTEL')

  const totalResults = 
    (showGlobal ? globalFiltered.length : 0) +
    (showProctored ? proctoredFiltered.length : 0) +
    (showNptel ? nptelFiltered.length : 0)

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      
      {/* Hero Header */}
      <section className="bg-[#7c0014] pt-20 pb-28 relative overflow-hidden text-center">
        <div className="container mx-auto px-4 relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 text-emerald-300 text-xs font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
            Audit Verified Certifications
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Faculty <span className="text-orange-400">Certifications</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Industry global certifications (AWS, Oracle), NPTEL SWAYAM courses, and proctored technical exams
          </p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20 space-y-4">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Year Buttons */}
          <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200 w-full sm:w-auto overflow-x-auto max-w-full gap-1">
            {["2025-26", "2024-25", "2023-24"].map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`py-2 px-3.5 sm:px-5 rounded-xl font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                  selectedYear === year 
                    ? "bg-[#7c0014] text-white shadow-md" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-[350px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search certification title or faculty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7c0014]/20 text-xs font-bold text-gray-900"
            />
          </div>

        </div>

        {/* Category Filter Toggle Bar */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-2 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
          {[
            { id: 'ALL', label: 'All Certificates' },
            { id: 'GLOBAL', label: 'Global Certificates' },
            { id: 'NPTEL', label: 'NPTEL SWAYAM' },
            { id: 'PROCTORED', label: 'Proctored Exams' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryTab(cat.id as any)}
              className={`py-2 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all ${
                categoryTab === cat.id
                  ? "bg-[#7c0014] text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="container mx-auto px-4 max-w-6xl mt-8 space-y-8">
        
        {/* 1. Global Industry Certifications */}
        {showGlobal && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-200">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest block">Industry Recognized</span>
                <h2 className="text-xl font-black text-gray-900">Global Industry Certifications ({selectedYear})</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {globalFiltered.map((cert: any, idx: number) => (
                <div key={idx} className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                      {cert.date}
                    </span>
                    {cert.certNo && (
                      <span className="text-[10px] font-bold text-emerald-900 bg-emerald-200/60 px-2 py-0.5 rounded-md">
                        ID: {cert.certNo}
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-sm text-gray-900">{cert.title}</h3>

                  <div className="flex items-center justify-between pt-1 border-t border-emerald-200/60 text-xs">
                    <p className="text-xs text-emerald-800 font-bold">👤 {cert.faculty}</p>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-black text-blue-600 hover:underline flex items-center gap-1"
                      >
                        Verify Certificate ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. Proctored Exams */}
        {showProctored && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-purple-50 text-purple-700 rounded-2xl border border-purple-200">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-purple-700 uppercase tracking-widest block">Proctored Assessments</span>
                <h2 className="text-xl font-black text-gray-900">Proctored Technical Examinations ({selectedYear})</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {proctoredFiltered.map((cert: any, idx: number) => (
                <div key={idx} className="p-4 bg-purple-50/50 rounded-2xl border border-purple-200 space-y-2">
                  <h3 className="font-extrabold text-xs text-gray-900">{cert.title}</h3>
                  <div className="flex items-center justify-between text-[11px] font-bold text-purple-900 pt-1">
                    <span>👤 {cert.faculty}</span>
                    <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md">{cert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. NPTEL SWAYAM Certifications */}
        {(categoryTab === 'ALL' || categoryTab === 'NPTEL') && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-blue-50 text-blue-700 rounded-2xl border border-blue-200">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest block">NPTEL SWAYAM Courses</span>
                <h2 className="text-xl font-black text-gray-900">NPTEL Faculty Certifications ({selectedYear})</h2>
              </div>
            </div>

            {nptelFiltered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {nptelFiltered.map((cert: any, idx: number) => (
                  <div key={idx} className="p-4 bg-blue-50/50 rounded-2xl border border-blue-200 flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-sm text-gray-900">{cert.title}</h3>
                      <p className="text-xs text-blue-800 font-bold mt-1">👤 {cert.faculty}</p>
                    </div>
                    <span className="text-[10px] font-extrabold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full shrink-0 ml-2">
                      {cert.duration}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-xs font-bold text-gray-500">
                No NPTEL certification records logged for {selectedYear}.
              </p>
            )}
          </div>
        )}

        {/* Empty state for specific category filters if no items exist */}
        {totalResults === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-md">
            <Filter className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-black text-gray-700">No Certification Records Found</h3>
            <p className="text-xs text-gray-500 mt-1">Try switching academic years or selecting "All Certificates".</p>
          </div>
        )}

      </section>

    </div>
  )
}
