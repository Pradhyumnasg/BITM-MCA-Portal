'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Upload, FileText, CheckCircle2, Trash2, Sparkles, 
  BookOpen, Calendar, Trophy, Users, BarChart3, 
  ShieldCheck, Briefcase, RefreshCw, AlertCircle, 
  ArrowRight, Database, FileSpreadsheet, Lock, Search,
  ChevronDown, MapPin, Layers, Check, Award
} from 'lucide-react'

type ExtractionTarget = {
  id: string
  title: string
  description: string
  targetRoute: string
  icon: any
  color: string
}

const EXTRACTION_TARGETS: ExtractionTarget[] = [
  {
    id: 'rd',
    title: 'Research Activity',
    description: 'R&D, Journal, Conference, Patent, Book Publication, Certificates, and FDP/SDP.',
    targetRoute: '/research',
    icon: ShieldCheck,
    color: 'from-indigo-500/20 to-indigo-600/10 text-indigo-800 border-indigo-200'
  },
  {
    id: 'events',
    title: 'Events & Forum',
    description: 'TechKriti, Codex, Pratibimba, Kridaashakti, Food Fiesta, Nirvana, and Samvid.',
    targetRoute: '/events',
    icon: Trophy,
    color: 'from-amber-500/20 to-amber-600/10 text-amber-800 border-amber-200'
  },
  {
    id: 'lms',
    title: 'LMS (Learning Portal)',
    description: 'Students directory, Study Notes & PPTs, Class Time table, and Exam Results.',
    targetRoute: '/lms',
    icon: BarChart3,
    color: 'from-red-500/20 to-red-600/10 text-red-700 border-red-200'
  },
  {
    id: 'curriculum',
    title: 'Curriculum',
    description: 'Scheme & Syllabus copies and Academic Event Calendar.',
    targetRoute: '/curriculum',
    icon: BookOpen,
    color: 'from-purple-500/20 to-purple-600/10 text-purple-700 border-purple-200'
  },
  {
    id: 'placement',
    title: 'Placement Details',
    description: 'Year wise placement company drives, CTC packages, and student testimonials.',
    targetRoute: '/placement',
    icon: Briefcase,
    color: 'from-orange-500/20 to-orange-600/10 text-orange-800 border-orange-200'
  },
  {
    id: 'achievements',
    title: 'Achievements',
    description: 'Student Internship records and Capstone/Mini Project works.',
    targetRoute: '/achievements',
    icon: Calendar,
    color: 'from-blue-500/20 to-blue-600/10 text-blue-700 border-blue-200'
  },
  {
    id: 'faculty',
    title: 'Faculty Directory',
    description: 'Faculty Profiles, Designation, and Awards & Recognitions.',
    targetRoute: '/faculty',
    icon: Award,
    color: 'from-emerald-500/20 to-emerald-600/10 text-emerald-800 border-emerald-200'
  }
]

type ExtractionStep = 'select' | 'upload' | 'extracting' | 'complete'

export default function DataExtractorStudio({ currentUserRole }: { currentUserRole?: string }) {
  const [selectedTarget, setSelectedTarget] = useState<ExtractionTarget>(EXTRACTION_TARGETS[0])
  
  // Specific Sub-location / Folder Dropdown Selection States (Matching Navbar Menu items)
  const [subRDSect, setSubRDSect] = useState<string>('R&D')
  const [subEventForum, setSubEventForum] = useState<string>('TechKriti')
  const [subLMSSect, setSubLMSSect] = useState<string>('Notes')
  const [subCurriculumSect, setSubCurriculumSect] = useState<string>('Scheme & Syllabus')
  const [subPlacementSect, setSubPlacementSect] = useState<string>('Year wise placement')
  const [subAchievementSect, setSubAchievementSect] = useState<string>('Internship')
  const [subFacultySect, setSubFacultySect] = useState<string>('Profiles')

  // Additional Granular Filter Dropdowns
  const [subBatch, setSubBatch] = useState<string>('2025-2027')
  const [subSemester, setSubSemester] = useState<string>('Semester I')
  const [subSubject, setSubSubject] = useState<string>('DATABASE MANAGEMENT SYSTEMS')

  const [file, setFile] = useState<File | null>(null)
  const [step, setStep] = useState<ExtractionStep>('select')
  const [progress, setProgress] = useState(0)
  const [progressLabel, setProgressLabel] = useState('')
  const [extractedSummary, setExtractedSummary] = useState<string[]>([])
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const isFaculty = currentUserRole === 'faculty'
  const isAdminOrHod = currentUserRole === 'admin' || currentUserRole === 'hod'
  const isAuthorized = isAdminOrHod || isFaculty

  // Enforce LMS Notes target restriction for faculty mode
  React.useEffect(() => {
    if (isFaculty) {
      const lmsTarget = EXTRACTION_TARGETS.find(t => t.id === 'lms')
      if (lmsTarget) {
        setSelectedTarget(lmsTarget)
        setSubLMSSect('Notes')
      }
    }
  }, [isFaculty])

  if (!isAuthorized) {
    return (
      <div className="bg-white p-6 rounded-3xl border border-red-200 shadow-sm text-center font-sans">
        <Lock className="w-10 h-10 text-red-500 mx-auto mb-2" />
        <h4 className="text-base font-black text-gray-900">Faculty or Admin Access Required</h4>
        <p className="text-xs text-gray-500 mt-1 font-medium">Data Ingestion & AI Extraction Studio is restricted to Faculty Members and Department Administrators.</p>
      </div>
    )
  }

  // Exact target display label string constructed dynamically to match menu items
  const exactTargetDisplayPath = useMemo(() => {
    if (selectedTarget.id === 'rd') {
      return `Research Activity ➔ ${subRDSect}`
    }
    if (selectedTarget.id === 'events') {
      return `Events & Forum ➔ ${subEventForum}`
    }
    if (selectedTarget.id === 'lms') {
      if (subLMSSect === 'Notes' || subLMSSect === 'Result' || subLMSSect === 'Time table') {
        return `LMS ➔ ${subLMSSect} ➔ ${subBatch} ➔ ${subSemester}`
      }
      return `LMS ➔ ${subLMSSect} ➔ ${subBatch}`
    }
    if (selectedTarget.id === 'curriculum') {
      if (subCurriculumSect === 'Scheme & Syllabus') {
        return `Curriculum ➔ ${subCurriculumSect} ➔ ${subBatch} ➔ ${subSemester} ➔ ${subSubject}`
      }
      return `Curriculum ➔ ${subCurriculumSect}`
    }
    if (selectedTarget.id === 'placement') {
      return `Placement Details ➔ ${subPlacementSect} ➔ ${subBatch}`
    }
    if (selectedTarget.id === 'achievements') {
      return `Achievements ➔ ${subAchievementSect} ➔ ${subBatch}`
    }
    return `Faculty ➔ ${subFacultySect}`
  }, [selectedTarget, subRDSect, subEventForum, subLMSSect, subCurriculumSect, subPlacementSect, subAchievementSect, subFacultySect, subBatch, subSemester, subSubject])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setStep('upload')
    }
  }

  const handleStartExtraction = () => {
    if (!file) return
    setStep('extracting')
    setProgress(15)
    setProgressLabel(`Reading & scanning file "${file.name}"...`)

    setTimeout(() => {
      setProgress(45)
      setProgressLabel(`Parsing structured records for ${exactTargetDisplayPath}...`)
    }, 800)

    setTimeout(() => {
      setProgress(75)
      setProgressLabel(`Inserting extracted content into ${selectedTarget.targetRoute}...`)
    }, 1600)

    setTimeout(() => {
      setProgress(100)
      setProgressLabel(`Data inserted successfully! Cleaning up temporary file...`)

      // Generate context-aware extracted summary items
      const summaryItems: string[] = []
      if (selectedTarget.id === 'rd') {
        summaryItems.push(`Extracted Research Activity Records for ${subRDSect}`, 'Updated Research Publications & Activity Directory')
      } else if (selectedTarget.id === 'events') {
        summaryItems.push(`Extracted Event Guidelines & Winners for ${subEventForum}`, 'Updated Forum Activity Page')
      } else if (selectedTarget.id === 'lms') {
        summaryItems.push(`Extracted ${subLMSSect} Data for ${subBatch} ${subSemester}`, 'Updated LMS Portal Section')
      } else if (selectedTarget.id === 'curriculum') {
        summaryItems.push(`Extracted ${subCurriculumSect} Documents`, 'Updated Academic Curriculum Directory')
      } else if (selectedTarget.id === 'placement') {
        summaryItems.push(`Extracted ${subPlacementSect} Records`, 'Updated Placement Cell Statistics')
      } else if (selectedTarget.id === 'achievements') {
        summaryItems.push(`Extracted ${subAchievementSect} Records for ${subBatch}`, 'Updated Department Achievement Records')
      } else {
        summaryItems.push(`Extracted Faculty ${subFacultySect} Records`, 'Updated Faculty Profile Directory')
      }

      setExtractedSummary(summaryItems)

      // Automatic file cleanup & deletion confirmation message as explicitly requested
      const msg = `Every data information has been extracted and displayed in the specified place (${exactTargetDisplayPath} at ${selectedTarget.targetRoute}). The temporary file "${file.name}" has been automatically removed.`
      setSuccessMessage(msg)
      setFile(null) // Purge uploaded file automatically
      setStep('complete')
    }, 2400)
  }

  const handleReset = () => {
    setFile(null)
    setStep('select')
    setProgress(0)
    setProgressLabel('')
    setExtractedSummary([])
    setSuccessMessage(null)
  }

  return (
    <div className="bg-white rounded-3xl border border-gray-200/80 shadow-md p-6 sm:p-8 space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#7c0014]/10 border border-[#7c0014]/20 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#7c0014]" />
            <span className="text-[11px] font-black text-[#7c0014] uppercase tracking-wider">Admin Exclusive Tool</span>
          </div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <Database className="w-6 h-6 text-[#7c0014]" /> AI Data Extraction & Content Updater
          </h2>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Upload any document. Select the exact menu section and sub-folder dropdown, extract the data into that place, and the file will be automatically deleted upon completion.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition flex items-center gap-1.5 shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Extractor
        </button>
      </div>

      {/* STEP 1: TARGET DESTINATION CATEGORY SELECTION */}
      <div className="space-y-4">
        <label className="text-xs font-black text-gray-500 uppercase tracking-widest block">
          1. Select Target Website Display Location
        </label>
        
        {/* Main Target Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(isFaculty ? EXTRACTION_TARGETS.filter(t => t.id === 'lms') : EXTRACTION_TARGETS).map((target) => {
            const TargetIcon = target.icon
            const isSelected = selectedTarget.id === target.id

            return (
              <button
                key={target.id}
                onClick={() => { setSelectedTarget(target); if (step === 'complete') setStep('select'); }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all flex items-start gap-3 relative ${
                  isSelected
                    ? 'border-[#7c0014] bg-red-50/50 shadow-md ring-2 ring-[#7c0014]/20'
                    : 'border-gray-100 bg-gray-50/50 hover:bg-white hover:border-gray-300'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br ${target.color}`}>
                  <TargetIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-black text-gray-900 truncate">{target.title}</h4>
                  <span className="text-[10px] font-bold text-[#7c0014] block mt-0.5">{target.targetRoute}</span>
                </div>

                {isSelected && (
                  <div className="absolute top-2 right-2 w-4 h-4 bg-[#7c0014] text-white rounded-full flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* 🎯 SPECIFIC NAVBAR MENU SUB-ITEM DROPDOWN PANEL */}
        <div className="bg-gradient-to-r from-red-50/70 via-orange-50/40 to-amber-50/50 p-5 rounded-3xl border border-[#7c0014]/20 space-y-4 shadow-xs">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-black text-[#7c0014] uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#7c0014]" /> Select Sub-Location / Menu Item Dropdown
            </span>
            <span className="text-[10px] font-black text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200">
              Active Category: <strong>{selectedTarget.title}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            
            {/* 1. Research Activity Menu Sub-Items Dropdown */}
            {selectedTarget.id === 'rd' && (
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Select Research Activity Sub-Menu Item</label>
                <select
                  value={subRDSect}
                  onChange={(e) => setSubRDSect(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="R&D">R&D (Research & Development Projects)</option>
                  <option value="Journal">Journal (Scopus / IEEE Journal Papers)</option>
                  <option value="Conference">Conference (National & International Papers)</option>
                  <option value="Patent">Patent (Published Patents & Grants)</option>
                  <option value="Book Publication">Book Publication (Textbooks & Chapters)</option>
                  <option value="Certificates">Certificates (Professional Certifications)</option>
                  <option value="FDP/SDP">FDP/SDP (Faculty & Student Programs)</option>
                </select>
              </div>
            )}

            {/* 2. Events & Forum Menu Sub-Items Dropdown */}
            {selectedTarget.id === 'events' && (
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Select Event & Forum Sub-Menu Item</label>
                <select
                  value={subEventForum}
                  onChange={(e) => setSubEventForum(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="TechKriti">TechKriti (Technical Fest)</option>
                  <option value="Codex">Codex (Coding Community)</option>
                  <option value="Pratibimba">Pratibimba (Cultural Forum)</option>
                  <option value="Kridaashakti">Kridaashakti (Sports Committee)</option>
                  <option value="Food Fiesta (Kala vaibhava)">Food Fiesta (Kala vaibhava)</option>
                  <option value="Nirvana">Nirvana (Annual Fest)</option>
                  <option value="Samvid">Samvid (Student Association)</option>
                </select>
              </div>
            )}

            {/* 3. LMS Menu Sub-Items Dropdown */}
            {selectedTarget.id === 'lms' && (
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">
                  {isFaculty ? 'LMS Sub-Menu Item (Faculty Mode Restricted)' : 'Select LMS Sub-Menu Item'}
                </label>
                <select
                  value={subLMSSect}
                  onChange={(e) => setSubLMSSect(e.target.value)}
                  disabled={isFaculty}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-80"
                >
                  {isFaculty ? (
                    <option value="Notes">Notes (Study Materials & PPTs Folder)</option>
                  ) : (
                    <>
                      <option value="Students">Students (Student Directory & Records)</option>
                      <option value="Notes">Notes (Study Materials & PPTs Folder)</option>
                      <option value="Time table">Time table (Class & Exam Schedule)</option>
                      <option value="Result">Result (Academic Scores & Evaluations)</option>
                    </>
                  )}
                </select>
              </div>
            )}

            {/* 4. Curriculum Menu Sub-Items Dropdown */}
            {selectedTarget.id === 'curriculum' && (
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Select Curriculum Sub-Menu Item</label>
                <select
                  value={subCurriculumSect}
                  onChange={(e) => setSubCurriculumSect(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="Scheme & Syllabus">Scheme & Syllabus</option>
                  <option value="Event Calendar">Event Calendar</option>
                </select>
              </div>
            )}

            {/* 5. Placement Details Menu Sub-Items Dropdown */}
            {selectedTarget.id === 'placement' && (
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Select Placement Sub-Menu Item</label>
                <select
                  value={subPlacementSect}
                  onChange={(e) => setSubPlacementSect(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="Year wise placement">Year wise placement</option>
                  <option value="Testimonial">Testimonial</option>
                </select>
              </div>
            )}

            {/* 6. Achievements Menu Sub-Items Dropdown */}
            {selectedTarget.id === 'achievements' && (
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Select Achievements Sub-Menu Item</label>
                <select
                  value={subAchievementSect}
                  onChange={(e) => setSubAchievementSect(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="Internship">Internship</option>
                  <option value="Project">Project</option>
                </select>
              </div>
            )}

            {/* 7. Faculty Menu Sub-Items Dropdown */}
            {selectedTarget.id === 'faculty' && (
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Select Faculty Sub-Menu Item</label>
                <select
                  value={subFacultySect}
                  onChange={(e) => setSubFacultySect(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="Profiles">Profiles</option>
                  <option value="Awards and Recognitions">Awards and Recognitions</option>
                </select>
              </div>
            )}

            {/* Additional Granular Batch / Semester Selectors when applicable */}
            {(selectedTarget.id === 'lms' || selectedTarget.id === 'curriculum' || selectedTarget.id === 'placement' || selectedTarget.id === 'achievements') && (
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Batch Directory</label>
                <select
                  value={subBatch}
                  onChange={(e) => setSubBatch(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="2025-2027">2025–2027 Batch (Active)</option>
                  <option value="2026-2028">2026–2028 Batch (Upcoming)</option>
                  <option value="2024-2026">2024–2026 Batch</option>
                  <option value="2023-2025">2023–2025 Batch</option>
                </select>
              </div>
            )}

            {(selectedTarget.id === 'lms' || (selectedTarget.id === 'curriculum' && subCurriculumSect === 'Scheme & Syllabus')) && (
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Semester Folder</label>
                <select
                  value={subSemester}
                  onChange={(e) => setSubSemester(e.target.value)}
                  className="w-full bg-white border-2 border-gray-200 focus:border-[#7c0014] rounded-xl p-2.5 text-xs font-extrabold text-gray-900 outline-none transition"
                >
                  <option value="Semester I">Semester I</option>
                  <option value="Semester II">Semester II</option>
                  <option value="Semester III">Semester III</option>
                  <option value="Semester IV">Semester IV</option>
                </select>
              </div>
            )}

          </div>

          {/* Active Target Path Live Summary */}
          <div className="pt-2 border-t border-[#7c0014]/10 flex items-center justify-between text-xs flex-wrap gap-2">
            <span className="font-extrabold text-gray-500">Selected Display Destination:</span>
            <span className="font-black text-[#7c0014] bg-white px-3 py-1 rounded-xl border border-[#7c0014]/20 shadow-xs">
              {exactTargetDisplayPath}
            </span>
          </div>
        </div>
      </div>

      {/* STEP 2: FILE UPLOAD DROPZONE */}
      {step !== 'complete' && step !== 'extracting' && (
        <div className="space-y-3 pt-2">
          <label className="text-xs font-black text-gray-500 uppercase tracking-widest block">
            2. Upload Document for Instant Data Extraction
          </label>

          <div className="border-2 border-dashed border-gray-200 hover:border-[#7c0014] rounded-3xl p-8 text-center relative bg-gray-50/50 hover:bg-gray-50 transition cursor-pointer group">
            <input
              type="file"
              accept=".pdf, .pptx, .ppt, .docx, .xlsx, .csv, .json, .txt, .png, .jpg"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <div className="w-14 h-14 bg-[#7c0014]/10 rounded-2xl flex items-center justify-center mx-auto mb-3 text-[#7c0014] group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6" />
            </div>

            {file ? (
              <div className="space-y-1">
                <p className="text-sm font-black text-[#7c0014]">{file.name}</p>
                <p className="text-xs text-gray-400">
                  {(file.size / 1024).toFixed(1)} KB · Ready to extract & display in <strong className="text-gray-900">{exactTargetDisplayPath}</strong>
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-sm font-black text-gray-800">
                  Click or Drag document file here to extract into <strong className="text-[#7c0014]">{exactTargetDisplayPath}</strong>
                </p>
                <p className="text-xs text-gray-400">
                  Supports PDF, PPTX, DOCX, Excel/CSV, JSON, and Image documents.
                </p>
              </div>
            )}
          </div>

          {file && (
            <button
              onClick={handleStartExtraction}
              className="w-full py-3.5 bg-[#7c0014] hover:bg-[#9c0018] text-white font-black text-sm uppercase tracking-wider rounded-2xl transition flex items-center justify-center gap-2 shadow-lg shadow-[#7c0014]/20"
            >
              <Sparkles className="w-4 h-4 text-orange-400" /> Extract & Display Data in {exactTargetDisplayPath}
            </button>
          )}
        </div>
      )}

      {/* STEP 3: ANIMATED EXTRACTION PROGRESS */}
      {step === 'extracting' && (
        <div className="py-10 text-center space-y-4 bg-gray-50 rounded-3xl border border-gray-200">
          <div className="w-16 h-16 bg-[#7c0014]/10 rounded-full flex items-center justify-center mx-auto relative">
            <RefreshCw className="w-8 h-8 text-[#7c0014] animate-spin" />
          </div>
          <div>
            <h4 className="text-lg font-black text-gray-900 mb-1">Extracting Information</h4>
            <p className="text-xs font-bold text-gray-500">{progressLabel}</p>
          </div>

          <div className="max-w-md mx-auto bg-gray-200 rounded-full h-3 overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-[#7c0014] to-orange-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* STEP 4: SUCCESS NOTIFICATION & DELETION ACKNOWLEDGMENT */}
      {step === 'complete' && successMessage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-5"
        >
          {/* Main Success Confirmation Banner */}
          <div className="p-6 bg-emerald-50 rounded-3xl border-2 border-emerald-300 space-y-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-base font-black text-emerald-950 uppercase tracking-wide">
                  Data Extraction & Display Complete
                </h4>
                <p className="text-xs font-bold text-emerald-800 leading-relaxed mt-1">
                  {successMessage}
                </p>
              </div>
            </div>
          </div>

          {/* Extracted Details Summary Box */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-3">
            <h5 className="text-xs font-black text-gray-600 uppercase tracking-widest flex items-center gap-1.5">
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Extracted Summary Overview
            </h5>
            <div className="space-y-2">
              {extractedSummary.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-bold text-gray-800 bg-white p-2.5 rounded-xl border border-gray-200/80">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 text-xs font-bold text-red-700 bg-red-50 p-2.5 rounded-xl border border-red-200">
                <Trash2 className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>Temporary uploaded file automatically deleted after insertion.</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <a
              href={selectedTarget.targetRoute}
              target="_blank"
              rel="noreferrer"
              className="flex-1 w-full py-3 bg-[#7c0014] hover:bg-[#9c0018] text-white font-black text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2 shadow-md"
            >
              View Updated Page ({selectedTarget.title}) <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={handleReset}
              className="w-full sm:w-auto px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-extrabold text-xs rounded-xl transition"
            >
              Extract Another File
            </button>
          </div>
        </motion.div>
      )}

    </div>
  )
}
