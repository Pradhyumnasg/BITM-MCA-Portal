'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Search, Users, X, Award, BarChart3, ChevronRight, Percent, Star, CheckCircle2, Building2, BarChart2 } from 'lucide-react'
import ResultChart from '@/components/ResultChart'
import { marks2023_2025, marks2024_2026, marks2025_2027, type StudentMarks } from '@/data/student-marks'
import { allStudents } from '@/data/student-records'

const batchData: Record<string, StudentMarks[]> = {
  '2023-2025': marks2023_2025,
  '2024-2026': marks2024_2026,
  '2025-2027': marks2025_2027,
}

const batches = ['2023-2025', '2024-2026', '2025-2027'] as const

// Helper to compute stats for a single semester
const calculateSemStats = (semObj: Record<string, number | null> | undefined, isSem3Project: boolean = false) => {
  if (!semObj || typeof semObj !== "object" || Object.keys(semObj).length === 0) return null;
  let totalObtained = 0;
  let totalMax = 0;
  let count = 0;

  Object.entries(semObj).forEach(([sub, mark]) => {
    if (mark !== null && mark !== undefined && typeof mark === "number") {
      totalObtained += mark;
      const maxMark = isSem3Project && sub.toUpperCase().includes("PROJECT") ? 200 : 100;
      totalMax += maxMark;
      count++;
    }
  });

  if (totalMax === 0 || count === 0) return null;
  return {
    obtained: totalObtained,
    totalMax,
    percentage: Math.round((totalObtained / totalMax) * 100),
    count,
  };
};

export default function StudentsPage() {
  const [activeBatch, setActiveBatch] = useState<string>('2023-2025')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStudent, setSelectedStudent] = useState<StudentMarks | null>(null)
  const [chartSem, setChartSem] = useState<"sem1" | "sem2" | "sem3" | "sem4">("sem1")
  const [isMounted, setIsMounted] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userBatch, setUserBatch] = useState<string | null>(null)

  React.useEffect(() => {
    setIsMounted(true)
    if (typeof window !== 'undefined') {
      const role = localStorage.getItem('bitm_user_role')
      const batch = localStorage.getItem('bitm_user_batch')
      setUserRole(role)
      setUserBatch(batch)
      if (role === 'student' && batch) {
        setActiveBatch(batch)
      }
    }
  }, [])

  const students = batchData[activeBatch] || []

  // Filter students based on search query
  const filtered = useMemo(() => {
    if (!searchQuery) return students
    const q = searchQuery.toLowerCase().trim()
    return students.filter(
      s =>
        (s.name && s.name.toLowerCase().includes(q)) ||
        (s.usn && s.usn.toLowerCase().includes(q))
    )
  }, [students, searchQuery])

  // Lookup placement record if available
  const studentPlacementRecord = useMemo(() => {
    if (!selectedStudent) return null;
    return allStudents.find((s) => s.usn.toUpperCase() === selectedStudent.usn.toUpperCase());
  }, [selectedStudent]);

  // Helper: max mark for subject
  const getMaxMark = (subject: string | undefined | null, sem: string) => {
    if (activeBatch === '2023-2025') return 100
    if ((sem === 'sem3' || sem === 'sem4') && subject && typeof subject === 'string' && subject.toUpperCase().includes('PROJECT')) return 200
    return 100
  }

  // Open modal and auto-select latest semester with marks
  const handleOpenStudentModal = (student: StudentMarks) => {
    setSelectedStudent(student)
    if (student.sem4 && typeof student.sem4 === 'object' && Object.values(student.sem4).some(v => v !== null && v !== undefined)) {
      setChartSem('sem4')
    } else if (student.sem3 && typeof student.sem3 === 'object' && Object.values(student.sem3).some(v => v !== null && v !== undefined)) {
      setChartSem('sem3')
    } else if (student.sem2 && typeof student.sem2 === 'object' && Object.values(student.sem2).some(v => v !== null && v !== undefined)) {
      setChartSem('sem2')
    } else {
      setChartSem('sem1')
    }
  }

  // Calculate stats for all semesters
  const sem1Stats = useMemo(() => calculateSemStats(selectedStudent?.sem1), [selectedStudent]);
  const sem2Stats = useMemo(() => calculateSemStats(selectedStudent?.sem2), [selectedStudent]);
  const sem3Stats = useMemo(() => calculateSemStats(selectedStudent?.sem3, activeBatch !== '2023-2025'), [selectedStudent, activeBatch]);
  const sem4Stats = useMemo(() => calculateSemStats(selectedStudent?.sem4, activeBatch !== '2023-2025'), [selectedStudent, activeBatch]);

  // Prepare chart data for Recharts
  const chartData = useMemo(() => {
    if (!selectedStudent) return []
    const semData = selectedStudent[chartSem as keyof StudentMarks]
    if (!semData || typeof semData !== 'object') return []

    return Object.entries(semData)
      .filter(([subject, marks]) => subject && typeof subject === 'string' && subject.toLowerCase() !== 'total' && marks !== null && marks !== undefined && typeof marks === 'number')
      .map(([subject, marks]) => ({
        name: subject.split(' ').map(w => w[0] || '').join(''),
        fullName: subject,
        marks: Number(marks),
        maxMark: getMaxMark(subject, chartSem),
      }))
  }, [selectedStudent, chartSem, activeBatch])

  // Y-axis max domain
  const chartMaxDomain = useMemo(() => {
    if (!selectedStudent || activeBatch === '2023-2025') return 100
    if (chartSem === 'sem3' || chartSem === 'sem4') {
      const semObj = (selectedStudent[chartSem as keyof StudentMarks] || {}) as Record<string, number>
      if (semObj && typeof semObj === 'object') {
        const hasProject = Object.keys(semObj).some(k => k && typeof k === 'string' && k.toUpperCase().includes('PROJECT'))
        if (hasProject) return 200
      }
    }
    return 100
  }, [selectedStudent, chartSem, activeBatch])

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      {/* Student Profile & Result Modal (Identical Layout to Global Search Filter) */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedStudent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200 my-8 flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 bg-[#7c0014] text-white flex justify-between items-start gap-4 relative overflow-hidden shrink-0">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative z-10 flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-14 h-14 bg-white/20 border border-white/30 rounded-2xl flex items-center justify-center font-black text-2xl">
                      {selectedStudent.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="bg-orange-500/30 text-orange-200 border border-orange-400/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                        {activeBatch === "2023-2025" ? "MCA Completed (Graduated)" : activeBatch === "2024-2026" ? "MCA 4th Sem" : "MCA 1st Sem"}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wide leading-tight mt-1">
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
                  className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition relative z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6 bg-gray-50/50 max-h-[78vh] overflow-y-auto">
                {/* Stats Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Batch Cycle</span>
                    <p className="text-sm font-extrabold text-gray-900">MCA {activeBatch}</p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Current Standing</span>
                    <span className="text-xs font-extrabold text-[#7c0014]">
                      {activeBatch === "2023-2025" ? "MCA Completed (Graduated)" : activeBatch === "2024-2026" ? "MCA 4th Sem" : "MCA 1st Sem"}
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs col-span-2 md:col-span-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Placement Status</span>
                    {studentPlacementRecord?.company ? (
                      <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                        Placed ({studentPlacementRecord.company})
                      </span>
                    ) : (activeBatch === "2023-2025" || activeBatch === "2024-2026") ? (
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

                {/* Placement Details Banner */}
                {studentPlacementRecord?.company && (
                  <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-5 rounded-2xl border border-orange-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-orange-600" />
                        <span className="text-xs font-black text-orange-900 uppercase">Campus Placement Details</span>
                      </div>
                      <span className="text-sm font-black text-green-700">{studentPlacementRecord.package}</span>
                    </div>
                    <p className="text-lg font-black text-gray-900">{studentPlacementRecord.company}</p>
                  </div>
                )}

                {/* Performance Analytics Chart AT THE TOP OF MODAL BODY */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-orange-500" />
                      <h4 className="text-base font-extrabold text-gray-900">Performance Visual Analytics</h4>
                    </div>
                    <span className="text-xs font-black text-[#7c0014] bg-red-50 px-3 py-1 rounded-full border border-red-100">
                      {chartSem.toUpperCase()}
                    </span>
                  </div>
                  <ResultChart chartData={chartData} maxDomain={chartMaxDomain} />
                </div>

                {/* Academic Marks Breakdown Section */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart2 className="h-5 w-5 text-[#7c0014]" />
                      <h4 className="text-base font-extrabold text-gray-900">Academic Marks Breakdown</h4>
                    </div>
                    <span className="text-xs font-black text-[#7c0014] bg-[#7c0014]/10 px-3 py-1 rounded-full border border-[#7c0014]/20">
                      Evaluated Records Available
                    </span>
                  </div>

                  <div>
                    {/* Semester Tabs */}
                    <div className="flex border-b border-gray-200 mb-4 gap-2 overflow-x-auto">
                      {(["sem1", "sem2", "sem3", "sem4"] as const).map((semKey) => {
                        const semLabel = semKey === "sem1" ? "SEM I" : semKey === "sem2" ? "SEM II" : semKey === "sem3" ? "SEM III" : "SEM IV";
                        const stats = semKey === "sem1" ? sem1Stats : semKey === "sem2" ? sem2Stats : semKey === "sem3" ? sem3Stats : sem4Stats;
                        const hasData = !!stats;

                        return (
                          <button
                            key={semKey}
                            onClick={() => setChartSem(semKey)}
                            className={`py-2 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
                              chartSem === semKey
                                ? "border-[#7c0014] text-[#7c0014] bg-red-50/50 rounded-t-lg"
                                : "border-transparent text-gray-400 hover:text-gray-700"
                            }`}
                          >
                            <span>{semLabel}</span>
                            {hasData && (
                              <span className="text-[10px] bg-[#7c0014]/10 text-[#7c0014] px-1.5 py-0.5 rounded-full font-bold">
                                {stats.percentage}%
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Subject Marks Table */}
                    {(() => {
                      const semData = selectedStudent[chartSem as keyof StudentMarks];
                      const stats = chartSem === "sem1" ? sem1Stats : chartSem === "sem2" ? sem2Stats : chartSem === "sem3" ? sem3Stats : sem4Stats;

                      if (!semData || Object.keys(semData).length === 0 || !stats) {
                        return (
                          <div className="py-8 text-center text-gray-400 text-xs font-semibold bg-gray-50 rounded-xl border border-dashed border-gray-200">
                            Marks for this semester have not been evaluated or uploaded yet.
                          </div>
                        );
                      }

                      return (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between px-2 text-xs font-bold text-gray-500">
                            <span>Subject Name</span>
                            <span>Score / Max</span>
                          </div>

                          <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50">
                            {Object.entries(semData).map(([subject, mark], i) => {
                              const maxMark = getMaxMark(subject, chartSem);
                              const isPassed = mark !== null && mark !== undefined && typeof mark === "number" && (mark / maxMark) >= 0.4;

                              return (
                                <div key={i} className="flex items-center justify-between p-3 text-xs hover:bg-white transition">
                                  <span className="font-bold text-gray-800 flex-1 pr-4 uppercase">{subject}</span>
                                  <div className="flex items-center gap-2">
                                    {mark !== null && mark !== undefined ? (
                                      <>
                                        <span className="font-black text-gray-900 text-sm">{mark}</span>
                                        <span className="text-gray-400 text-[10px]">/ {maxMark}</span>
                                        <span
                                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                                            isPassed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                          }`}
                                        >
                                          {isPassed ? "PASS" : "FAIL"}
                                        </span>
                                      </>
                                    ) : (
                                      <span className="text-gray-400 font-bold italic">N/A</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="p-3 bg-red-50/80 rounded-xl border border-red-100 flex items-center justify-between text-xs font-bold text-[#7c0014]">
                            <span>Semester Total Aggregate</span>
                            <span className="font-black text-sm">
                              {stats.obtained} / {stats.totalMax} ({stats.percentage}%)
                            </span>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="bg-[#7c0014] pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
          >
            <Users className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">LMS Portal</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
          >
            Student <span className="text-orange-400">Directory</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-sm md:text-base font-medium"
          >
            Student roster and academic records across all MCA batches at BITM.
          </motion.p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-5 md:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">

          {/* Batch Toggle */}
          <div className="flex flex-col gap-2 w-full lg:w-auto">
            <span className="text-[10px] font-bold text-[#7c0014] uppercase tracking-[0.2em] ml-2">
              Select Batch Cycle
            </span>
            <div className="flex flex-wrap lg:flex-nowrap bg-gray-100 p-1.5 rounded-2xl shadow-inner border border-gray-200/50 w-full lg:w-fit gap-1">
              {(isMounted && userRole === 'student'
                ? [userBatch || '2025-2027']
                : batches
              ).map((batch) => (
                <button
                  key={batch}
                  onClick={() => { setActiveBatch(batch); setSearchQuery('') }}
                  className={`flex-1 lg:flex-none px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                    activeBatch === batch
                      ? 'bg-[#7c0014] text-white shadow-lg transform scale-[1.02]'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
                  }`}
                >
                  {batch}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="flex flex-col gap-2 w-full lg:w-[400px]">
            <span className="text-[10px] font-bold text-[#7c0014] uppercase tracking-[0.2em] ml-2">
              Locate Student
            </span>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search by Name or USN..."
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
            <div className="w-2 h-2 rounded-full bg-[#7c0014]" />
            <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Batch {activeBatch}
            </span>
            <span className="px-3 py-1 bg-[#7c0014]/10 text-[#7c0014] text-sm font-extrabold rounded-full border border-[#7c0014]/20">
              {filtered.length} Student{filtered.length !== 1 ? 's' : ''} Listed
            </span>
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#7c0014] transition-colors"
            >
              <X className="w-4 h-4" /> Clear Search
            </button>
          )}
        </div>
      </section>

      {/* Main Table */}
      <section className="container mx-auto px-4 max-w-6xl mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBatch}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.length > 0 ? (
              <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-[56px_180px_1fr] bg-[#7c0014] text-white text-xs font-black uppercase tracking-widest px-6 py-4">
                  <span className="text-white/60">#</span>
                  <span>USN</span>
                  <span>Student Name</span>
                </div>

                {/* Rows */}
                <div className="divide-y divide-gray-100">
                  {filtered.map((student, idx) => (
                    <motion.div
                      key={student.usn}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.1 }}
                      onClick={() => handleOpenStudentModal(student)}
                      className={`grid grid-cols-[56px_180px_1fr] items-center px-6 py-3.5 hover:bg-[#7c0014]/5 transition-colors cursor-pointer group ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/70'
                      }`}
                    >
                      {/* Serial */}
                      <span className="text-xs font-bold text-gray-300 tabular-nums">{idx + 1}</span>

                      {/* USN */}
                      <span className="text-xs font-black text-orange-500 bg-orange-50 border border-orange-100 px-2.5 py-1 rounded-full w-fit tracking-wider uppercase">
                        {student.usn}
                      </span>

                      {/* Name */}
                      <span className="text-sm font-semibold text-gray-800 group-hover:text-[#7c0014] transition-colors">
                        {student.name}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Footer count */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-bold uppercase tracking-wider">
                  <span>Showing {filtered.length} of {students.length} Records</span>
                  <span>Department of Computer Applications</span>
                </div>
              </div>
            ) : (
              <div className="py-24 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-sm mx-auto">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                  <div className="text-4xl">🎓</div>
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-3">
                  {searchQuery ? 'No Students Found' : 'Coming Soon'}
                </h3>
                <p className="text-gray-500 font-medium max-w-sm px-6 leading-relaxed">
                  {searchQuery
                    ? `No record found matching "${searchQuery}". Try searching by name or USN.`
                    : `Student records for the ${activeBatch} batch are currently being prepared.`}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

    </div>
  )
}
