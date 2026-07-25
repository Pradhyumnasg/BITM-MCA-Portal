import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Settings, Users, BookOpen, ShieldAlert, Shield, ChevronRight } from 'lucide-react'
import UserList from '@/components/admin/UserList'
import GlobalStudentSearch from '@/components/admin/GlobalStudentSearch'

import DataExtractorStudio from '@/components/admin/DataExtractorStudio'

export default async function AdminDashboard() {
  const cookieStore = await cookies()
  const userRoleCookie = cookieStore.get('bitm_user_role')?.value

  const supabase = await createClient()

  const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500))

  const userResult = await Promise.race([
    supabase.auth.getUser().then(r => r.data.user),
    timeout,
  ])

  // Verify admin authorization: Either cookie bitm_user_role is 'admin' / 'hod', OR authenticated user has admin / hod role in DB
  let isAuthorized = userRoleCookie === 'admin' || userRoleCookie === 'hod'

  if (!isAuthorized && userResult) {
    const roleResult = await Promise.race([
      supabase.from('users').select('role').eq('id', userResult.id).single(),
      timeout,
    ])
    const userData = (roleResult as any)?.data
    if (userData && (userData.role === 'admin' || userData.role === 'hod')) {
      isAuthorized = true
    }
  }

  if (!isAuthorized && !userResult && !userRoleCookie) {
    redirect('/login')
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#FFE5B4] flex items-center justify-center p-4 font-sans">
        <div className="bg-white p-8 rounded-3xl border border-red-200 text-center max-w-md shadow-2xl">
          <ShieldAlert className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-500 font-medium mb-6">You do not have administrator privileges to view this page.</p>
          <Link href="/login" className="inline-flex items-center justify-center px-6 py-2.5 bg-[#7c0014] text-white font-bold rounded-xl hover:bg-[#9c0018] transition shadow-lg">
            Return to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      {/* Hero Header */}
      <section className="bg-[#7c0014] pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
            <Shield className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Admin Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            HOD & Admin <span className="text-orange-400">Portal</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Global oversight of students, faculty, user permissions, automated data extraction, and department operations.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="container mx-auto px-4 max-w-6xl -mt-10 relative z-20 space-y-8">
        {/* Universal Admin AI Data Extractor & Content Ingestion Studio */}
        <DataExtractorStudio currentUserRole={(userRoleCookie || 'admin') as any} />

        {/* Global Student Search Filter */}
        <GlobalStudentSearch />

        {/* User Role Management Section */}
        <UserList currentUserRole={(userRoleCookie || 'admin') as any} currentUserId={userResult?.id || 'admin_user'} />
      </section>
    </div>
  )
}
