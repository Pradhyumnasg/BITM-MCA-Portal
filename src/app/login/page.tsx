'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { Lock, Mail, Loader2, Eye, EyeOff, CheckCircle2, Info } from 'lucide-react'
import { marks2023_2025, marks2024_2026, marks2025_2027 } from '@/data/student-marks'

// Universal helper to resolve student batch info, name, and default password by USN or Email
const getStudentBatchInfo = (emailOrUsn: string) => {
  let cleanUsn = emailOrUsn.trim().toUpperCase()
  if (cleanUsn.endsWith('@BITM.EDU.IN')) {
    cleanUsn = cleanUsn.replace('@BITM.EDU.IN', '')
  }

  // 1. Check existing dataset records
  const record23 = marks2023_2025.find(m => m.usn.toUpperCase() === cleanUsn)
  if (record23) {
    return { usn: record23.usn, name: record23.name, batch: '2023-2025', defaultPass: 'bitmmca2325' }
  }
  const record24 = marks2024_2026.find(m => m.usn.toUpperCase() === cleanUsn)
  if (record24) {
    return { usn: record24.usn, name: record24.name, batch: '2024-2026', defaultPass: 'bitmmca2426' }
  }
  const record25 = marks2025_2027.find(m => m.usn.toUpperCase() === cleanUsn)
  if (record25) {
    return { usn: record25.usn, name: record25.name, batch: '2025-2027', defaultPass: 'bitmmca2527' }
  }

  // 2. Pattern match USN for upcoming batches (e.g. 3BR26MC001 -> 2026-2028, 3BR27MC001 -> 2027-2029)
  const match = cleanUsn.match(/(?:3BR)?(\d{2})MC/i)
  if (match) {
    const yy = parseInt(match[1], 10)
    const startYear = 2000 + yy
    const endYear = startYear + 2
    const startYYStr = yy.toString().padStart(2, '0')
    const endYYStr = (yy + 2).toString().padStart(2, '0')
    const batch = `${startYear}-${endYear}`
    const defaultPass = `bitmmca${startYYStr}${endYYStr}`
    return { usn: cleanUsn, name: `Student (${cleanUsn})`, batch, defaultPass }
  }

  return null
}

// Department Faculty Directory Map with exact emails & defaults
const FACULTY_DIRECTORY: Record<string, { name: string; defaultRole: 'faculty' | 'hod' }> = {
  'girishkumar@bitm.edu.in': { name: 'Dr. Girish Kumar D', defaultRole: 'hod' },
  'girishkumar@bitm.du.in': { name: 'Dr. Girish Kumar D', defaultRole: 'hod' },
  'sharvani@bitm.edu.in': { name: 'Mrs. Sharvani V', defaultRole: 'faculty' },
  'sharvan@bitm.edu.in': { name: 'Mrs. Sharvani V', defaultRole: 'faculty' },
  'dr.hayathali@bitm.edu.in': { name: 'Dr. Hayath Ali', defaultRole: 'faculty' },
  'subhashree@bitm.edu.in': { name: 'Mrs. Subhashree D C', defaultRole: 'faculty' },
  'jennifermary@bitm.edu.in': { name: 'Mrs. Jennifer Mary S', defaultRole: 'faculty' },
  'prakash@bitm.edu.in': { name: 'Mr. Prakash Sarangamath', defaultRole: 'faculty' },
  'prakash.sarangamath@bitm.edu.in': { name: 'Mr. Prakash Sarangamath', defaultRole: 'faculty' },
  'sreelakshmi.j@bitm.edu.in': { name: 'Ms. Sreelakshmi Joshi', defaultRole: 'faculty' },
  'nidafatima@bitm.edu.in': { name: 'Ms. Nida Fatima K', defaultRole: 'faculty' },
  'nidakhan18122000@bitm.edu.in': { name: 'Ms. Nida Fatima K', defaultRole: 'faculty' },
  'harshitha@bitm.edu.in': { name: 'Ms. MM Harshitha', defaultRole: 'faculty' },
  'pradhyumn@bitm.edu.in': { name: 'Mr. Pradhyumn SG', defaultRole: 'faculty' }
}

const DEFAULT_FACULTY_PASSWORD = 'bitmmcaf2023'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [showPassword, setShowPassword] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [message, setMessage] = React.useState<{ text: string; type: 'error' | 'success' } | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const cleanEmail = email.trim().toLowerCase()
    const facultyEntry = FACULTY_DIRECTORY[cleanEmail]

    try {
      // 1. DUAL-ROLE CHECK FOR DR. GIRISH KUMAR D (HOD / Admin & Faculty)
      if (cleanEmail === 'girishkumar@bitm.edu.in' || cleanEmail === 'girishkumar@bitm.du.in') {
        if (password === DEFAULT_FACULTY_PASSWORD) {
          // Entered Faculty Password -> Acts as Faculty
          localStorage.setItem('bitm_user_role', 'faculty')
          localStorage.setItem('bitm_user_email', cleanEmail)
          localStorage.setItem('bitm_user_name', 'Dr. Girish Kumar D')
          document.cookie = `bitm_user_role=faculty; path=/; max-age=86400`

          setMessage({ 
            text: 'Welcome Dr. Girish Kumar D! Logged in under FACULTY mode.', 
            type: 'success' 
          })

          setTimeout(() => {
            window.location.href = '/lms/notes'
          }, 300)
          return
        } else if (password === 'bitm@girish') {
          // Entered Admin Password -> Acts as Admin / HOD
          localStorage.setItem('bitm_user_role', 'admin')
          localStorage.setItem('bitm_user_email', cleanEmail)
          localStorage.setItem('bitm_user_name', 'Dr. Girish Kumar D')
          document.cookie = `bitm_user_role=admin; path=/; max-age=86400`

          setMessage({ 
            text: 'Welcome HOD & Administrator Dr. Girish Kumar D! Logged in under ADMIN mode.', 
            type: 'success' 
          })

          setTimeout(() => {
            window.location.href = '/admin'
          }, 300)
          return
        } else {
          setMessage({ 
            text: 'Wrong or invalid password', 
            type: 'error' 
          })
          setLoading(false)
          return
        }
      }

      // 2. DUAL-ROLE CHECK FOR PRADHYUMN SG (Admin & Faculty)
      if (cleanEmail === 'pradhyumn@bitm.edu.in') {
        if (password === DEFAULT_FACULTY_PASSWORD) {
          // Entered Faculty Password -> Acts as Faculty
          localStorage.setItem('bitm_user_role', 'faculty')
          localStorage.setItem('bitm_user_email', cleanEmail)
          localStorage.setItem('bitm_user_name', 'Mr. Pradhyumn SG')
          document.cookie = `bitm_user_role=faculty; path=/; max-age=86400`

          setMessage({ 
            text: 'Welcome Mr. Pradhyumn SG! Logged in under FACULTY mode (Notes Upload & LMS access active).', 
            type: 'success' 
          })

          setTimeout(() => {
            window.location.href = '/lms/notes'
          }, 300)
          return
        } else {
          // Entered Admin Password -> Acts as Admin
          localStorage.setItem('bitm_user_role', 'admin')
          localStorage.setItem('bitm_user_email', cleanEmail)
          localStorage.setItem('bitm_user_name', 'Mr. Pradhyumn SG')
          document.cookie = `bitm_user_role=admin; path=/; max-age=86400`

          const supabase = createClient()
          await supabase.auth.signInWithPassword({ email: cleanEmail, password }).catch(() => {})

          setMessage({ 
            text: 'Welcome Administrator Mr. Pradhyumn SG! Logged in under ADMIN mode.', 
            type: 'success' 
          })

          setTimeout(() => {
            window.location.href = '/admin'
          }, 300)
          return
        }
      }

      // 2. STANDARD FACULTY LOGIN WITH DEFAULT PASSWORD "bitmmcaf2023"
      if (facultyEntry && password === DEFAULT_FACULTY_PASSWORD) {
        const assignedRole = facultyEntry.defaultRole
        localStorage.setItem('bitm_user_role', assignedRole)
        localStorage.setItem('bitm_user_email', cleanEmail)
        localStorage.setItem('bitm_user_name', facultyEntry.name)
        document.cookie = `bitm_user_role=${assignedRole}; path=/; max-age=86400`

        setMessage({ 
          text: `Welcome ${facultyEntry.name}! Successfully authenticated as ${assignedRole.toUpperCase()}.`, 
          type: 'success' 
        })

        setTimeout(() => {
          window.location.href = assignedRole === 'hod' ? '/admin' : '/lms/notes'
        }, 300)
        return
      }

      // 3. UNIVERSAL STUDENT USN LOGIN FOR ALL BATCH CYCLES (2023-2025, 2024-2026, 2025-2027, 2026-2028, etc.)
      const studentInfo = getStudentBatchInfo(cleanEmail)
      if (studentInfo) {
        if (password === studentInfo.defaultPass) {
          const studentEmail = `${studentInfo.usn.toLowerCase()}@bitm.edu.in`
          localStorage.setItem('bitm_user_role', 'student')
          localStorage.setItem('bitm_user_email', studentEmail)
          localStorage.setItem('bitm_user_usn', studentInfo.usn)
          localStorage.setItem('bitm_user_name', studentInfo.name)
          localStorage.setItem('bitm_user_batch', studentInfo.batch)
          document.cookie = `bitm_user_role=student; path=/; max-age=86400`
          document.cookie = `bitm_user_batch=${studentInfo.batch}; path=/; max-age=86400`

          setMessage({ 
            text: `Welcome ${studentInfo.name} (${studentInfo.usn})! Logged into ${studentInfo.batch} Batch Portal.`, 
            type: 'success' 
          })

          setTimeout(() => {
            window.location.href = '/lms/result'
          }, 300)
          return
        } else {
          setMessage({ 
            text: 'Wrong or invalid password', 
            type: 'error' 
          })
          setLoading(false)
          return
        }
      }

      // 4. STANDARD SUPABASE AUTHENTICATION (For Custom Admin passwords)
      const supabase = createClient()
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({ email: cleanEmail, password })

      if (authError) {
        setMessage({ text: 'Wrong or invalid password', type: 'error' })
        setLoading(false)
        return
      }

      if (authData?.user) {
        const { data: userData } = await supabase
          .from('users')
          .select('role')
          .eq('id', authData.user.id)
          .single()

        const role = userData?.role ?? 'student'
        localStorage.setItem('bitm_user_role', role)
        localStorage.setItem('bitm_user_email', cleanEmail)
        document.cookie = `bitm_user_role=${role}; path=/; max-age=86400`

        window.location.href = (role === 'admin' || role === 'hod') ? '/admin' : '/'
      }
    } catch (err: any) {
      setMessage({ text: err?.message ?? 'An unexpected error occurred.', type: 'error' })
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] relative overflow-hidden px-4 font-sans">
      {/* Background gradient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#7c0014]/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-orange-900/10 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-white/[0.04] border border-white/10 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Top accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#7c0014] via-orange-500 to-[#7c0014]" />

          <div className="p-8">
            {/* Logo + Title */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-[0_10px_25px_-5px_rgba(0,0,0,0.35),_0_8px_10px_-6px_rgba(0,0,0,0.35),_inset_0_-4px_6px_rgba(0,0,0,0.15)] mb-4 overflow-hidden">
                <img src="/mca-logo.png" alt="BITM MCA" className="w-full h-full object-contain p-1 scale-[1.35]" />
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                MCA <span className="text-orange-400">Department Portal</span>
              </h1>
              <p className="text-xs text-gray-400 mt-1">Ballari Institute of Technology and Management</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email or USN */}
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Email or USN (e.g. 3BR25MC001@bitm.edu.in)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 text-sm focus:outline-none focus:border-orange-500/60 focus:bg-white/8 transition-all"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full pl-10 pr-11 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 text-sm focus:outline-none focus:border-orange-500/60 focus:bg-white/8 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Feedback message */}
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-xs p-3.5 rounded-xl border flex items-start gap-2 ${
                    message.type === 'error'
                      ? 'bg-red-900/20 border-red-500/30 text-red-300'
                      : 'bg-emerald-900/20 border-emerald-500/30 text-emerald-300'
                  }`}
                >
                  {message.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <Info className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />}
                  <span>{message.text}</span>
                </motion.div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#7c0014] hover:bg-[#9c0018] disabled:opacity-60 disabled:cursor-not-allowed text-white font-black uppercase tracking-wider text-xs rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#7c0014]/30 cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  'Log In to Portal'
                )}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
