import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { BookOpen, FolderOpen, Star, User, GraduationCap, ChevronRight } from 'lucide-react'

export default async function StudentDashboard() {
  const supabase = await createClient()

  // Protect route
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/login')
  }

  // Fetch student name if available
  const { data: userData } = await supabase
    .from('users')
    .select('name, role')
    .eq('id', user.id)
    .single()

  if (userData?.role === 'faculty') redirect('/lms/notes')
  if (userData?.role === 'admin' || userData?.role === 'hod') redirect('/admin')
  if (userData?.role !== 'student') redirect('/login')

  const studentName = userData?.name || user.email?.split('@')[0] || 'Student'

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">
      {/* Hero Header */}
      <section className="portal-masthead bg-[#4338a0] pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
            <GraduationCap className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Student Portal</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Welcome, <span className="text-orange-400">{studentName}</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Department of Computer Applications — Ballari Institute of Technology and Management
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="container mx-auto px-4 max-w-6xl -mt-10 relative z-20 space-y-8">
        <nav className="portal-jumps" aria-label="Student resources">
          <Link href="/lms/timetable">Class timetable</Link><Link href="/lms/result">Semester results</Link>
          <Link href="/feedback/subject-feedback">Subject feedback</Link>
        </nav>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LMS Study Materials */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 border border-orange-100 flex items-center justify-center mb-4 font-black group-hover:bg-[#4338a0] group-hover:text-white transition-colors">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                Study Materials & Notes
              </h3>
              <p className="text-sm text-gray-500 font-medium mb-6 leading-relaxed">
                Access notes, video lectures, assignments, and syllabus copies uploaded by subject faculty.
              </p>
            </div>
            <Link
              href="/lms/notes"
              className="w-full text-center bg-[#4338a0] hover:bg-[#202459] text-white font-bold rounded-xl py-2.5 text-sm transition shadow-md flex items-center justify-center gap-1"
            >
              View LMS Notes <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Club Activity */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center mb-4 font-black group-hover:bg-[#4338a0] group-hover:text-white transition-colors">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                Club Activity
              </h3>
              <p className="text-sm text-gray-500 font-medium mb-6 leading-relaxed">
                Manage memberships in Codex, Pratibimba, Nirvana, and review event participation.
              </p>
            </div>
            <Link
              href="/events/codex"
              className="w-full text-center border-2 border-gray-200 text-gray-800 font-bold rounded-xl py-2.5 text-sm hover:border-primary hover:text-primary transition flex items-center justify-center gap-1"
            >
              Explore Clubs <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Project Submissions */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 border border-green-100 flex items-center justify-center mb-4 font-black group-hover:bg-[#4338a0] group-hover:text-white transition-colors">
                <FolderOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                Project Records
              </h3>
              <p className="text-sm text-gray-500 font-medium mb-6 leading-relaxed">
                Submit end-of-semester mini projects, architecture documentation, and code repositories.
              </p>
            </div>
            <Link
              href="/achievements/project"
              className="w-full text-center border-2 border-gray-200 text-gray-800 font-bold rounded-xl py-2.5 text-sm hover:border-primary hover:text-primary transition flex items-center justify-center gap-1"
            >
              View Records <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
