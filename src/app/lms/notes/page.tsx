'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { 
  FileText, Upload, Trash2, Download, Eye, BookOpen, 
  User as UserIcon, Plus, Search, X, Loader2, 
  CheckCircle2, AlertCircle, Calendar, GraduationCap,
  Folder, FolderOpen, ChevronRight, ArrowLeft, Layers,
  Lock, Sparkles, Filter, Home
} from 'lucide-react'
import DataExtractorStudio from '@/components/admin/DataExtractorStudio'

// --- Batch Curriculum Directory Structure ---
const BATCH_CURRICULUM: Record<string, Record<number, string[]>> = {
  '2025-2027': {
    1: [
      'PROBLEM SOLVING USING C',
      'DISCRETE MATHEMATICS, GRAPH THEORY, PROBABILITY AND STATISTICS',
      'DATABASE MANAGEMENT SYSTEMS',
      'OPERATING SYSTEM',
      'WEB TECHNOLOGIES',
      'DBMS AND WEB TECHNOLOGIES LABORATORY',
      'RESEARCH METHODOLOGY AND IPR'
    ],
    2: [
      'DATA ANALYTICS USING PYTHON',
      'DATA STRUCTURE AND ALGORITHMS',
      'DATA STRUCTURE AND ALGORITHMS LABORATORY',
      'OBJECT ORIENTED PROGRAMMING USING JAVA',
      'OBJECT ORIENTED PROGRAMMING USING JAVA LABORATORY',
      'SOFTWARE ENGINEERING',
      'WEB APPLICATION DEVELOPMENT'
    ],
    3: [
      'MACHINE LEARNING',
      'DEEP LEARNING',
      'COMPUTER VISION',
      'DATA MINING AND WAREHOUSING',
      'STATISTICAL ANALYSIS USING R',
      'SOCIAL MEDIA ANALYTICS',
      'PROJECT WORK'
    ],
    4: [
      'AGENTIC AI',
      'DATA ENGINEERING',
      'TECHNICAL SEMINAR',
      'INTERNSHIP',
      'PROJECT WORK PHASE-2'
    ]
  },
  '2026-2028': {
    1: [
      'PROBLEM SOLVING USING C',
      'DISCRETE MATHEMATICS, GRAPH THEORY, PROBABILITY AND STATISTICS',
      'DATABASE MANAGEMENT SYSTEMS',
      'OPERATING SYSTEM',
      'WEB TECHNOLOGIES',
      'DBMS AND WEB TECHNOLOGIES LABORATORY',
      'RESEARCH METHODOLOGY AND IPR'
    ],
    2: [
      'DATA ANALYTICS USING PYTHON',
      'DATA STRUCTURE AND ALGORITHMS',
      'DATA STRUCTURE AND ALGORITHMS LABORATORY',
      'OBJECT ORIENTED PROGRAMMING USING JAVA',
      'OBJECT ORIENTED PROGRAMMING USING JAVA LABORATORY',
      'SOFTWARE ENGINEERING',
      'WEB APPLICATION DEVELOPMENT'
    ],
    3: [
      'MACHINE LEARNING',
      'DEEP LEARNING',
      'COMPUTER VISION',
      'DATA MINING AND WAREHOUSING',
      'STATISTICAL ANALYSIS USING R',
      'SOCIAL MEDIA ANALYTICS',
      'PROJECT WORK'
    ],
    4: [
      'AGENTIC AI',
      'DATA ENGINEERING',
      'TECHNICAL SEMINAR',
      'INTERNSHIP',
      'PROJECT WORK PHASE-2'
    ]
  }
}

type LMSMaterial = {
  id: string
  subject_name: string
  uploaded_by: string
  semester: number
  batch?: string
  material_type: 'Notes' | 'Assignment' | 'Syllabus'
  file_url: string
  upload_date: string
  faculty?: {
    users?: {
      name: string
    }
  }
}

export default function NotesPage() {
  const [materials, setMaterials] = useState<LMSMaterial[]>([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showAiStudio, setShowAiStudio] = useState(false)
  const [previewFile, setPreviewFile] = useState<{ url: string; title: string } | null>(null)

  // Folder Navigation State
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null)
  const [selectedSem, setSelectedSem] = useState<number | null>(null)
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)

  // Filters state
  const [selectedType, setSelectedType] = useState<'All' | 'Notes' | 'Assignment' | 'Syllabus'>('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Upload Form state
  const [uploadForm, setUploadForm] = useState({
    batch: '2025-2027',
    semester: 1,
    subjectName: '',
    materialType: 'Notes' as 'Notes' | 'Assignment' | 'Syllabus',
    file: null as File | null
  })
  const [uploading, setUploading] = useState(false)
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null)

  const supabase = createClient()

  const [isMounted, setIsMounted] = useState(false)
  const [userBatch, setUserBatch] = useState<string | null>(null)

  useEffect(() => {
    setIsMounted(true)
    // Get current session & role
    const getSession = async () => {
      const savedRole = typeof window !== 'undefined' ? localStorage.getItem('bitm_user_role') : null
      const savedBatch = typeof window !== 'undefined' ? localStorage.getItem('bitm_user_batch') : null
      if (savedRole) {
        setUserRole(savedRole)
      }
      if (savedBatch) {
        setUserBatch(savedBatch)
      }
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        setCurrentUser(session.user)
        if (!savedRole) {
          const { data } = await supabase
            .from('users')
            .select('role')
            .eq('id', session.user.id)
            .single()
          setUserRole(data?.role ?? 'student')
        }
      }
    }

    getSession()
    fetchMaterials()
  }, [])

  const fetchMaterials = async () => {
    setLoading(true)
    try {
      // 1. Fetch raw lms_content without requiring DB foreign-key relationship setup
      const { data, error } = await supabase
        .from('lms_content')
        .select('*')
        .order('upload_date', { ascending: false })

      if (error) {
        console.warn('LMS content fetch notice:', error.message)
        setMaterials([])
      } else if (data) {
        setMaterials(data as any[])
      } else {
        setMaterials([])
      }
    } catch (err: any) {
      console.warn('LMS Notes fetch warning:', err?.message || err)
      setMaterials([])
    } finally {
      setLoading(false)
    }
  }

  const isEligibleToUpload = userRole === 'admin' || userRole === 'faculty' || userRole === 'hod'

  const ALLOWED_EXTENSIONS = ['pdf', 'pptx', 'ppt']

  const validateAndSetFile = (file: File | null) => {
    if (!file) {
      setUploadForm(prev => ({ ...prev, file: null }))
      return
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || ''
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFeedback({
        text: 'Only PowerPoint (.pptx, .ppt) and PDF (.pdf) documents can be uploaded. Images, audio/video, or other files are blocked.',
        type: 'error'
      })
      setUploadForm(prev => ({ ...prev, file: null }))
      return
    }

    setFeedback(null)
    setUploadForm(prev => ({ ...prev, file }))
  }

  // Open upload modal with pre-selected folder context
  const handleOpenUploadModal = (subjectOverride?: string) => {
    setFeedback(null)
    setUploadForm({
      batch: selectedBatch || '2025-2027',
      semester: selectedSem || 1,
      subjectName: subjectOverride || selectedSubject || '',
      materialType: 'Notes',
      file: null
    })
    setShowUploadModal(true)
  }

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!uploadForm.file || !currentUser || !isEligibleToUpload) return

    const file = uploadForm.file
    const fileExt = file.name.split('.').pop()?.toLowerCase() || ''
    if (!ALLOWED_EXTENSIONS.includes(fileExt)) {
      setFeedback({
        text: 'Invalid file format! Only PowerPoint (.pptx, .ppt) and PDF (.pdf) files are allowed.',
        type: 'error'
      })
      return
    }

    setUploading(true)
    setFeedback(null)

    try {
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
      const filePath = `notes/${fileName}`

      // 1. Upload to storage bucket 'lms-materials'
      const { error: uploadError } = await supabase.storage
        .from('lms-materials')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      // 2. Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('lms-materials')
        .getPublicUrl(filePath)

      // 3. Insert record into database (with schema fallback if batch column is absent in DB)
      const insertPayload: any = {
        subject_name: uploadForm.subjectName.toUpperCase().trim(),
        semester: Number(uploadForm.semester),
        material_type: uploadForm.materialType,
        file_url: publicUrl,
        uploaded_by: currentUser.id,
        batch: uploadForm.batch
      }

      let { error: dbError } = await supabase
        .from('lms_content')
        .insert(insertPayload)

      if (dbError && (dbError.message?.includes('batch') || dbError.code === '42703')) {
        delete insertPayload.batch
        const { error: fallbackError } = await supabase
          .from('lms_content')
          .insert(insertPayload)
        dbError = fallbackError
      }

      if (dbError) throw dbError

      setFeedback({ text: 'Study material uploaded successfully!', type: 'success' })
      setUploadForm(prev => ({ ...prev, file: null }))
      
      setTimeout(() => {
        setShowUploadModal(false)
        setFeedback(null)
        fetchMaterials()
      }, 1200)

    } catch (err: any) {
      console.warn('Upload warning:', err)
      setFeedback({ text: 'Upload failed: ' + (err.message || 'Error communicating with database'), type: 'error' })
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (materialId: string, fileUrl: string) => {
    if (!isEligibleToUpload) return
    if (!confirm('Are you sure you want to delete this study material?')) return

    try {
      const { error: dbError } = await supabase
        .from('lms_content')
        .delete()
        .eq('id', materialId)

      if (dbError) throw dbError

      const pathParts = fileUrl.split('/lms-materials/')
      if (pathParts.length > 1) {
        const storagePath = pathParts[1]
        await supabase.storage
          .from('lms-materials')
          .remove([storagePath])
      }

      setMaterials(prev => prev.filter(m => m.id !== materialId))
    } catch (err: any) {
      console.warn('Delete warning:', err)
      alert('Failed to delete: ' + (err.message || 'Error deleting file'))
    }
  }

  // Count files per folder level
  const fileCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    materials.forEach(m => {
      const b = m.batch || '2025-2027'
      const keyBatch = `batch:${b}`
      const keySem = `sem:${b}:${m.semester}`
      const keySub = `sub:${b}:${m.semester}:${m.subject_name.toUpperCase().trim()}`
      
      counts[keyBatch] = (counts[keyBatch] || 0) + 1
      counts[keySem] = (counts[keySem] || 0) + 1
      counts[keySub] = (counts[keySub] || 0) + 1
    })
    return counts
  }, [materials])

  // Filtered materials inside current folder or global search
  const visibleMaterials = useMemo(() => {
    return materials.filter(m => {
      const matchesType = selectedType === 'All' || m.material_type === selectedType
      
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase()
        return matchesType && (
          m.subject_name.toLowerCase().includes(q) ||
          (m.batch && m.batch.includes(q))
        )
      }

      if (selectedBatch && (m.batch && m.batch !== selectedBatch)) return false
      if (selectedSem && m.semester !== selectedSem) return false
      if (selectedSubject) {
        const subNorm = m.subject_name.toUpperCase().trim()
        const selNorm = selectedSubject.toUpperCase().trim()
        if (!subNorm.includes(selNorm) && !selNorm.includes(subNorm)) return false
      }

      return matchesType
    })
  }, [materials, selectedBatch, selectedSem, selectedSubject, selectedType, searchQuery])

  // Determine available subjects for current batch & sem selection
  const currentAvailableSubjects = useMemo(() => {
    if (!selectedBatch || !selectedSem) return []
    const bSubjects = BATCH_CURRICULUM[selectedBatch]?.[selectedSem] || []
    
    // Also include any subjects uploaded to DB for this batch & sem not in curriculum list
    const dbSubjects = materials
      .filter(m => (m.batch === selectedBatch || !m.batch) && m.semester === selectedSem)
      .map(m => m.subject_name.toUpperCase().trim())
    
    const combined = Array.from(new Set([...bSubjects, ...dbSubjects]))
    return combined.sort()
  }, [selectedBatch, selectedSem, materials])

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      
      {/* Inline PDF Viewer Modal */}
      <AnimatePresence>
        {previewFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setPreviewFile(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-900 w-full max-w-5xl h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-white/10"
            >
              {/* Modal Header */}
              <div className="p-4 bg-neutral-900 border-b border-white/10 flex justify-between items-center px-6">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-orange-400" />
                  <span className="text-white font-bold text-sm truncate max-w-md">{previewFile.title}</span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={previewFile.url}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-xs font-bold text-orange-400 bg-orange-500/10 hover:bg-orange-500/20 px-3 py-1.5 rounded-lg border border-orange-500/30 transition"
                  >
                    <Download className="h-3.5 w-3.5" /> Download Document
                  </a>
                  <button
                    onClick={() => setPreviewFile(null)}
                    className="p-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white rounded-full transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              {/* Modal Body (Iframe) */}
              <div className="flex-1 bg-neutral-950 relative">
                {(() => {
                  const isPpt = previewFile.url.toLowerCase().endsWith('.pptx') || previewFile.url.toLowerCase().endsWith('.ppt')
                  const src = isPpt
                    ? `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(previewFile.url)}`
                    : `${previewFile.url}#toolbar=0`

                  return (
                    <iframe
                      src={src}
                      className="w-full h-full border-none"
                      title={previewFile.title}
                    />
                  )
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Modal (FACULTY / ADMIN ONLY) */}
      <AnimatePresence>
        {showUploadModal && isEligibleToUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
            >
              {/* Modal Header */}
              <div className="p-6 bg-[#7c0014] text-white flex justify-between items-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative z-10">
                  <h2 className="text-xl font-black uppercase tracking-wider flex items-center gap-2">
                    <Upload className="h-5 w-5 text-orange-400" />
                    Upload Study Material
                  </h2>
                  <p className="text-white/70 text-xs mt-1">Upload syllabus copies, assignments, or study notes for students.</p>
                </div>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2 rounded-full transition relative z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
                {feedback && (
                  <div className={`px-4 py-3 rounded-xl border flex items-center gap-2 text-sm ${
                    feedback.type === 'success'
                      ? 'bg-green-50 border-green-200 text-green-700'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}>
                    {feedback.type === 'success' ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
                    <span>{feedback.text}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {/* Batch Selection */}
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Batch Cycle</label>
                    <select
                      value={uploadForm.batch}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, batch: e.target.value }))}
                      className="w-full border-2 border-gray-200 focus:border-orange-400 rounded-xl p-3 text-sm text-gray-900 outline-none bg-white transition"
                    >
                      <option value="2025-2027">2025–2027 Batch (Active)</option>
                      <option value="2026-2028">2026–2028 Batch (Upcoming)</option>
                    </select>
                  </div>

                  {/* Semester Selection */}
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Semester</label>
                    <select
                      value={uploadForm.semester}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, semester: Number(e.target.value) }))}
                      className="w-full border-2 border-gray-200 focus:border-orange-400 rounded-xl p-3 text-sm text-gray-900 outline-none bg-white transition"
                    >
                      <option value={1}>Semester I</option>
                      <option value={2}>Semester II</option>
                      <option value={3}>Semester III</option>
                      <option value={4}>Semester IV</option>
                    </select>
                  </div>
                </div>

                {/* Subject Name */}
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Subject Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DATABASE MANAGEMENT SYSTEMS"
                    value={uploadForm.subjectName}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, subjectName: e.target.value }))}
                    className="w-full border-2 border-gray-200 focus:border-orange-400 rounded-xl p-3 text-sm text-gray-900 outline-none transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Material Type</label>
                  <select
                    value={uploadForm.materialType}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, materialType: e.target.value as any }))}
                    className="w-full border-2 border-gray-200 focus:border-orange-400 rounded-xl p-3 text-sm text-gray-900 outline-none bg-white transition"
                  >
                    <option value="Notes">Notes</option>
                    <option value="Assignment">Assignment</option>
                    <option value="Syllabus">Syllabus</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Upload Document (PDF or PPTX Only)</label>
                  <div className="border-2 border-dashed border-gray-200 hover:border-orange-400 rounded-xl p-6 text-center cursor-pointer relative bg-gray-50/50 hover:bg-gray-50 transition">
                    <input
                      type="file"
                      required
                      accept=".pdf, .pptx, .ppt, application/pdf, application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.presentation"
                      onChange={(e) => validateAndSetFile(e.target.files?.[0] || null)}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <FileText className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-gray-700">
                      {uploadForm.file ? uploadForm.file.name : 'Click or Drag PDF (.pdf) or PowerPoint (.pptx, .ppt) here'}
                    </p>
                    <p className="text-[10px] font-semibold text-gray-400 mt-1">PDF & PPTX formats only. Images, zip & other files are strictly blocked.</p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={uploading || !uploadForm.file}
                  className="w-full py-3 bg-[#7c0014] hover:bg-[#9c0018] text-white font-bold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-[#7c0014]/20 mt-2"
                >
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  {uploading ? 'Uploading Materials...' : 'Upload File'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header */}
      <section className="bg-[#7c0014] pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
          >
            <BookOpen className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Study Materials & Notes Directory</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
          >
            LMS <span className="text-orange-400">Notes & Materials</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-sm md:text-base font-medium"
          >
            Browse batch folders, semester directories, and subject notes.
            {isEligibleToUpload ? ' Faculty members can upload notes directly into subject folders.' : ' Students can view and download study materials.'}
          </motion.p>

          {/* Student Access Banner */}
          {!isEligibleToUpload && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold rounded-2xl backdrop-blur-md"
            >
              <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Student Read-Only Mode — You can view and download notes. Faculty members manage uploads.</span>
            </motion.div>
          )}
        </div>
      </section>

      {/* Main Folder Explorer Section */}
      <section className="container mx-auto px-4 max-w-6xl -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-5 md:p-8 space-y-6">
          
          {/* Top Bar: Search, Breadcrumbs & Action Button */}
          <div className="flex flex-col gap-4 border-b border-gray-100 pb-5">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              
              {/* Search Box */}
              <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search materials across all folders (e.g. Python, Operating System)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50/60 border-2 border-gray-100 text-gray-900 text-sm rounded-2xl block pl-12 p-3 transition-all outline-none focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-400/10 shadow-xs"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Material Type Tabs */}
              <div className="flex bg-gray-100/70 p-1.5 rounded-2xl border border-gray-200/60 shrink-0 gap-1">
                {(['All', 'Notes', 'Assignment', 'Syllabus'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1.5 font-extrabold text-xs rounded-xl transition-all ${
                      selectedType === type
                        ? 'bg-white text-[#7c0014] shadow-xs'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Upload Button (Faculty/Admin Only) */}
              {isEligibleToUpload && (
                <button
                  onClick={() => handleOpenUploadModal()}
                  className="bg-[#7c0014] hover:bg-[#9c0018] text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-2xl transition flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-[#7c0014]/20"
                >
                  <Plus className="w-4 h-4" /> Upload Material
                </button>
              )}
            </div>

            {/* Breadcrumb Navigation Bar */}
            {!searchQuery && (
              <div className="flex items-center justify-between gap-3 pt-2">
                <nav className="flex items-center flex-wrap gap-2 text-xs font-extrabold text-gray-600">
                  <button
                    onClick={() => { setSelectedBatch(null); setSelectedSem(null); setSelectedSubject(null); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl transition"
                  >
                    <Home className="w-3.5 h-3.5 text-[#7c0014]" /> Root Batches
                  </button>

                  {selectedBatch && (
                    <>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <button
                        onClick={() => { setSelectedSem(null); setSelectedSubject(null); }}
                        className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 ${
                          !selectedSem
                            ? 'bg-[#7c0014] text-white font-black'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                        }`}
                      >
                        <Folder className="w-3.5 h-3.5 text-amber-400" /> {selectedBatch} Batch
                      </button>
                    </>
                  )}

                  {selectedSem && (
                    <>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <button
                        onClick={() => { setSelectedSubject(null); }}
                        className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 ${
                          !selectedSubject
                            ? 'bg-[#7c0014] text-white font-black'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                        }`}
                      >
                        <Folder className="w-3.5 h-3.5 text-orange-400" /> Semester {selectedSem}
                      </button>
                    </>
                  )}

                  {selectedSubject && (
                    <>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="px-3 py-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200 font-black rounded-xl max-w-xs truncate">
                        {selectedSubject}
                      </span>
                    </>
                  )}
                </nav>

                {/* Parent Navigation Button */}
                {(selectedBatch || selectedSem || selectedSubject) && (
                  <button
                    onClick={() => {
                      if (selectedSubject) setSelectedSubject(null)
                      else if (selectedSem) setSelectedSem(null)
                      else if (selectedBatch) setSelectedBatch(null)
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back Up
                  </button>
                )}
              </div>
            )}
          </div>

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* LEVEL 0: ROOT BATCH FOLDERS VIEW */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {!searchQuery && !selectedBatch && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#7c0014]" /> Select Batch Directory
                </h3>
                <span className="text-xs font-bold text-gray-400">
                  {isMounted && userRole === 'student' ? '1 Batch Folder' : '2 Batch Folders'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {(isMounted && userRole === 'student' 
                  ? [userBatch || '2025-2027'] 
                  : (['2025-2027', '2026-2028'] as const)
                ).map((batch) => {
                  const totalBatchFiles = fileCounts[`batch:${batch}`] || 0
                  return (
                    <motion.div
                      key={batch}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedBatch(batch)}
                      className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-white p-6 rounded-3xl border-2 border-amber-200/80 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 bg-amber-500/20 border border-amber-300 rounded-2xl flex items-center justify-center text-amber-700 group-hover:scale-110 transition-transform">
                          <Folder className="w-7 h-7 fill-amber-400 stroke-amber-700" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full">
                          4 Semesters
                        </span>
                      </div>

                      <div>
                        <h4 className="text-xl font-black text-gray-900 group-hover:text-[#7c0014] transition-colors mb-1">
                          {batch} Batch
                        </h4>
                        <p className="text-xs text-gray-500 font-medium mb-4">
                          Folder containing 4 semester directories & course subject notes.
                        </p>

                        <div className="flex items-center justify-between text-xs font-extrabold text-amber-900 pt-3 border-t border-amber-200/60">
                          <span>{totalBatchFiles} Uploaded Files</span>
                          <span className="flex items-center gap-1 text-[#7c0014] group-hover:translate-x-1 transition-transform">
                            Open Batch <ChevronRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* LEVEL 1: SEMESTER FOLDERS VIEW (INSIDE A BATCH) */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {!searchQuery && selectedBatch && !selectedSem && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-orange-500" /> {selectedBatch} Batch — Semester Folders
                </h3>
                <span className="text-xs font-bold text-gray-400">4 Semester Folders</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[1, 2, 3, 4].map((semNum) => {
                  const semFilesCount = fileCounts[`sem:${selectedBatch}:${semNum}`] || 0
                  const subjectCount = (BATCH_CURRICULUM[selectedBatch]?.[semNum] || []).length

                  return (
                    <motion.div
                      key={semNum}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedSem(semNum)}
                      className="bg-gradient-to-br from-orange-500/10 via-orange-500/5 to-white p-6 rounded-3xl border-2 border-orange-200/80 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-orange-500/20 border border-orange-300 rounded-2xl flex items-center justify-center text-orange-700 group-hover:scale-110 transition-transform">
                          <Folder className="w-6 h-6 fill-orange-400 stroke-orange-700" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-wider bg-orange-100 text-orange-900 border border-orange-300 px-2.5 py-0.5 rounded-full">
                          SEM {semNum}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-lg font-black text-gray-900 group-hover:text-[#7c0014] transition-colors mb-1">
                          Semester {semNum}
                        </h4>
                        <p className="text-xs text-gray-500 font-medium mb-4">
                          {subjectCount} Course Subject Folders
                        </p>

                        <div className="flex items-center justify-between text-xs font-extrabold text-orange-900 pt-3 border-t border-orange-200/60">
                          <span>{semFilesCount} Files</span>
                          <span className="flex items-center gap-1 text-[#7c0014] group-hover:translate-x-1 transition-transform">
                            Open <ChevronRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* LEVEL 2: SUBJECT FOLDERS VIEW (INSIDE A SEMESTER) */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {!searchQuery && selectedBatch && selectedSem && !selectedSubject && (
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-600" /> {selectedBatch} Batch · Semester {selectedSem} — Subject Folders
                </h3>
                <span className="text-xs font-bold text-gray-400">{currentAvailableSubjects.length} Subject Folders</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentAvailableSubjects.map((subName) => {
                  const keySub = `sub:${selectedBatch}:${selectedSem}:${subName.toUpperCase().trim()}`
                  const subFilesCount = fileCounts[keySub] || 0

                  return (
                    <motion.div
                      key={subName}
                      whileHover={{ scale: 1.01, y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setSelectedSubject(subName)}
                      className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-emerald-400 transition-all cursor-pointer group flex items-start gap-4 relative overflow-hidden"
                    >
                      <div className="w-11 h-11 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <Folder className="w-5 h-5 fill-emerald-400 stroke-emerald-700" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-xs font-black text-gray-900 group-hover:text-[#7c0014] transition-colors leading-snug uppercase truncate">
                            {subName}
                          </h4>
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-bold text-gray-400 mt-2">
                          <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md font-black">
                            {subFilesCount} {subFilesCount === 1 ? 'file' : 'files'}
                          </span>
                          <span className="text-[#7c0014] font-extrabold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                            View Notes <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* LEVEL 3: UPLOADED FILES LIST (INSIDE A SUBJECT FOLDER OR GLOBAL SEARCH) */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {(searchQuery || (selectedBatch && selectedSem && selectedSubject)) && (
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#7c0014]" />
                  <h3 className="text-base font-black text-gray-900 uppercase">
                    {searchQuery ? `Search Results for "${searchQuery}"` : selectedSubject}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400">
                    {visibleMaterials.length} {visibleMaterials.length === 1 ? 'Material' : 'Materials'} Found
                  </span>

                  {isEligibleToUpload && (
                    <button
                      onClick={() => handleOpenUploadModal(selectedSubject || undefined)}
                      className="px-3.5 py-1.5 bg-[#7c0014] hover:bg-[#9c0018] text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Note To Folder
                    </button>
                  )}
                </div>
              </div>

              {loading ? (
                <div className="py-20 text-center flex flex-col items-center justify-center text-gray-500 bg-gray-50 rounded-3xl border border-gray-200">
                  <Loader2 className="w-8 h-8 animate-spin text-[#7c0014] mb-3" />
                  <p className="font-bold text-sm">Loading files inside folder...</p>
                </div>
              ) : visibleMaterials.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleMaterials.map((material) => {
                    const isOwner = currentUser && material.uploaded_by === currentUser.id
                    const isAdminOrOwner = userRole === 'admin' || isOwner
                    const uploaderName = material.faculty?.users?.name || 'Faculty Member'

                    const isPpt = material.file_url.toLowerCase().endsWith('.pptx') || material.file_url.toLowerCase().endsWith('.ppt')
                    const extLabel = isPpt ? 'PPTX' : 'PDF'

                    return (
                      <motion.div
                        key={material.id}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs flex flex-col justify-between group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#7c0014]/5 to-transparent rounded-bl-full pointer-events-none" />

                        <div>
                          {/* Badges */}
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div className="flex items-center gap-1.5">
                              <span className={`px-2.5 py-1 text-[10px] font-black uppercase rounded-lg border ${
                                material.material_type === 'Syllabus'
                                  ? 'bg-purple-50 text-purple-700 border-purple-100'
                                  : material.material_type === 'Assignment'
                                  ? 'bg-blue-50 text-blue-700 border-blue-100'
                                  : 'bg-green-50 text-green-700 border-green-100'
                              }`}>
                                {material.material_type}
                              </span>
                              <span className={`px-2 py-0.5 text-[9px] font-black uppercase rounded-md border ${
                                isPpt
                                  ? 'bg-red-50 text-red-700 border-red-200'
                                  : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                              }`}>
                                {extLabel}
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-1.5">
                              {material.batch && (
                                <span className="text-[10px] font-black text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                                  {material.batch}
                                </span>
                              )}
                              <span className="text-[10px] font-black text-orange-500 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-md uppercase">
                                Sem {material.semester}
                              </span>
                            </div>
                          </div>

                          {/* Subject / Title */}
                          <h4 className="text-base font-black text-gray-900 group-hover:text-[#7c0014] transition-colors leading-snug uppercase mb-4">
                            {material.subject_name}
                          </h4>
                        </div>

                        {/* Metadata & Actions */}
                        <div className="space-y-4 pt-4 border-t border-gray-100">
                          <div className="flex flex-col gap-1.5 text-xs text-gray-400 font-semibold">
                            <div className="flex items-center gap-1.5">
                              <UserIcon className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                              <span>Uploaded by: <strong className="text-gray-700 font-bold">{uploaderName}</strong></span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                              <span>Date: {new Date(material.upload_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Read / View Action (All Users) */}
                            <button
                              onClick={() => setPreviewFile({ url: material.file_url, title: material.subject_name })}
                              className="flex-1 bg-[#7c0014]/5 hover:bg-[#7c0014]/10 text-[#7c0014] font-bold text-xs py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 border border-[#7c0014]/10"
                            >
                              <Eye className="w-3.5 h-3.5" /> Read
                            </button>

                            {/* Download Action (All Users) */}
                            <a
                              href={material.file_url}
                              download
                              target="_blank"
                              rel="noreferrer"
                              className="bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold text-xs py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 border border-orange-100"
                            >
                              <Download className="w-3.5 h-3.5" /> Save
                            </a>

                            {/* Delete Action (Faculty / Admin Only) */}
                            {isAdminOrOwner && isEligibleToUpload && (
                              <button
                                onClick={() => handleDelete(material.id, material.file_url)}
                                className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl transition border border-red-100"
                                title="Delete material"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              ) : (
                <div className="py-16 flex flex-col items-center justify-center text-center bg-gray-50/80 rounded-3xl border border-dashed border-gray-200 mx-auto">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <FolderOpen className="h-8 w-8 text-gray-400" />
                  </div>
                  <h4 className="text-lg font-black text-gray-800 mb-1">Subject Folder Empty</h4>
                  <p className="text-xs text-gray-500 font-medium max-w-sm px-6">
                    {isEligibleToUpload
                      ? 'No study materials or notes have been uploaded to this subject folder yet. Click "+ Add Note To Folder" above to upload.'
                      : 'Study materials for this subject folder will be uploaded shortly by MCA department faculty.'}
                  </p>
                </div>
              )}
            </div>
          )}

        </div>
      </section>

    </div>
  )
}
