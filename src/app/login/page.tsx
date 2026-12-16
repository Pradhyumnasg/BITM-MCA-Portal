'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [showPassword, setShowPassword] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [message, setMessage] = React.useState<{ text: string; type: 'error' | 'success' } | null>(null)

  const [resetEmail, setResetEmail] = React.useState('')

  React.useEffect(() => {
    const reset = new URLSearchParams(window.location.search).get('reset')
    if (!reset) return
    let active = true
    const checkRecovery = async () => {
      const user = reset === 'ready' ? (await createClient().auth.getUser()).data.user : null
      if (!active) return
      if (user?.email) {
        setResetEmail(user.email)
        setPassword('')
      } else {
        setMessage({ type: 'error', text: 'Recovery link expired or invalid. Request another link and open it in this browser.' })
      }
    }
    void checkRecovery()
    return () => { active = false }
  }, [])

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      const supabase = createClient()
      if (resetEmail) {
        const { data: { user } } = await supabase.auth.getUser()
        if (user?.email !== resetEmail) throw new Error('Session changed. Request a new recovery link.')
        const { error } = await supabase.auth.updateUser({ password })
        if (error) throw error
        await supabase.auth.signOut()
        setEmail(resetEmail)
        setResetEmail('')
        setPassword('')
        setShowPassword(false)
        window.history.replaceState(null, '', '/login')
        setMessage({ type: 'success', text: 'Password updated. Sign in with your new password.' })
        return
      }
      const cleanEmail = email.trim().toLowerCase()
      const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password })
      if (error?.code === 'email_not_confirmed') throw new Error('Confirm your email using the activation link before signing in.')
      if (error?.status === 429) throw new Error('Too many attempts. Wait a few minutes before trying again.')
      if (error?.code === 'invalid_credentials') throw new Error('Check your email and password. Use Forgot password for an existing account.')
      if (error || !data.user) throw new Error('Sign-in failed. Please try again or contact the portal administrator.')

      const { data: profile, error: profileError } = await supabase.from('users').select('name, role').eq('id', data.user.id).single()
      if (profileError || !['student', 'faculty', 'admin', 'hod'].includes(profile?.role)) {
        await supabase.auth.signOut()
        throw new Error('Your account has no portal profile. Contact the department administrator.')
      }

      setMessage({ text: `Welcome ${profile.name}. Your verified session is active.`, type: 'success' })
      router.push(profile.role === 'admin' || profile.role === 'hod' ? '/admin' : profile.role === 'faculty' ? '/lms/notes' : '/student-portal')
      router.refresh()
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : 'Sign-in failed.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const requestReset = async () => {
    if (!email.trim()) {
      setMessage({ text: 'Enter your verified email first.', type: 'error' })
      return
    }
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo: `${window.location.origin}/auth/recovery` })
    setLoading(false)
    setMessage(error ? { text: error.message, type: 'error' } : { text: 'If the account exists, open the recovery email in this browser.', type: 'success' })
  }

  const activateAccount = async () => {
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || password.length < 8) {
      setMessage({ text: 'Enter your email and a new password with at least 8 characters.', type: 'error' })
      return
    }

    setLoading(true)
    setMessage(null)
    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
        data: { name: cleanEmail === 'pradhyumna@bitm.edu.in' ? 'Pradhyumn SG' : cleanEmail.split('@')[0] },
      },
    })
    setLoading(false)

    if (error) {
      setMessage({ text: error.message, type: 'error' })
      return
    }
    if (data.user?.identities?.length === 0) {
      setMessage({ text: 'This account already exists. Use password recovery instead.', type: 'error' })
      return
    }
    setMessage({
      text: data.session
        ? 'Account activated. Sign in with the new password.'
        : 'Activation email sent. Verify the email, then sign in.',
      type: 'success',
    })
  }

  return (
    <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#171a3c] px-4 py-16">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(100deg,#0c1928e8,#132439bb),url('/review-assets/college-building.webp')] bg-cover bg-center" />
      <div className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/15 bg-white/10 p-7 text-white shadow-2xl backdrop-blur-xl md:p-10">
        <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d4f29f] text-[#202459]"><Lock size={25} aria-hidden="true" /></div>
        <p className="text-sm font-semibold uppercase tracking-[.18em] text-[#d4f29f]">Verified portal access</p>
        <h1 className="mt-3 text-4xl font-bold">{resetEmail ? 'Reset password' : 'Sign in'}</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{resetEmail ? `Set a new password for ${resetEmail}.` : 'Faculty, HOD, admin, and student access requires an active Supabase account and portal role.'}</p>
        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          {!resetEmail && <label className="block"><span className="mb-2 block text-sm font-semibold">Email</span><span className="relative block"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/45" size={18} /><input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-white/15 bg-black/20 py-3.5 pl-11 pr-4 text-base text-white outline-none transition focus:border-[#d4f29f] focus:ring-2 focus:ring-[#d4f29f]/20" placeholder="name@bitm.edu.in" /></span></label>}
          <label className="block"><span className="mb-2 block text-sm font-semibold">{resetEmail ? 'New password' : 'Password'}</span><span className="relative block"><input type={showPassword ? 'text' : 'password'} autoComplete={resetEmail ? 'new-password' : 'current-password'} minLength={resetEmail ? 8 : undefined} required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-white/15 bg-black/20 py-3.5 pl-4 pr-12 text-base text-white outline-none transition focus:border-[#d4f29f] focus:ring-2 focus:ring-[#d4f29f]/20" /><button type="button" onClick={() => setShowPassword((shown) => !shown)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span></label>
          {message && <p role="status" className={`rounded-xl border px-4 py-3 text-sm ${message.type === 'error' ? 'border-red-300/30 bg-red-500/15 text-red-100' : 'border-emerald-300/30 bg-emerald-500/15 text-emerald-100'}`}>{message.text}</p>}
          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d4f29f] px-5 py-3.5 font-bold text-[#202459] transition hover:bg-[#e4ffb8] disabled:cursor-not-allowed disabled:opacity-60">{loading && <Loader2 className="animate-spin" size={18} />} {resetEmail ? 'Save new password' : 'Sign in securely'}</button>
          {!resetEmail && <>
          <button type="button" onClick={activateAccount} disabled={loading} className="w-full rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10 disabled:opacity-60">Activate Supabase account</button>
          <button type="button" onClick={requestReset} disabled={loading} className="w-full text-sm font-semibold text-white/70 hover:text-white">Forgot password or setting up an existing account?</button>
          </>}
        </form>
      </div>
    </div>
  )
}
