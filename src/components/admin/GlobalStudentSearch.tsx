'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, GraduationCap, Building2, BadgeDollarSign, X, 
  BookOpen, Award, CheckCircle2, ChevronRight, BarChart2,
  FileText, ShieldCheck, UserCheck, Briefcase, ExternalLink, Sparkles
} from 'lucide-react'
import { marks2023_2025, marks2024_2026, marks2025_2027, StudentMarks } from '@/data/student-marks'
import { allStudents, StudentRecord } from '@/data/student-records'
import { facultyRecords, FacultyRecord } from '@/data/faculty-records'

// Map of USN to Marks object for instant lookup across all batches
const marksMap = new Map<string, StudentMarks>(
  [...marks2023_2025, ...marks2024_2026, ...marks2025_2027].map(m => [m.usn.toUpperCase(), m])
)

// Helper to determine current semester based on batch
const getCurrentSemester = (batch: string) => {
  if (batch === '2025-2027') return 'Semester I'
  if (batch === '2024-2026') return 'MCA Completed (Graduated)'
  if (batch === '2023-2025') return 'MCA Completed (Graduated)'
  return 'Semester I'
}

// Helper to calculate total obtained and max marks for a sem
const calculateSemStats = (semObj: Record<string, number | null> | undefined) => {
  if (!semObj) return null
  let obtained = 0
  let totalMax = 0
  let count = 0

  Object.entries(semObj).forEach(([subject, mark]) => {
    if (mark !== null && mark !== undefined) {
      obtained += mark
      const maxMark = subject.toUpperCase().includes('PROJECT') ? 200 : 100
      totalMax += maxMark
      count++
    }
  })

  if (count === 0) return null
  const percentage = Math.round((obtained / totalMax) * 100)
  return { obtained, totalMax, percentage, count }
}

export default function GlobalStudentSearch() {
  const [query, setQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState<string>('All')
  
  // Modal selection state
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyRecord | null>(null)
  
  // Tab states for modals
  const [activeSemTab, setActiveSemTab] = useState<'sem1' | 'sem2' | 'sem3' | 'sem4'>('sem1')
  const [activeFacultyTab, setActiveFacultyTab] = useState<'journals' | 'patents' | 'fdps' | 'certs' | 'studentProfile'>('journals')

  // Filtered Results Logic
  const filteredStudents = useMemo(() => {
    if (selectedFilter === 'Faculty Only') return []
    if (!query && selectedFilter === 'All') return []

    return allStudents.filter(student => {
      const q = query.toLowerCase().trim()
      const matchesQuery = !q || 
        student.name.toLowerCase().includes(q) ||
        student.usn.toLowerCase().includes(q) ||
        (student.company && student.company.toLowerCase().includes(q))
      
      const matchesFilter = selectedFilter === 'All' || 
        selectedFilter === 'Students Only' || 
        student.batch === selectedFilter

      return matchesQuery && matchesFilter
    })
  }, [query, selectedFilter])

  const filteredFaculty = useMemo(() => {
    if (selectedFilter.startsWith('202')) return [] // If a specific student batch is selected
    if (!query && selectedFilter === 'All') return []

    return facultyRecords.filter(faculty => {
      const q = query.toLowerCase().trim()
      const matchesQuery = !q ||
        faculty.name.toLowerCase().includes(q) ||
        faculty.designation.toLowerCase().includes(q) ||
        faculty.email.toLowerCase().includes(q) ||
        faculty.journals.some(j => j.title.toLowerCase().includes(q) || (j.publisher && j.publisher.toLowerCase().includes(q))) ||
        faculty.patents.some(p => p.title.toLowerCase().includes(q) || p.appNo.toLowerCase().includes(q)) ||
        faculty.fdps.some(f => f.title.toLowerCase().includes(q)) ||
        faculty.certificates.some(c => c.title.toLowerCase().includes(q)) ||
        (faculty.studentUsn && faculty.studentUsn.toLowerCase().includes(q))

      return matchesQuery
    })
  }, [query, selectedFilter])

  // Look up student marks data if available
  const studentMarks = selectedStudent ? marksMap.get(selectedStudent.usn.toUpperCase()) : null
  const sem1Stats = studentMarks ? calculateSemStats(studentMarks.sem1) : null
  const sem2Stats = studentMarks ? calculateSemStats(studentMarks.sem2) : null
  const sem3Stats = studentMarks ? calculateSemStats(studentMarks.sem3) : null
  const sem4Stats = studentMarks ? calculateSemStats(studentMarks.sem4) : null

  // Lookup dual-role student data for faculty if applicable
  const facultyDualStudentData = selectedFaculty?.studentUsn 
    ? allStudents.find(s => s.usn.toUpperCase() === selectedFaculty.studentUsn?.toUpperCase()) 
    : null

  const facultyDualMarks = selectedFaculty?.studentUsn 
    ? marksMap.get(selectedFaculty.studentUsn.toUpperCase())
    : null

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xl mt-8 font-sans">
      
      {/* 1. STUDENT DETAILS & MARKS BREAKDOWN MODAL */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedStudent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200 my-8"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 bg-[#4338a0] text-white flex justify-between items-start gap-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative z-10 flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-14 h-14 bg-white/20 border border-white/30 rounded-2xl flex items-center justify-center font-black text-2xl">
                      {selectedStudent.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="bg-orange-500/30 text-orange-200 border border-orange-400/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                        {getCurrentSemester(selectedStudent.batch)}
                      </span>
                      <h2 className="text-2xl font-black uppercase tracking-wide leading-tight mt-1">
                        {selectedStudent.name}
                      </h2>
                    </div>
                  </div>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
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
              <div className="p-6 md:p-8 space-y-6 bg-gray-50/50 max-h-[75vh] overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Batch Cycle</span>
                    <p className="text-sm font-extrabold text-gray-900">MCA {selectedStudent.batch}</p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Current Standing</span>
                    <span className="text-xs font-extrabold text-primary">
                      {getCurrentSemester(selectedStudent.batch)}
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs col-span-2 md:col-span-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Placement Status</span>
                    {selectedStudent.company ? (
                      <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                        Placed ({selectedStudent.company})
                      </span>
                    ) : (selectedStudent.batch === '2023-2025' || selectedStudent.batch === '2024-2026') ? (
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                        OffCampus
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-200">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>

                {/* Placement Banner */}
                {selectedStudent.company && (
                  <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-5 rounded-2xl border border-orange-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-orange-600" />
                        <span className="text-xs font-black text-orange-900 uppercase">Campus Placement Details</span>
                      </div>
                      <span className="text-sm font-black text-green-700">{selectedStudent.package}</span>
                    </div>
                    <p className="text-lg font-black text-gray-900">{selectedStudent.company}</p>
                  </div>
                )}

                {/* Academic Marks & Performance Section */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart2 className="h-5 w-5 text-primary" />
                      <h4 className="text-base font-extrabold text-gray-900">Academic Marks Breakdown</h4>
                    </div>
                    {studentMarks && (
                      <span className="text-xs font-black text-primary bg-[#4338a0]/10 px-3 py-1 rounded-full border border-primary/20">
                        Evaluated Records Available
                      </span>
                    )}
                  </div>

                  {studentMarks ? (
                    <div>
                      {/* Semester Tabs */}
                      <div className="flex border-b border-gray-200 mb-4 gap-2 overflow-x-auto">
                        {(['sem1', 'sem2', 'sem3', 'sem4'] as const).map((semKey) => {
                          const semLabel = semKey === 'sem1' ? 'Sem I' : semKey === 'sem2' ? 'Sem II' : semKey === 'sem3' ? 'Sem III' : 'Sem IV'
                          const stats = semKey === 'sem1' ? sem1Stats : semKey === 'sem2' ? sem2Stats : semKey === 'sem3' ? sem3Stats : sem4Stats
                          const hasData = !!stats

                          return (
                            <button
                              key={semKey}
                              onClick={() => setActiveSemTab(semKey)}
                              className={`py-2 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
                                activeSemTab === semKey
                                  ? 'border-primary text-primary bg-red-50/50 rounded-t-lg'
                                  : 'border-transparent text-gray-400 hover:text-gray-700'
                              }`}
                            >
                              <span>{semLabel}</span>
                              {hasData && (
                                <span className="text-[10px] bg-[#4338a0]/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                                  {stats.percentage}%
                                </span>
                              )}
                            </button>
                          )
                        })}
                      </div>

                      {/* Subject Marks Table */}
                      {(() => {
                        const semData = studentMarks[activeSemTab]
                        const stats = activeSemTab === 'sem1' ? sem1Stats : activeSemTab === 'sem2' ? sem2Stats : activeSemTab === 'sem3' ? sem3Stats : sem4Stats

                        if (!semData || Object.keys(semData).length === 0 || !stats) {
                          return (
                            <div className="py-8 text-center text-gray-400 text-xs font-semibold bg-gray-50 rounded-xl border border-dashed border-gray-200">
                              Marks for this semester have not been evaluated or uploaded yet.
                            </div>
                          )
                        }

                        return (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between px-2 text-xs font-bold text-gray-500">
                              <span>Subject Name</span>
                              <span>Score / Max</span>
                            </div>
                            
                            <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50">
                              {Object.entries(semData).map(([subject, mark], i) => {
                                const maxMark = subject.toUpperCase().includes('PROJECT') ? 200 : 100
                                const isPassed = mark !== null && (mark / maxMark) >= 0.4

                                return (
                                  <div key={i} className="flex items-center justify-between p-3 text-xs hover:bg-white transition">
                                    <span className="font-bold text-gray-800 flex-1 pr-4">{subject}</span>
                                    <div className="flex items-center gap-2">
                                      {mark !== null ? (
                                        <>
                                          <span className="font-black text-gray-900 text-sm">{mark}</span>
                                          <span className="text-gray-400 text-[10px]">/ {maxMark}</span>
                                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                                            isPassed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                          }`}>
                                            {isPassed ? 'PASS' : 'FAIL'}
                                          </span>
                                        </>
                                      ) : (
                                        <span className="text-gray-400 font-bold italic">N/A</span>
                                      )}
                                    </div>
                                  </div>
                                )
                              })}
                            </div>

                            <div className="p-3 bg-red-50/80 rounded-xl border border-red-100 flex items-center justify-between text-xs font-bold text-primary">
                              <span>Semester Total Aggregate</span>
                              <span className="font-black text-sm">
                                {stats.obtained} / {stats.totalMax} ({stats.percentage}%)
                              </span>
                            </div>
                          </div>
                        )
                      })()}
                    </div>
                  ) : (
                    <div className="py-6 text-center text-gray-400 text-xs font-semibold bg-gray-50 rounded-xl border border-dashed border-gray-200">
                      Evaluated exam marks for {selectedStudent.batch} batch are in progress.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. FACULTY & ADMIN CONTRIBUTIONS MODAL */}
      <AnimatePresence>
        {selectedFaculty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedFaculty(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200 my-8"
            >
              {/* Faculty Modal Header */}
              <div className="p-6 md:p-8 bg-[#4338a0] text-white flex justify-between items-start gap-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative z-10 flex-1 flex items-center gap-4">
                  <img
                    src={selectedFaculty.image}
                    alt={selectedFaculty.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white/30 shadow-md shrink-0"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none'
                    }}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="bg-purple-500/30 text-purple-200 border border-purple-400/30 px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider">
                        {selectedFaculty.designation}
                      </span>
                      {selectedFaculty.isDualRole && (
                        <span className="bg-amber-400/30 text-amber-200 border border-amber-300/30 px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-amber-300" /> BITM Student Alumnus & Faculty
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-black uppercase tracking-wide leading-tight">
                      {selectedFaculty.name}
                    </h2>
                    <p className="text-xs text-white/70 font-medium mt-1">
                      {selectedFaculty.email} • {selectedFaculty.teachingExp} Experience
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedFaculty(null)}
                  className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition relative z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Faculty Modal Navigation Tabs */}
              <div className="px-6 pt-4 bg-gray-100/70 border-b border-gray-200 flex flex-wrap gap-2 overflow-x-auto">
                <button
                  onClick={() => setActiveFacultyTab('journals')}
                  className={`pb-3 px-3 text-xs font-extrabold uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 ${
                    activeFacultyTab === 'journals'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Journals & Conferences ({selectedFaculty.journals.length + selectedFaculty.conferences.length})
                </button>

                <button
                  onClick={() => setActiveFacultyTab('patents')}
                  className={`pb-3 px-3 text-xs font-extrabold uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 ${
                    activeFacultyTab === 'patents'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Patents ({selectedFaculty.patents.length})
                </button>

                <button
                  onClick={() => setActiveFacultyTab('fdps')}
                  className={`pb-3 px-3 text-xs font-extrabold uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 ${
                    activeFacultyTab === 'fdps'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  FDP & SDP ({selectedFaculty.fdps.length})
                </button>

                <button
                  onClick={() => setActiveFacultyTab('certs')}
                  className={`pb-3 px-3 text-xs font-extrabold uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 ${
                    activeFacultyTab === 'certs'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  Certificates ({selectedFaculty.certificates.length})
                </button>

                {selectedFaculty.isDualRole && (
                  <button
                    onClick={() => setActiveFacultyTab('studentProfile')}
                    className={`pb-3 px-3 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 ${
                      activeFacultyTab === 'studentProfile'
                        ? 'border-orange-500 text-orange-600 bg-orange-50 rounded-t-lg'
                        : 'border-transparent text-orange-600/70 hover:text-orange-700'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-orange-500" />
                    Student Academic Profile
                  </button>
                )}
              </div>

              {/* Faculty Modal Body */}
              <div className="p-6 md:p-8 space-y-6 bg-gray-50/50 max-h-[65vh] overflow-y-auto">
                
                {/* 1. Journals & Conferences Tab */}
                {activeFacultyTab === 'journals' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" /> Published Journals & Conference Proceedings
                    </h4>

                    {[...selectedFaculty.journals, ...selectedFaculty.conferences].length > 0 ? (
                      <div className="space-y-3">
                        {[...selectedFaculty.journals, ...selectedFaculty.conferences].map((item, i) => (
                          <div key={i} className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs hover:border-primary/30 transition">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[10px] font-black text-primary bg-red-50 px-2.5 py-0.5 rounded-md uppercase border border-red-100">
                                {item.type}
                              </span>
                              {item.month && (
                                <span className="text-[10px] font-bold text-gray-500">{item.month}</span>
                              )}
                            </div>
                            <h5 className="text-xs font-bold text-gray-900 leading-snug mb-2">
                              {item.title}
                            </h5>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                              <span>Publisher: <strong className="text-gray-800">{item.publisher || 'Academic Publication'}</strong></span>
                              {item.link && (
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary font-bold hover:underline">
                                  View Publication <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 text-center text-gray-400 text-xs font-semibold bg-white rounded-2xl border border-dashed border-gray-200">
                        No published journal entries uploaded for this faculty member yet.
                      </div>
                    )}
                  </div>
                )}

                {/* 2. Patents Tab */}
                {activeFacultyTab === 'patents' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-orange-600" /> Official Published Patent Applications
                    </h4>

                    {selectedFaculty.patents.length > 0 ? (
                      <div className="space-y-3">
                        {selectedFaculty.patents.map((patent, i) => (
                          <div key={i} className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[10px] font-black text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-md border border-orange-200">
                                App No: {patent.appNo}
                              </span>
                              <span className="text-[10px] font-bold text-gray-500">Published: {patent.date}</span>
                            </div>
                            <h5 className="text-xs font-bold text-gray-900 leading-snug">
                              {patent.title}
                            </h5>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 text-center text-gray-400 text-xs font-semibold bg-white rounded-2xl border border-dashed border-gray-200">
                        No patent applications filed or published for this faculty member yet.
                      </div>
                    )}
                  </div>
                )}

                {/* 3. FDP & SDP Tab */}
                {activeFacultyTab === 'fdps' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-purple-600" /> Faculty Development & Skill Enhancement Programs
                    </h4>

                    {selectedFaculty.fdps.length > 0 ? (
                      <div className="divide-y divide-gray-100 bg-white border border-gray-200/80 rounded-2xl overflow-hidden">
                        {selectedFaculty.fdps.map((fdp, i) => (
                          <div key={i} className="p-3.5 hover:bg-gray-50 transition flex items-center justify-between text-xs">
                            <span className="font-bold text-gray-900 flex-1 pr-4">{fdp.title}</span>
                            <span className="text-[11px] font-extrabold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-100 shrink-0">
                              {fdp.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 text-center text-gray-400 text-xs font-semibold bg-white rounded-2xl border border-dashed border-gray-200">
                        No FDP or SDP participation records found for this faculty member.
                      </div>
                    )}
                  </div>
                )}

                {/* 4. Certificates Tab */}
                {activeFacultyTab === 'certs' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
                      <Award className="w-4 h-4 text-green-600" /> Professional & Academic Certifications
                    </h4>

                    {selectedFaculty.certificates.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedFaculty.certificates.map((cert, i) => (
                          <div key={i} className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                            <div className="flex items-center gap-2 mb-1 text-green-700 font-extrabold text-xs">
                              <Award className="w-4 h-4" /> {cert.issuedBy || 'BITM Certification'}
                            </div>
                            <h5 className="text-xs font-bold text-gray-900">{cert.title}</h5>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 text-center text-gray-400 text-xs font-semibold bg-white rounded-2xl border border-dashed border-gray-200">
                        No professional certificates uploaded for this faculty member.
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Dual Role Student Profile Tab (Pradhyumn SG & Nida Fatima K) */}
                {activeFacultyTab === 'studentProfile' && facultyDualStudentData && (
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-5 rounded-2xl border border-orange-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-orange-900 uppercase flex items-center gap-1.5">
                          <GraduationCap className="w-4 h-4 text-orange-600" /> Student Alumnus & Faculty Appointment
                        </span>
                        <span className="text-sm font-black text-green-700">{facultyDualStudentData.package}</span>
                      </div>
                      <p className="text-base font-black text-gray-900">
                        Placed at <span className="text-primary">{facultyDualStudentData.company}</span> (MCA {facultyDualStudentData.batch} Batch)
                      </p>
                      <p className="text-xs text-gray-600 font-medium">
                        Student USN: <strong>{facultyDualStudentData.usn}</strong> — Completed MCA degree and appointed as Faculty in the BITM Department of MCA.
                      </p>
                    </div>

                    {facultyDualMarks && (
                      <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-3">
                        <h5 className="text-xs font-extrabold text-gray-900">Evaluated Student Semester Marks Record:</h5>
                        <div className="text-xs font-medium text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100 flex justify-between">
                          <span>Semester I Aggregate Score</span>
                          <span className="font-black text-primary">
                            {calculateSemStats(facultyDualMarks.sem1)?.obtained} / 700 ({calculateSemStats(facultyDualMarks.sem1)?.percentage}%)
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Filter Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Global Search Filter
          </h3>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Search Students, Faculty & Admin by Name, USN, Company, or Contributions (Journals, Patents, FDPs).
          </p>
        </div>

        {/* Category & Batch Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold rounded-xl p-2.5 outline-none focus:border-primary"
          >
            <option value="All">All Categories (Students & Faculty)</option>
            <option value="Students Only">Students Only</option>
            <option value="Faculty Only">Faculty & Admin Only</option>
            <option value="2023-2025">2023-2025 Student Batch</option>
            <option value="2024-2026">2024-2026 Student Batch</option>
            <option value="2025-2027">2025-2027 Student Batch</option>
            <option value="2026-2028">2026-2028 Student Batch</option>
          </select>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by Name (e.g. Dr Hayath Ali, Pallavi, Pradhyumn), USN (3BR24MC001), Company (BITM), or Patents/Journals..." 
          className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl pl-12 pr-10 py-3.5 text-gray-900 text-sm font-semibold focus:outline-none focus:border-primary focus:bg-white transition-all shadow-xs"
        />
        {query && (
          <button 
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Results Section */}
      {query || selectedFilter !== 'All' ? (
        (filteredStudents.length > 0 || filteredFaculty.length > 0) ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-bold text-gray-500 px-1">
              <span>Found {filteredStudents.length + filteredFaculty.length} match{filteredStudents.length + filteredFaculty.length !== 1 ? 'es' : ''}</span>
              <span className="uppercase text-[10px] tracking-wider text-primary">Click any card to view full profile & contributions</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-1 scrollbar-thin">
              
              {/* Render Faculty & Admin Cards */}
              {filteredFaculty.map((faculty) => (
                <div
                  key={faculty.id}
                  onClick={() => { setSelectedFaculty(faculty); setActiveFacultyTab('journals') }}
                  className="bg-purple-50/50 hover:bg-white p-5 rounded-2xl border border-purple-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between mb-2">
                      {faculty.roleTag === 'admin' || faculty.id === 'fac_girish' || faculty.name.includes('Girish') ? (
                        <span className="text-[10px] font-black text-primary bg-red-100 border border-red-200 px-2.5 py-0.5 rounded-md uppercase">
                          HOD & ADMIN
                        </span>
                      ) : faculty.roleTag === 'hod' ? (
                        <span className="text-[10px] font-black text-primary bg-red-100 border border-red-200 px-2.5 py-0.5 rounded-md uppercase">
                          HOD & ADMIN
                        </span>
                      ) : (
                        <span className="text-[10px] font-black text-purple-800 bg-purple-100 border border-purple-200 px-2 py-0.5 rounded-md uppercase">
                          FACULTY
                        </span>
                      )}

                      {faculty.isDualRole && (
                        <span className="text-[10px] font-black text-amber-800 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-md uppercase">
                          BITM STUDENT & FACULTY
                        </span>
                      )}
                    </div>

                    {/* Faculty Name & Designation */}
                    <div className="flex items-center gap-3 my-2">
                      <img
                        src={faculty.image}
                        alt={faculty.name}
                        className="w-11 h-11 rounded-xl object-cover border border-purple-200 shrink-0"
                        onError={(e) => { (e.target as HTMLElement).style.display = 'none' }}
                      />
                      <div>
                        <h4 className="text-base font-extrabold text-gray-900 group-hover:text-purple-900 transition-colors leading-tight">
                          {faculty.name}
                        </h4>
                        <p className="text-xs text-gray-500 font-bold mt-0.5">{faculty.designation}</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer Info: Contribution Counts */}
                  <div className="mt-3 pt-3 border-t border-purple-100/80 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold text-purple-900">
                      <span className="bg-white px-2 py-0.5 rounded-md border border-purple-200">
                        📄 {faculty.journals.length + faculty.conferences.length} Papers
                      </span>
                      {faculty.patents.length > 0 && (
                        <span className="bg-amber-50 text-amber-900 px-2 py-0.5 rounded-md border border-amber-200">
                          💡 {faculty.patents.length} Patents
                        </span>
                      )}
                      {faculty.fdps.length > 0 && (
                        <span className="bg-purple-100/70 text-purple-900 px-2 py-0.5 rounded-md border border-purple-200">
                          🎓 {faculty.fdps.length} FDPs
                        </span>
                      )}
                    </div>

                    {faculty.isDualRole && faculty.studentUsn && (
                      <div className="text-xs font-black text-green-700 bg-green-50 border border-green-200 p-1.5 rounded-xl flex items-center justify-between mt-1">
                        <span>💼 BITM Student Placed (3 LPA)</span>
                        <span className="text-[10px] uppercase font-bold text-green-800">Faculty</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Render Student Cards */}
              {filteredStudents.map((student) => {
                const marks = marksMap.get(student.usn.toUpperCase())
                const currentSem = getCurrentSemester(student.batch)
                const sem1S = marks ? calculateSemStats(marks.sem1) : null
                const sem3S = marks ? calculateSemStats(marks.sem3) : null
                const primaryStats = sem3S || sem1S

                return (
                  <div
                    key={student.usn}
                    onClick={() => { setSelectedStudent(student); setActiveSemTab('sem1') }}
                    className="bg-gray-50/70 hover:bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black text-orange-500 bg-orange-50 px-2.5 py-0.5 rounded-md border border-orange-100 uppercase">
                          {student.usn}
                        </span>
                        <span className="text-[10px] font-black text-primary bg-red-50 border border-red-100 px-2 py-0.5 rounded-md uppercase">
                          {currentSem}
                        </span>
                      </div>

                      {/* Student Name */}
                      <h4 className="text-base font-extrabold text-gray-900 group-hover:text-primary transition-colors leading-tight mb-2">
                        {student.name}
                      </h4>
                    </div>

                    {/* Footer Info: Marks & Placement */}
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-1.5">
                      {/* Academic Performance Badge */}
                      {primaryStats ? (
                        <div className="flex items-center justify-between text-xs font-bold text-gray-700 bg-gray-100/70 p-2 rounded-xl">
                          <span className="text-[10px] text-gray-500 uppercase font-black">Score</span>
                          <span className="text-primary font-black">
                            {primaryStats.obtained} / {primaryStats.totalMax} ({primaryStats.percentage}%)
                          </span>
                        </div>
                      ) : (
                        <div className="text-[11px] font-bold text-gray-400">
                          MCA {student.batch} Roster
                        </div>
                      )}

                      {/* Placement Info */}
                      {student.company ? (
                        <div className="text-xs font-black text-green-700 bg-green-50 border border-green-200 p-2 rounded-xl flex items-center justify-between">
                          <span className="truncate">💼 {student.company}</span>
                          <span className="shrink-0">{student.package}</span>
                        </div>
                      ) : (student.batch === '2023-2025' || student.batch === '2024-2026') ? (
                        <div className="text-xs font-black text-blue-700 bg-blue-50 border border-blue-200 p-2 rounded-xl flex items-center justify-between">
                          <span>🌐 OffCampus</span>
                          <span className="text-[10px] uppercase font-bold text-blue-600">Graduated</span>
                        </div>
                      ) : (
                        <div className="text-[11px] font-bold text-gray-400 p-1">
                          Placement In Progress
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-400 py-12 border-2 border-dashed border-gray-200 rounded-2xl font-bold text-sm">
            No records found matching "{query || selectedFilter}".
          </div>
        )
      ) : (
        <div className="text-center text-gray-400 py-12 border-2 border-dashed border-gray-200 rounded-2xl font-bold text-sm">
          Start typing a Name (e.g. Dr Hayath Ali, Pradhyumn, Pallavi), USN, Company, or Patent/Journal topic above to query records.
        </div>
      )}

    </div>
  )
}
