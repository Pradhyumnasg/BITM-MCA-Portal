'use client'

import { usePortalSession } from "@/components/PortalSession"
import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu, X, ChevronDown, LogIn, LogOut, Sparkles, Settings, GraduationCap, BookOpen } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { TestimonialsCard } from "@/components/ui/testimonials-card"
import { createClient } from '@/lib/supabase/client'
import DataExtractorStudio from '@/components/admin/DataExtractorStudio'
import ReviewBrand from '@/review/components/common/Navbar'
import { facultyRecords } from '@/data/faculty-records'
import { primaryNavigation, quickLinkNavigation } from '@/data/portal-navigation'


const desktopNav = primaryNavigation
const hamburgerNav = quickLinkNavigation

const getFacultyAvatar = (email: string | null): string => {
  if (!email) return ''
  const em = email.toLowerCase()
  if (em.includes('girish')) return '/faculty/girish-kumar.jpg'
  if (em.includes('hayath')) return '/faculty/hayath-ali.jpg'
  if (em.includes('sharvan') || em.includes('sharvani')) return '/faculty/sharvani.jpg'
  if (em.includes('subhashree')) return '/faculty/subhashree.jpg'
  if (em.includes('jennifer')) return '/faculty/jennifer-mary.jpg'
  if (em.includes('prakash')) return '/faculty/prakash.jpg'
  if (em.includes('harshitha')) return '/faculty/mm-harshitha.jpg'
  if (em.includes('sreelakshmi')) return '/faculty/sreelakshmi.jpg'
  if (em.includes('nida')) return '/faculty/nida-fatima.jpg'
  if (em.includes('pradhyumn')) return '/faculty/pradhyumn.jpg'
  return ''
}

const getFacultyGoogleSite = (email: string | null): string => {
  if (!email) return 'https://sites.google.com'
  const em = email.toLowerCase()
  if (em.includes('girish')) return 'https://sites.google.com/view/drgirishkumard'
  if (em.includes('hayath')) return 'https://sites.google.com/view/dr-sdn-hayathali/home'
  if (em.includes('sharvan') || em.includes('sharvani')) return 'https://sites.google.com/view/prof-sharvaniv-bitm'
  if (em.includes('subhashree')) return 'https://sites.google.com/view/prof-subhashree-d-c/about-faculty?authuser=0'
  if (em.includes('jennifer')) return 'https://sites.google.com/view/bitm-jennifermary'
  if (em.includes('prakash')) return 'https://sites.google.com/view/prof-prakash-os-bitm'
  if (em.includes('harshitha')) return 'https://sites.google.com/view/mmharshitha-bitm'
  if (em.includes('sreelakshmi')) return 'https://sites.google.com/view/bitm-sreelakshmijoshi'
  if (em.includes('nida')) return 'https://sites.google.com/view/profnidafatimak'
  if (em.includes('pradhyumn')) return 'https://sites.google.com/view/asst-prof-pradhyumnsg/'
  return 'https://sites.google.com'
}

export function Navbar() {
  const pathname = usePathname()
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null)
  const [isHamburgerOpen, setIsHamburgerOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [showFacultyAiModal, setShowFacultyAiModal] = React.useState(false)
  const [showFacultyHubModal, setShowFacultyHubModal] = React.useState(false)
  const [hubTab, setHubTab] = React.useState<'overview' | 'journals' | 'patents' | 'fdps'>('overview')

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const { role: userRole, user } = usePortalSession()
  const userEmail = user?.email ?? null

  const activeFacultyRecord = React.useMemo(() => {
    if (!userEmail) return facultyRecords[0]
    const em = userEmail.toLowerCase()
    const found = facultyRecords.find(f => {
      const fEm = f.email.toLowerCase()
      return fEm.includes(em.split('@')[0]) || em.includes(fEm.split('@')[0])
    })
    return found || facultyRecords[0]
  }, [userEmail])

  const filteredHamburgerNav = React.useMemo(() => hamburgerNav.filter(nav => {
    if (nav.title === 'LMS') return userRole !== null          // students + admin only
    if (nav.title === 'Feedback') return userRole === 'admin'  // admin only
    return true
  }), [userRole])

  const filteredDesktopNav = desktopNav;

  // Block scrolling when hamburger is open
  React.useEffect(() => {
    if (isHamburgerOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isHamburgerOpen])

  return (
    <>
      <div className="portal-pinned-header sticky top-0 z-50">
      <ReviewBrand />
      <header className={`relative w-full text-white flex flex-col bg-[var(--brand-indigo)] ${scrolled ? 'shadow-[0_2px_12px_rgba(16,28,43,0.14)]' : ''}`}>
        
        {/* Bottom Row: Navigation Menu */}
        <div className="container mx-auto flex h-11 md:h-13 items-center px-3 md:px-6 justify-between md:justify-start">
          {/* Department navigation opens beside this trigger. */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="relative flex shrink-0 items-center gap-2 rounded-lg border border-white/20 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10 md:px-4 md:py-2 md:text-base"
            onClick={() => setIsHamburgerOpen(true)}
            aria-label="Open department menu"
            aria-expanded={isHamburgerOpen}
            aria-controls="department-menu"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center justify-center flex-1 px-2 lg:px-6">
            <nav 
              aria-label="Primary navigation"
              className="relative flex w-full h-10 lg:h-11"
            >

              {/* Navigation Items */}
              <ul className="relative z-[10] flex items-center w-full h-full px-2 gap-0 justify-evenly">
                {filteredDesktopNav.map((navItem) => {
                  const isActive = pathname === navItem.href || navItem.prefixes.some(prefix => pathname === prefix || pathname.startsWith(prefix + '/'));
                  if (navItem.href && !navItem.items.length) {
                    return (
                      <li key={navItem.title} className="flex h-full flex-1 items-center justify-center">
                        <Link href={navItem.href} aria-current={isActive ? 'page' : undefined}
                          className={cn("flex h-full items-center px-2 text-sm font-medium hover:text-white lg:text-base",
                            isActive ? "text-white underline decoration-[var(--brand-lime)] underline-offset-4" : "text-white/70")}>
                          {navItem.title}
                        </Link>
                      </li>
                    )
                  }
                  return (
                    <li
                      key={navItem.title}
                      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveDropdown(null) }}
                      onKeyDown={event => {
                        if (event.key === 'Escape') {
                          event.currentTarget.querySelector('button')?.focus()
                          setActiveDropdown(null)
                        }
                      }}
                      className="relative h-full flex-1 flex items-center justify-center group"
                      onMouseEnter={() => setActiveDropdown(navItem.title)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <button type="button" aria-expanded={activeDropdown === navItem.title}
                        onClick={() => setActiveDropdown(navItem.title)}
                        className={cn(
                        "relative w-full h-full flex items-center justify-center cursor-pointer text-sm lg:text-base font-medium transition-colors duration-200 gap-1 px-1",
                        isActive ? "text-white" : "text-white/70 hover:text-white"
                      )}>
                        <span className="relative whitespace-nowrap">
                          {navItem.title}
                          {/* Active navigation underline */}
                          {isActive && (
                            <motion.span
                              layoutId="nav-underline"
                              className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                              style={{ background: 'var(--brand-lime)' }}
                              transition={{ duration: 0.2 }}
                            />
                          )}
                        </span>
                        {(navItem as any).upcoming && (
                          <span className="text-[10px] font-medium text-white/60 px-1 leading-none">
                            Soon
                          </span>
                        )}
                        <ChevronDown className="h-3 w-3 opacity-40 group-hover:rotate-180 transition-transform duration-200 flex-shrink-0" />
                      </button>

                      {/* Dropdown Content */}
                      <AnimatePresence>
                        {activeDropdown === navItem.title && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ duration: 0.15 }}
                            className="absolute top-full left-0 mt-0 w-64 bg-background/95 backdrop-blur-xl border border-primary/10 rounded-xl shadow-lg overflow-hidden"
                          >
                            <div className="p-2 flex flex-col pt-3">
                              {(navItem as any).upcoming ? (
                                <div className="px-3 py-3 text-center">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest bg-orange-100 text-orange-600 border border-orange-200 px-3 py-1.5 rounded-full">
                                    🚀 Coming Soon
                                  </span>
                                  <p className="text-[11px] text-gray-400 mt-2 font-medium">This section is under development.</p>
                                </div>
                              ) : (
                                navItem.items.map((subItem) => (
                                  <Link
                                    key={subItem.title}
                                    href={subItem.href}
                                    className="px-3 py-2 text-base text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                                  >
                                    {subItem.title}
                                  </Link>
                                ))
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

            {/* Right side: account controls */}
          <div className="flex items-center gap-1.5 md:gap-2 shrink-0 ml-auto md:ml-0">
            {/* Login — hidden on mobile (available in hamburger) */}
            {userRole === null && (
              <Link href="/login" className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white/80 hover:text-white hover:bg-white/10 border border-white/20 rounded-lg transition-all">
                <LogIn className="h-3 w-3" /> Login
              </Link>
            )}
            {userRole !== null && (
              <div className="hidden md:flex items-center gap-2">
                {(userRole === 'admin' || userRole === 'hod') && (
                  <Link href="/admin" className="px-2.5 py-1 text-[11px] font-bold text-orange-300 border border-orange-400/30 rounded-lg hover:bg-orange-400/10 transition-colors">
                    <Settings size={13} aria-hidden="true" /> Admin
                  </Link>
                )}
                {userRole === 'student' && (
                  <Link href="/student-portal" className="px-2.5 py-1 text-[11px] font-bold text-orange-300 border border-orange-400/30 rounded-lg hover:bg-orange-400/10 transition-colors">
                    <GraduationCap size={13} aria-hidden="true" /> Portal
                  </Link>
                )}
                {(userRole === 'faculty' || userRole === 'admin' || userRole === 'hod') && (
                  <button 
                    onClick={() => setShowFacultyHubModal(true)}
                    title="Click to open Faculty Profile & Portfolio Hub"
                    className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-orange-300 border border-orange-400/30 rounded-lg hover:bg-orange-400/10 transition-colors cursor-pointer"
                  >
                    {getFacultyAvatar(userEmail) ? (
                      <img 
                        src={getFacultyAvatar(userEmail)} 
                        alt="Faculty Profile" 
                        className="w-5 h-5 rounded-full object-cover border border-orange-400/40"
                      />
                    ) : (
                      <BookOpen size={14} aria-hidden="true" />
                    )}
                    <span>Hub</span>
                  </button>
                )}
                {(userRole === 'faculty' || userRole === 'admin' || userRole === 'hod') ? (
                  <button
                    onClick={() => setShowFacultyAiModal(true)}
                    title="Click to open AI Data Extraction & Content Ingestion Studio"
                    className="flex items-center gap-1.5 px-3 py-1 border border-white/20 hover:bg-white/10 rounded-lg text-[11px] font-medium text-white/85 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI extractor ({userRole})</span>
                  </button>
                ) : (
                  <span className="px-2.5 py-1 bg-white/10 rounded-full text-[11px] font-black uppercase tracking-wider text-orange-300">
                    {userRole}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </header>
      </div>

      {/* Hamburger Sidebar Overlay */}
      <AnimatePresence>
        {isHamburgerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHamburgerOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            
            {/* Sidebar */}
            <motion.aside
              id="department-menu"
              aria-label="Department menu"
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="fixed top-0 left-0 z-[70] flex h-full w-[min(100vw,380px)] flex-col border-r border-border bg-card text-card-foreground shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-border bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-lg shrink-0">
                    <img src="/mca-logo.png" alt="BITM" className="w-full h-full object-contain scale-125" />
                  </div>
                  <span className="font-black text-base text-card-foreground tracking-tight">Department <span className="text-primary">Hub</span></span>
                </div>
                <motion.button
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsHamburgerOpen(false)}
                  aria-label="Close department menu"
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
                
                {[
                  { title: 'Main Menu', groups: desktopNav, className: 'xl:hidden' },
                  { title: 'Quick Links', groups: filteredHamburgerNav, className: '' },
                ].map(({ title, groups, className }) => (
                  <nav key={title} aria-label={title} className={className}>
                    <h3 className="mb-2 px-3 text-sm font-medium text-muted-foreground">{title}</h3>
                    {groups.map(group => {
                      if (!group.href) {
                        return (
                          <div key={group.title} className="flex min-h-11 items-center gap-2 px-3 font-semibold text-muted-foreground">
                            {group.title}
                            {group.upcoming && <span className="rounded-full bg-muted px-2 py-0.5 text-xs">Soon</span>}
                          </div>
                        )
                      }
                      const active = pathname === group.href || group.prefixes.some(prefix => pathname === prefix || pathname.startsWith(prefix + '/'))
                      return (
                        <Link
                          key={group.title}
                          href={group.href}
                          aria-current={active ? (pathname === group.href ? 'page' : 'location') : undefined}
                          onClick={() => setIsHamburgerOpen(false)}
                          className={cn(
                            'flex min-h-11 items-center rounded-lg px-3 text-base font-semibold transition-colors hover:bg-muted focus-visible:outline-ring',
                            active && 'bg-muted text-primary',
                          )}
                        >
                          {group.title}
                        </Link>
                      )
                    })}
                  </nav>
                ))}
                <div>
                  {/* Auth block at the bottom of hamburger */}
                  <div className="pt-4 border-t border-border mt-4">
                    {userRole === null ? (
                      <Link
                        href="/login"
                        onClick={() => setIsHamburgerOpen(false)}
                        className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm rounded-xl transition-colors"
                      >
                        <LogIn className="h-4 w-4" /> Login to Portal
                      </Link>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {(userRole === 'faculty' || userRole === 'admin' || userRole === 'hod') ? (
                          <button
                            onClick={() => {
                              setIsHamburgerOpen(false)
                              setShowFacultyAiModal(true)
                            }}
                            className="w-full py-2 px-3 bg-primary hover:bg-primary/90 rounded-lg text-sm font-semibold text-primary-foreground flex items-center justify-center gap-2 shadow-md mb-1 cursor-pointer"
                          >
                            <Sparkles className="w-4 h-4" />
                            <span>AI Notes Extractor ({userRole})</span>
                          </button>
                        ) : (
                          <div className="text-center py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                            Logged in as {userRole}
                          </div>
                        )}
                        <button
                          onClick={async () => {
                            const supabase = createClient()
                            await supabase.auth.signOut().catch(() => {})
                            localStorage.removeItem('bitm_user_role')
                            localStorage.removeItem('bitm_user_email')
                            localStorage.removeItem('bitm_user_name')
                            localStorage.removeItem('bitm_student_usn')
                            document.cookie = 'bitm_user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
                            setIsHamburgerOpen(false)
                            setShowFacultyHubModal(false)
                            setShowFacultyAiModal(false)
                            window.location.href = '/login'
                          }}
                          className="flex items-center justify-center gap-2 w-full py-2 bg-card hover:bg-muted border border-border text-card-foreground text-sm rounded-xl transition-colors cursor-pointer"
                        >
                          <LogOut className="h-4 w-4" /> Logout
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 🌟 FACULTY PERSONAL HUB & PORTFOLIO MODAL */}
      <AnimatePresence>
        {showFacultyHubModal && activeFacultyRecord && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden my-auto max-h-[90vh] flex flex-col font-sans"
            >
              {/* Top Banner Header */}
              <div className="relative hero-gradient p-6 text-white shrink-0">
                <button
                  onClick={() => setShowFacultyHubModal(false)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-white/20 text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                  <img
                    src={activeFacultyRecord.image}
                    alt={activeFacultyRecord.name}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-orange-400 shadow-xl"
                  />
                  <div className="text-center sm:text-left space-y-1">
                    <span className="text-[10px] font-black tracking-widest uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 rounded-full inline-block">
                      Faculty Personal Hub
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black">{activeFacultyRecord.name}</h2>
                    <p className="text-xs text-orange-200 font-bold">{activeFacultyRecord.designation} — MCA Department</p>
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 pt-1 text-xs text-white/80 font-medium">
                      <span>📧 {activeFacultyRecord.email}</span>
                      <span>💼 {activeFacultyRecord.teachingExp} Exp</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-b border-gray-200 bg-gray-50 px-4 pt-2 gap-1 overflow-x-auto shrink-0">
                {[
                  { id: 'overview', label: '👤 Profile' },
                  { id: 'journals', label: `📄 Research (${(activeFacultyRecord.journals?.length || 0) + (activeFacultyRecord.conferences?.length || 0)})` },
                  { id: 'patents', label: `💡 Patents (${activeFacultyRecord.patents?.length || 0})` },
                  { id: 'fdps', label: `🏅 FDPs (${activeFacultyRecord.fdps?.length || 0})` }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setHubTab(tab.id as any)}
                    className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition-all ${
                      hubTab === tab.id
                        ? 'bg-white text-primary border-t-2 border-primary shadow-xs'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Body Content */}
              <div className="p-6 overflow-y-auto space-y-4 flex-1">
                {hubTab === 'overview' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 bg-red-50 rounded-2xl border border-red-100 text-center">
                        <span className="text-xl font-black text-primary">{activeFacultyRecord.journals?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">Journals</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-2xl border border-orange-100 text-center">
                        <span className="text-xl font-black text-orange-700">{activeFacultyRecord.conferences?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">Conferences</p>
                      </div>
                      <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                        <span className="text-xl font-black text-amber-700">{activeFacultyRecord.patents?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">Patents</p>
                      </div>
                      <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100 text-center">
                        <span className="text-xl font-black text-indigo-700">{activeFacultyRecord.fdps?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">FDPs</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
                      <h4 className="text-xs font-black text-gray-900 uppercase tracking-wider">Quick Actions & Links</h4>
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href="/lms/notes"
                          onClick={() => setShowFacultyHubModal(false)}
                          className="px-4 py-2 bg-[#4338a0] text-white rounded-xl text-xs font-bold hover:bg-[#202459] transition"
                        >
                          📚 Open LMS Notes & Materials
                        </Link>
                        {getFacultyGoogleSite(userEmail) && (
                          <a
                            href={getFacultyGoogleSite(userEmail)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                          >
                            <span>🌐 External Google Site ↗</span>
                          </a>
                        )}
                        <button
                          onClick={async () => {
                            const supabase = createClient()
                            await supabase.auth.signOut().catch(() => {})
                            localStorage.removeItem('bitm_user_role')
                            localStorage.removeItem('bitm_user_email')
                            localStorage.removeItem('bitm_user_name')
                            localStorage.removeItem('bitm_student_usn')
                            document.cookie = 'bitm_user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
                            setShowFacultyHubModal(false)
                            window.location.href = '/login'
                          }}
                          className="px-4 py-2 bg-red-100 hover:bg-red-200 text-primary rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ml-auto"
                        >
                          <LogOut className="w-3.5 h-3.5" /> Logout
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {hubTab === 'journals' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-primary uppercase tracking-wider">Research Publications & Papers</h4>
                    {[...(activeFacultyRecord.journals || []), ...(activeFacultyRecord.conferences || [])].length === 0 ? (
                      <p className="text-xs text-gray-500 py-4 text-center">No research paper records published yet.</p>
                    ) : (
                      [...(activeFacultyRecord.journals || []), ...(activeFacultyRecord.conferences || [])].map((paper, idx) => (
                        <div key={idx} className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-[#4338a0]/10 text-primary rounded-md text-[10px] font-black uppercase">
                              {paper.type}
                            </span>
                            {paper.publisher && (
                              <span className="text-[10px] font-bold text-gray-500">{paper.publisher}</span>
                            )}
                            {paper.month && <span className="text-[10px] font-bold text-gray-400 ml-auto">{paper.month}</span>}
                          </div>
                          <h5 className="text-xs font-black text-gray-900">{paper.title}</h5>
                          {paper.link && (
                            <a href={paper.link} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-blue-600 hover:underline block pt-1">
                              View Publication ↗
                            </a>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {hubTab === 'patents' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-primary uppercase tracking-wider">Patents & Intellectual Property</h4>
                    {(activeFacultyRecord.patents || []).length === 0 ? (
                      <p className="text-xs text-gray-500 py-4 text-center">No patent records filed yet.</p>
                    ) : (
                      (activeFacultyRecord.patents || []).map((patent, idx) => (
                        <div key={idx} className="p-3.5 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded-md">
                              App No: {patent.appNo}
                            </span>
                            <span className="text-[10px] font-bold text-gray-500">{patent.date}</span>
                          </div>
                          <h5 className="text-xs font-black text-gray-900">{patent.title}</h5>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {hubTab === 'fdps' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-primary uppercase tracking-wider">FDPs, Workshops & Certifications</h4>
                    {(activeFacultyRecord.fdps || []).length === 0 && (activeFacultyRecord.certificates || []).length === 0 ? (
                      <p className="text-xs text-gray-500 py-4 text-center">No FDP or certification records logged yet.</p>
                    ) : (
                      <>
                        {(activeFacultyRecord.fdps || []).map((fdp, idx) => (
                          <div key={idx} className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-900">{fdp.title}</span>
                            <span className="text-[10px] font-extrabold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full shrink-0 ml-2">{fdp.duration}</span>
                          </div>
                        ))}
                        {(activeFacultyRecord.certificates || []).map((cert, idx) => (
                          <div key={'c-' + idx} className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-900">📜 {cert.title}</span>
                            <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full shrink-0 ml-2">{cert.issuedBy || 'Certified'}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ⚡ FACULTY AI DATA EXTRACTION & CONTENT UPDATER MODAL */}
      <AnimatePresence>
        {showFacultyAiModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#4338a0] text-white shrink-0">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
                  <h3 className="text-base font-black tracking-tight">Faculty AI Data Extraction & Content Updater</h3>
                </div>
                <button
                  onClick={() => setShowFacultyAiModal(false)}
                  className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 overflow-y-auto">
                <DataExtractorStudio currentUserRole="faculty" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
