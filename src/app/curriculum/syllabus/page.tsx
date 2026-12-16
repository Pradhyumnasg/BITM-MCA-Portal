'use client'

import { firstSemester, commonCourses, tracks } from '@/data/syllabus-2026'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Layers, Laptop, ShieldCheck, Cloud, Code, Database, ChevronRight, FileText, CheckCircle2 } from 'lucide-react'

// --- Data extracted from FINAL SCHEME.pdf ---
const semesters = [
  {
    id: "sem1",
    title: "I Semester",
    credits: 18,
    courses: [
      { code: "MC101", name: "Problem Solving using C", type: "IPCC", credits: 4 },
      { code: "MMC102", name: "Discrete Mathematics, Graph Theory, Probability and Statistics", type: "BSC", credits: 3 },
      { code: "MMC103", name: "Database Management Systems", type: "PCC", credits: 3 },
      { code: "MMC104", name: "Operating System", type: "PCC", credits: 3 },
      { code: "MMC105", name: "Web Technologies", type: "PCC", credits: 3 },
      { code: "MMCL106", name: "DBMS and Web Technologies Laboratory", type: "PCCL", credits: 2 },
      { code: "MRMI107", name: "Research Methodology and IPR", type: "NCMC", credits: "PP" },
      { code: "MMAT108", name: "Mathematics Bridge Course", type: "NCMC", credits: "PP" }
    ]
  },
  {
    id: "sem2",
    title: "II Semester",
    credits: 22,
    courses: [
      { code: "MC201", name: "Data Analytics using python", type: "IPCC", credits: 4 },
      { code: "MMC202", name: "Object Oriented Programming using JAVA", type: "PCC", credits: 4 },
      { code: "MMC203", name: "Data Structure and Algorithms", type: "PCC", credits: 4 },
      { code: "MMC204", name: "Software Engineering", type: "PCC", credits: 3 },
      { code: "MMC205", name: "Web Application Development", type: "PCC", credits: 3 },
      { code: "MMCL206", name: "Object Oriented Programming using JAVA Laboratory", type: "PCCL", credits: 2 },
      { code: "MMCL207", name: "Data Structure and Algorithms Laboratory", type: "PCCL", credits: 2 },
      { code: "MAEC258", name: "Ability Enhancement Course with Seminar", type: "NCMC", credits: "PP" }
    ]
  },
  {
    id: "sem3",
    title: "III Semester",
    credits: 24,
    note: "Students can opt for any three courses from one specialization.",
    courses: [
      { code: "MMCx311x", name: "Specialization Paper I", type: "PEC", credits: 3 },
      { code: "MMCx311x", name: "Specialization Paper II", type: "PEC", credits: 3 },
      { code: "MMCx311x", name: "Specialization Paper III", type: "PEC", credits: 3 },
      { code: "MPRJ384", name: "Project Work (25-30 hours per week)", type: "PROJ", credits: 15 }
    ]
  },
  {
    id: "sem4",
    title: "IV Semester",
    credits: 16,
    courses: [
      { code: "MMC411X", name: "Professional Elective", type: "PEC", credits: 3 },
      { code: "MMC 452", name: "Technical Seminar", type: "TS", credits: 2 },
      { code: "MINT483", name: "Research / Industry / Startup Internship", type: "INT", credits: 11 }
    ]
  }
];

const specializations = [
  {
    title: "AIML (A)",
    icon: <Database className="w-6 h-6 text-primary" />,
    courses: [
      { code: "MMCA311A", name: "Machine Learning" },
      { code: "MMCA311B", name: "Natural Language Processing" },
      { code: "MMCA311C", name: "Deep Learning" },
      { code: "MMCA311D", name: "Computer Vision" },
    ]
  },
  {
    title: "DATA SCIENCE & ANALYTICS (B)",
    icon: <Laptop className="w-6 h-6 text-primary" />,
    courses: [
      { code: "MMCB311A", name: "Data Mining & Warehousing" },
      { code: "MMCB311B", name: "Big Data Analytics" },
      { code: "MMCB311C", name: "Social Media Analytics" },
      { code: "MMCB311D", name: "Statistical Analysis Using R" },
    ]
  },
  {
    title: "SECURITY (C)",
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    courses: [
      { code: "MMCC311A", name: "Ethical Hacking" },
      { code: "MMCC311B", name: "Cyber Security" },
      { code: "MMCC311C", name: "Cryptography & Network Security" },
      { code: "MMCC311D", name: "Cyber Crime & Digital Forensics" },
    ]
  },
  {
    title: "CLOUD COMPUTING (D)",
    icon: <Cloud className="w-6 h-6 text-primary" />,
    courses: [
      { code: "MMCD311A", name: "Cloud with AWS" },
      { code: "MMCD311B", name: "DevOps" },
      { code: "MMCD311C", name: "Design and Operation of Data Centers" },
      { code: "MMCD311D", name: "Block Chain Technology" },
    ]
  }
];

const professionalElectives = [
  { code: "MMC4111", name: "Prompt Engineering" },
  { code: "MMC4112", name: "Data Engineering" },
  { code: "MMC4113", name: "Agentic AI" },
  { code: "MMC4114", name: "Generative AI" },
  { code: "MMC4115", name: "Cross Platform Application Development" }
];
// --- End Data ---

const getTypeColor = (type: string) => {
  switch (type) {
    case 'IPCC': return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'PCC': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'PCCL': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    case 'PEC': return 'bg-green-100 text-green-800 border-green-200';
    case 'BSC': return 'bg-teal-100 text-teal-800 border-teal-200';
    case 'PROJ': return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'INT': return 'bg-rose-100 text-rose-800 border-rose-200';
    case 'NCMC': return 'bg-gray-100 text-gray-800 border-gray-200';
    case 'TS': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    default: return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};

const batches = ["2026–28 batch", "2024 scheme"] as const;
const syllabusPdf = "/review-files/documents/BITM-MCA-2026-SYLLABUS.pdf";
export default function SchemeAndSyllabus() {
  const [batch, setBatch] = useState(0);
  const [activeTab, setActiveTab] = useState<string>("sem1");

  const [trackIndex, setTrackIndex] = useState(0);
  const currentScheme = batch === 0;
  const secondSemester = [...commonCourses, ...tracks[trackIndex].courses];
  const semesterRows = currentScheme ? [
    { id: "sem1", title: "I Semester", courses: firstSemester, note: "Additional Mathematics carries PP in the syllabus.", credits: firstSemester.reduce((total, course) => total + (typeof course.credits === "number" ? course.credits : 0), 0) },
    { id: "sem2", title: "II Semester", courses: secondSemester, note: "Common courses and the selected specialization.", credits: secondSemester.reduce((total, course) => total + course.credits, 0) },
  ] : semesters;
  const trackCards = currentScheme ? tracks.map(track => ({ ...track, icon: <BookOpen className="w-6 h-6 text-primary" /> })) : specializations;

  function selectBatch(index: number) {
    if (batch !== index) setActiveTab("sem1");
    setBatch(index);
  }

  return (
    <div className="min-h-screen bg-background text-gray-900 pt-24 px-4 sm:px-6 lg:px-8 pb-24 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-gray-300 shadow-sm mb-6">
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-widest uppercase">Scheme &amp; Syllabus</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
            MCA <span className="text-primary">Curriculum Roadmap</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto font-medium leading-relaxed">
            {batch === 0 ? "2026–28 batch · Semesters I and II" : "2024 scheme · 80 credits · Outcome Based Education (OBE) and Choice Based Credit System (CBCS)"}
          </p>
        </motion.div>

        <div role="tablist" aria-label="Curriculum scheme" className="flex flex-wrap justify-center gap-3">
          {batches.map((label, index) => (
            <button key={label} type="button" role="tab" id={`batch-tab-${index}`}
              aria-selected={batch === index} aria-controls={batch === index ? `batch-panel-${index}` : undefined} tabIndex={batch === index ? 0 : -1}
              className={`rounded-xl border px-5 py-3 font-semibold ${batch === index ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground"}`}
              onClick={() => selectBatch(index)}
              onKeyDown={event => {
                const next = { ArrowRight: 1 - index, ArrowLeft: 1 - index, Home: 0, End: 1 }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                selectBatch(next);
                document.getElementById(`batch-tab-${next}`)?.focus();
              }}>{label}</button>
          ))}
        </div>

        <section id={`batch-panel-${batch}`} role="tabpanel" aria-labelledby={`batch-tab-${batch}`}>
        {/* Semesters & Specializations Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {semesterRows.map((sem) => (
            <button
              key={sem.id}
              onClick={() => setActiveTab(sem.id)}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                activeTab === sem.id
                  ? 'bg-[#4338a0] text-white shadow-lg scale-105'
                  : 'bg-white/60 text-gray-700 hover:bg-white hover:text-primary border border-gray-300'
              }`}
            >
              {sem.title}
            </button>
          ))}
          <button
            onClick={() => setActiveTab('electives')}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'electives'
                ? 'bg-[#4338a0] text-white shadow-lg scale-105'
                : 'bg-white/60 text-gray-700 hover:bg-white hover:text-primary border border-gray-300'
            }`}
          >
            Specializations <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white/90 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-xl overflow-hidden min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* SEMESTERS RENDER LOGIC */}
            {semesterRows.map((sem) => (
              activeTab === sem.id && (
                <motion.div
                  key={sem.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.15 }}
                  className="p-8"
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-6 border-b border-gray-200">
                    <div>
                      <h2 className="text-3xl font-extrabold text-primary mb-2">{sem.title}</h2>
                      {sem.note && <p className="text-sm text-gray-600 font-medium bg-red-50 inline-block px-3 py-1 rounded-md mt-2 border border-red-100">{sem.note}</p>}
                    </div>
                    <div className="mt-4 md:mt-0 flex flex-col items-end">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Total Semester Load</span>
                      <span className="text-3xl font-black text-gray-900">{sem.credits} <span className="text-lg font-bold text-gray-400">Credits</span></span>
                    </div>
                  </div>

                  {currentScheme && sem.id === "sem2" && <label className="mb-5 flex flex-wrap items-center gap-3 font-semibold">
                    Specialization
                    <select value={trackIndex} onChange={event => setTrackIndex(Number(event.target.value))} className="max-w-full rounded-lg border bg-white p-2">
                      {tracks.map((track, index) => <option key={track.title} value={index}>{track.title}</option>)}
                    </select>
                  </label>}
                  <div className="overflow-x-auto rounded-2xl border border-gray-200">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#4338a0]/5 text-primary">
                          <th className="p-4 font-bold border-b border-gray-200 w-24">Code</th>
                          <th className="p-4 font-bold border-b border-gray-200">Course Title</th>
                          <th className="p-4 font-bold border-b border-gray-200 w-32 text-center">{currentScheme ? "Hours/week (L:T:P:TW/SL)" : "Type"}</th>
                          <th className="p-4 font-bold border-b border-gray-200 w-24 text-center">Credits</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {sem.courses.map((course, idx) => (
                          <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                            <td className="p-4 text-gray-500 font-mono text-sm font-semibold">{course.code}</td>
                            <td className="p-4 text-gray-900 font-bold">{"page" in course ? <a href={`${syllabusPdf}#page=${course.page}`} target="_blank" rel="noreferrer" className="text-primary underline">{course.name}</a> : course.name}</td>
                            <td className="p-4 text-center">
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getTypeColor(course.type)}`}>
                                {course.type}
                              </span>
                            </td>
                            <td className="p-4 text-center font-extrabold text-gray-900">{course.credits}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )
            ))}

            {/* SPECIALIZATIONS & ELECTIVES RENDER LOGIC */}
            {activeTab === 'electives' && (
              <motion.div
                key="electives"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15 }}
                className="p-8"
              >
                <div className="mb-8 pb-6 border-b border-gray-200 flex flex-col items-center text-center">
                  <h2 className="text-3xl font-extrabold text-primary mb-3">{currentScheme ? "Specializations" : "Specializations & Electives"}</h2>
                  <p className="text-gray-600 font-medium max-w-2xl">
                    {currentScheme ? "Semester II offers three specialization tracks." : "In the 3rd Semester, students can opt for any three courses from one of the four prestigious specialization tracks listed below. The 4th Semester offers open professional electives."}
                  </p>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <BookOpen className="text-primary w-5 h-5" /> {currentScheme ? "2nd Semester Tracks" : "3rd Semester Tracks"}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {trackCards.map((spec, idx) => (
                    <div key={idx} className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                       <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                         <div className="p-3 bg-red-50 rounded-xl">
                            {spec.icon}
                         </div>
                         <h4 className="font-extrabold text-primary uppercase tracking-wide">{spec.title}</h4>
                       </div>
                       <ul className="space-y-3">
                         {spec.courses.map((course, cIdx) => (
                           <li key={cIdx} className="flex items-start gap-3 group">
                              <CheckCircle2 className="w-5 h-5 text-gray-300 group-hover:text-green-500 transition-colors shrink-0 mt-0.5" />
                              <div>
                                <span className="block text-xs font-mono text-gray-400 mb-0.5">{course.code}</span>
                                <span className="block text-sm font-bold text-gray-800 group-hover:text-primary transition-colors">{course.name}</span>
                              </div>
                           </li>
                         ))}
                       </ul>
                    </div>
                  ))}
                </div>

                {!currentScheme && <div className="bg-[#4338a0]/5 border-2 border-primary/10 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5" /> 4th Semester Professional Electives (MMC411X)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {professionalElectives.map((elec, idx) => (
                      <div key={idx} className="bg-white border border-gray-200 p-4 rounded-xl flex items-center gap-3 hover:shadow-md transition-shadow">
                        <div className="w-1.5 h-1.5 bg-[#4338a0] rounded-full shrink-0"/>
                        <div>
                          <div className="text-xs font-mono text-gray-500">{elec.code}</div>
                          <div className="text-sm font-bold text-gray-900">{elec.name}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>}

              </motion.div>
            )}

          </AnimatePresence>
        </div>
          {currentScheme && <div className="mt-5 flex flex-wrap justify-center gap-5">
            <a href={syllabusPdf} target="_blank" rel="noreferrer" className="font-semibold text-primary underline">Open syllabus PDF</a>
            <a href={syllabusPdf} download className="font-semibold text-primary underline">Download PDF</a>
          </div>}
        </section>
      </div>
    </div>
  )
}
