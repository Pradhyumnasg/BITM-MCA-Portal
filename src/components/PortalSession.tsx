'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'

type PortalSession = {
  user: User | null
  role: 'faculty' | 'student' | 'admin' | 'hod' | null
  loading: boolean
}

const empty: PortalSession = { user: null, role: null, loading: true }
const SessionContext = createContext(empty)
export const usePortalSession = () => useContext(SessionContext)

export function PortalSessionProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(empty)

  useEffect(() => {
    const supabase = createClient()
    let version = 0
    let timer: ReturnType<typeof setTimeout>

    // INITIAL_SESSION also covers reloads. Run queries outside the auth callback.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      const request = ++version
      clearTimeout(timer)
      const user = session?.user
      if (!user) {
        setProfile({ ...empty, loading: false })
        return
      }
      setProfile(previous => previous.user?.id === user.id ? previous : empty)
      timer = setTimeout(async () => {
        let role: PortalSession['role'] = null
        try {
          const { data, error } = await supabase.from('users').select('role').eq('id', user.id).single()
          if (!error) role = data?.role ?? null
        } catch {
          // Keep an unverified role distinct from a confirmed student.
        }
        if (request === version) setProfile({ user, role, loading: false })
      }, 0)
    })

    return () => {
      version++
      clearTimeout(timer)
      subscription.unsubscribe()
    }
  }, [])

  return <SessionContext.Provider value={profile}>{children}</SessionContext.Provider>
}
