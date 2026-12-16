'use client'

import { BATCH_CURRICULUM, semesters, semesterNumber } from '@/data/lms-curriculum'
import { useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, Database, FileJson, Loader2, Lock, RefreshCw, Sparkles, Upload } from 'lucide-react'

const TARGETS = [
  { id: 'rd', title: 'Research Activity', sections: ['R&D', 'Journal', 'Conference', 'Patent', 'Book Publication', 'Certificates', 'FDP/SDP'] },
  { id: 'events', title: 'Events & Forum', sections: ['TechKriti', 'Codex', 'Pratibimba', 'Kridaashakti', 'Food Fiesta (Kala vaibhava)', 'Nirvana', 'Samvid'] },
  { id: 'lms', title: 'LMS', sections: ['Students', 'Notes', 'Time table', 'Result'] },
  { id: 'curriculum', title: 'Curriculum', sections: ['Scheme & Syllabus', 'Event Calendar'] },
  { id: 'placement', title: 'Placement', sections: ['Year wise placement', 'Testimonial'] },
  { id: 'achievements', title: 'Achievements', sections: ['Internship', 'Project'] },
  { id: 'faculty', title: 'Faculty', sections: ['Profiles', 'Awards and Recognitions'] },
] as const

const BATCHES = ['2023-2025', '2024-2026', '2025-2027', '2026-2028']
const MAX_BYTES = 20 * 1024 * 1024
const ACCEPTED = ['pdf', 'pptx', 'ppt', 'docx', 'xlsx', 'csv', 'json', 'txt', 'png', 'jpg', 'jpeg']

type Preview = {
  notesOnly?: boolean
  jobId: string
  targetPath: string
  title: string
  summary: string
  records: Record<string, unknown>[]
  warnings: string[]
}

export default function DataExtractorStudio({ currentUserRole, notesFolder, onPublished }: {
  currentUserRole?: string
  onPublished?: () => void
  notesFolder?: { batch: string; semester: number; subject: string }
}) {
  const isFaculty = currentUserRole === 'faculty'
  const isAuthorized = ['faculty', 'admin', 'hod'].includes(currentUserRole ?? '')
  const availableTargets = isFaculty ? TARGETS.filter((target) => target.id === 'lms') : TARGETS
  const [targetId, setTargetId] = useState<string>(notesFolder ? 'lms' : availableTargets[0]?.id ?? 'lms')
  const target = TARGETS.find((item) => item.id === targetId) ?? TARGETS[0]
  const [section, setSection] = useState(isFaculty || notesFolder ? 'Notes' : target.sections[0])
  const [batch, setBatch] = useState(notesFolder?.batch || '2026-2028')
  const [semester, setSemester] = useState(semesters[(notesFolder?.semester ?? 1) - 1])
  const subjects = BATCH_CURRICULUM[batch]?.[semesterNumber(semester) ?? 1] ?? []
  const initialSubject = notesFolder?.subject ?? ''
  const [subjectChoice, setSubjectChoice] = useState(initialSubject && !subjects.includes(initialSubject) ? 'other' : initialSubject)
  const [customSubject, setCustomSubject] = useState(initialSubject)
  const subject = subjectChoice === 'other' ? customSubject.trim() : subjectChoice
  const isNotes = target.id === 'lms' && section === 'Notes'
  function clearSubject() {
    setSubjectChoice('')
    setCustomSubject('')
  }
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<'idle' | 'extracting' | 'review' | 'publishing' | 'published'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [recordsText, setRecordsText] = useState('[]')

  const destination = useMemo(() => `${target.title} / ${section}${['lms', 'curriculum', 'placement', 'achievements'].includes(target.id) ? ` / ${batch}` : ''}`, [target, section, batch])

  if (!isAuthorized) return <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-center"><Lock className="mx-auto mb-3 text-red-500" /><h4 className="font-bold text-red-950">Verified staff access required</h4><p className="mt-2 text-sm text-red-700">Sign in with an active faculty, HOD, or admin account.</p></div>

  const chooseTarget = (id: string) => {
    const next = TARGETS.find((item) => item.id === id) ?? TARGETS[0]
    setTargetId(next.id)
    setSection(isFaculty ? 'Notes' : next.sections[0])
    resetResult()
  }

  const selectFile = (selected: File | null) => {
    setError(null)
    if (!selected) return setFile(null)
    const extension = selected.name.split('.').pop()?.toLowerCase() ?? ''
    if (!ACCEPTED.includes(extension)) return setError('Unsupported file. Use PDF, PPTX, DOCX, XLSX, CSV, JSON, TXT, PNG, or JPG.')
    if (selected.size > MAX_BYTES) return setError('File exceeds the 20 MB limit.')
    setFile(selected)
  }

  const resetResult = () => {
    setStatus('idle')
    setError(null)
    setPreview(null)
    setTitle('')
    setSummary('')
    setRecordsText('[]')
  }

  const extract = async (notesOnly = false) => {
    if (!file) return setError('Choose a file first.')
    if (target.id === 'lms' && section === 'Notes' && !subject.trim()) return setError('Enter the LMS subject folder before extraction.')
    setStatus('extracting')
    setError(null)
    const form = new FormData()
    if (notesOnly) form.append('mode', 'notes-only')
    form.append('file', file)
    form.append('context', JSON.stringify({ targetId: target.id, section, batch, semester, subject: subject.trim() }))
    try {
      const response = await fetch('/api/extractor', { method: 'POST', body: form })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error || 'Extraction failed.')
      setPreview(payload)
      setTitle(payload.title)
      setSummary(payload.summary)
      setRecordsText(JSON.stringify(payload.records, null, 2))
      setStatus('review')
    } catch (cause) {
      setStatus('idle')
      setError(cause instanceof Error ? cause.message : 'Extraction failed.')
    }
  }

  const publish = async () => {
    if (!preview) return
    let records: Record<string, unknown>[]
    try {
      const parsed = JSON.parse(recordsText)
      if (!Array.isArray(parsed)) throw new Error()
      records = parsed
    } catch {
      setError('Records must be a valid JSON array before publishing.')
      return
    }
    setStatus('publishing')
    setError(null)
    try {
      const response = await fetch('/api/extractor', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'publish', jobId: preview.jobId, title, summary, records }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error || 'Publish failed.')
      setPreview({ ...preview, targetPath: payload.targetPath })
      setStatus('published')
      onPublished?.()
    } catch (cause) {
      setStatus('review')
      setError(cause instanceof Error ? cause.message : 'Publish failed.')
    }
  }

  return (
    <div className="space-y-6 rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-primary">AI Extraction Studio</p><h3 className="mt-2 text-2xl font-black text-gray-950">Extract, review, then publish</h3><p className="mt-2 max-w-2xl text-sm text-gray-500">Nothing is published until you review the structured records. Existing records are never overwritten automatically.</p></div><button type="button" disabled={status === 'extracting' || status === 'publishing'} onClick={() => { setFile(null); resetResult() }} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2 text-sm font-bold text-gray-700"><RefreshCw size={15} /> Reset</button></div>

      <fieldset disabled={status !== 'idle'} className="grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <label className="grid gap-2 text-sm font-bold text-gray-700">Destination<select value={target.id} onChange={(event) => chooseTarget(event.target.value)} className="rounded-xl border border-gray-200 bg-white p-3">{availableTargets.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
        <label className="grid gap-2 text-sm font-bold text-gray-700">Section<select value={section} disabled={isFaculty} onChange={(event) => { setSection(event.target.value); resetResult() }} className="rounded-xl border border-gray-200 bg-white p-3 disabled:bg-gray-100">{(isFaculty ? ['Notes'] : target.sections).map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
        {['lms', 'curriculum', 'placement', 'achievements'].includes(target.id) && <label className="grid gap-2 text-sm font-bold text-gray-700">Batch<select value={batch} onChange={(event) => { setBatch(event.target.value); clearSubject() }} className="rounded-xl border border-gray-200 bg-white p-3">{BATCHES.map((item) => <option key={item}>{item}</option>)}</select></label>}
        {(target.id === 'lms' || target.id === 'curriculum') && <label className="grid gap-2 text-sm font-bold text-gray-700">Semester<select value={semester} onChange={(event) => { setSemester(event.target.value); clearSubject() }} className="rounded-xl border border-gray-200 bg-white p-3">{semesters.map((item) => <option key={item}>{item}</option>)}</select></label>}
        {isNotes && <label className="grid min-w-0 gap-2 text-sm font-bold text-gray-700 md:col-span-2">
          Subject
          <select value={subjectChoice} onChange={event => setSubjectChoice(event.target.value)} className="min-w-0 rounded-xl border border-gray-200 bg-white p-3">
            <option value="">Choose a subject</option>
            {subjects.map(name => <option key={name}>{name}</option>)}
            <option value="other">Other subject…</option>
          </select>
        </label>}
        {isNotes && subjectChoice === 'other' && <label className="grid gap-2 text-sm font-bold text-gray-700">
          Subject name
          <input maxLength={200} value={customSubject} onChange={event => setCustomSubject(event.target.value)} className="rounded-xl border border-gray-200 p-3" />
        </label>}
      </fieldset>

      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm"><strong>Selected destination:</strong> {destination}{isNotes && ` / ${semester}${subject ? ` / ${subject}` : ''}`}</div>

      {status === 'idle' || status === 'extracting' ? <div className="space-y-4"><label className="relative flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-6 text-center hover:border-primary"><input type="file" className="absolute inset-0 cursor-pointer opacity-0" accept=".pdf,.pptx,.ppt,.docx,.xlsx,.csv,.json,.txt,.png,.jpg,.jpeg" onChange={(event) => selectFile(event.target.files?.[0] ?? null)} /><Upload className="mb-3 text-primary" /><strong>{file?.name ?? 'Choose or drop a document'}</strong><span className="mt-2 text-sm text-gray-500">Maximum 20 MB. Legacy PPT can be stored in Notes but must be converted to PPTX for extraction.</span></label><button type="button" disabled={!file || (isNotes && !subject) || status === 'extracting'} onClick={() => extract()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-white disabled:opacity-50">{status === 'extracting' ? <Loader2 className="animate-spin" /> : <Sparkles />} {status === 'extracting' ? 'Extracting structured records…' : 'Extract for review'}</button></div> : null}

      {isNotes && status === 'idle' && <button type="button" disabled={!file || !subject}
        onClick={() => extract(true)} className="rounded-xl border px-5 py-3 font-semibold disabled:opacity-50">
        Upload notes without AI
      </button>}

      {error && <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><AlertCircle className="shrink-0" size={19} />{error}</div>}

      {(status === 'review' || status === 'publishing') && preview && <div className="space-y-5 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5"><div className="flex items-center gap-3"><FileJson className="text-emerald-600" /><div><h4 className="font-black text-emerald-950">{preview.notesOnly ? 'Review notes upload' : 'Review extracted content'}</h4><p className="text-sm text-emerald-800">{preview.notesOnly ? preview.title : 'Edit fields and resolve warnings before publishing.'}</p></div></div>{preview.warnings.length > 0 && <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{preview.warnings.map((warning) => <li key={warning}>• {warning}</li>)}</ul>}{!preview.notesOnly && <><label className="grid gap-2 text-sm font-bold">Title<input value={title} onChange={(event) => setTitle(event.target.value)} className="rounded-xl border border-gray-200 bg-white p-3" /></label><label className="grid gap-2 text-sm font-bold">Summary<textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={3} className="rounded-xl border border-gray-200 bg-white p-3" /></label><label className="grid gap-2 text-sm font-bold">Structured records<textarea value={recordsText} onChange={(event) => setRecordsText(event.target.value)} rows={14} spellCheck={false} className="rounded-xl border border-gray-200 bg-[#171a3c] p-4 font-mono text-sm text-white" /></label></>}<button type="button" onClick={publish} disabled={status === 'publishing' || !title.trim()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 font-bold text-white disabled:opacity-50">{status === 'publishing' ? <Loader2 className="animate-spin" /> : <Database />} {status === 'publishing' ? 'Publishing…' : preview.notesOnly ? 'Publish notes' : 'Publish reviewed records'}</button></div>}

      {status === 'published' && preview && <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 text-center"><CheckCircle2 className="mx-auto text-emerald-600" size={38} /><h4 className="mt-3 text-xl font-black text-emerald-950">Published successfully</h4><p className="mt-2 text-sm text-emerald-800">The reviewed content is available at {preview.targetPath}. LMS notes also appear in the selected subject folder.</p><a href={preview.targetPath} className="mt-4 inline-flex rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white">View updated page</a></div>}
    </div>
  )
}
